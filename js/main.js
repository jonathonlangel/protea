(() => {
  document.documentElement.classList.add("js");
  if (window.lucide) {
    window.lucide.createIcons();
  } else {
    console.error("Lucide icon library failed to load.");
  }

  const siteHeader = document.querySelector(".site-header");
  const updateHeaderState = () => {
    if (siteHeader) siteHeader.classList.toggle("is-scrolled", window.scrollY > 12);
  };
  window.addEventListener("scroll", updateHeaderState, { passive: true });
  updateHeaderState();

  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector("#site-nav");
  let previousFocus = null;

  const focusableInMenu = () => [...navigation.querySelectorAll("a[href], button:not([disabled])")];
  const setMenuState = (open, restoreFocus = false) => {
    if (!menuButton || !navigation) return;
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    navigation.classList.toggle("is-open", open);
    navigation.setAttribute("aria-hidden", String(!open));
    document.body.classList.toggle("menu-open", open);
    if (open) {
      previousFocus = document.activeElement;
      const firstLink = focusableInMenu()[0];
      if (firstLink) firstLink.focus();
    } else if (restoreFocus && previousFocus instanceof HTMLElement) {
      previousFocus.focus();
    }
  };

  if (menuButton && navigation) {
    navigation.setAttribute("aria-hidden", "true");
    menuButton.addEventListener("click", () => {
      setMenuState(menuButton.getAttribute("aria-expanded") !== "true");
    });
    navigation.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
      setMenuState(false, true);
    }));
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
        setMenuState(false, true);
        return;
      }
      if (event.key !== "Tab" || menuButton.getAttribute("aria-expanded") !== "true") return;
      const focusable = [menuButton, ...focusableInMenu()];
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });
  }

  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();

  const intro = document.querySelector("#intro");
  if (intro) {
    const count = intro.querySelector(".intro-count");
    const progress = intro.querySelector(".intro-rule span");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const startedAt = performance.now();
    let settled = false;
    let displayed = 0;
    document.body.classList.add("is-loading");

    const criticalAssetsReady = Promise.all([
      document.fonts ? document.fonts.ready.catch(() => {}) : Promise.resolve(),
      ...[...document.querySelectorAll("img:not([loading='lazy'])")].map((image) => {
        if (image.complete) return Promise.resolve();
        return new Promise((resolve) => {
          image.addEventListener("load", resolve, { once: true });
          image.addEventListener("error", resolve, { once: true });
        });
      })
    ]);
    const minimumDuration = reducedMotion ? 280 : 1050;
    const finish = () => {
      if (settled) return;
      settled = true;
      displayed = 100;
      if (count) count.textContent = "100";
      if (progress) progress.style.width = "100%";
      window.setTimeout(() => {
        document.body.classList.remove("is-loading");
        document.body.classList.add("intro-complete");
        window.setTimeout(() => {
          intro.remove();
          document.body.classList.remove("intro-complete");
        }, reducedMotion ? 50 : 750);
      }, reducedMotion ? 50 : 180);
    };
    const tick = () => {
      if (settled) return;
      const elapsed = performance.now() - startedAt;
      const ready = document.readyState === "complete";
      const visualsLoaded = elapsed >= minimumDuration && ready;
      if (visualsLoaded) {
        criticalAssetsReady.then(finish, finish);
        return;
      }
      const target = Math.min(94, Math.floor((elapsed / minimumDuration) * 90 + (ready ? 4 : 0)));
      displayed = Math.max(displayed, target);
      if (count) count.textContent = String(displayed).padStart(2, "0");
      if (progress) progress.style.width = `${displayed}%`;
      window.setTimeout(tick, reducedMotion ? 60 : 32);
    };
    window.setTimeout(tick, 30);
    window.setTimeout(finish, 4200);
  }
})();
