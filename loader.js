/* =========================================================================
   JAKZXZ SMOOTH PRELOADER CONTROLLER
   ========================================================================= */

(function initJakzxzLoader() {
  const loaderEl = document.getElementById("jakzxz-loader");
  const emblemBox = document.getElementById("loader-emblem-box");
  const iconImg = document.getElementById("loader-icon-img");
  const iconSvg = document.getElementById("loader-icon-svg");
  const brandEl = document.getElementById("loader-brand-text");
  const statusEl = document.getElementById("loader-status-text");
  const fillEl = document.getElementById("loader-progress-fill");
  const percentEl = document.getElementById("loader-percent-text");

  const cfg = (typeof SITE_CONFIG !== "undefined" && SITE_CONFIG.loader)
    ? SITE_CONFIG.loader
    : {
        enabled: true,
        iconUrl: "",
        iconFullCover: false,
        brandText: "JAKZXZ",
        statusText: "LOADING LUXURY INTERFACE",
        minDuration: 1800
      };

  if (!loaderEl || cfg.enabled === false) {
    if (loaderEl) loaderEl.remove();
    requestAnimationFrame(() => {
      document.body.classList.add("page-ready");
    });
    return;
  }

  if (cfg.iconUrl && cfg.iconUrl.trim() !== "" && iconImg && iconSvg) {
    iconImg.src = cfg.iconUrl.trim();
    iconImg.style.display = "block";
    iconSvg.style.display = "none";

    if (cfg.iconFullCover && emblemBox) {
      emblemBox.classList.add("is-cover");
    }

    iconImg.onerror = () => {
      iconImg.style.display = "none";
      iconSvg.style.display = "block";
    };
  }

  if (brandEl && cfg.brandText) brandEl.textContent = cfg.brandText;
  if (statusEl && cfg.statusText) statusEl.textContent = cfg.statusText;

  const duration = Math.max(cfg.minDuration || 1800, 600);
  const startTime = performance.now();
  let pageLoaded = document.readyState === "complete";

  window.addEventListener("load", () => {
    pageLoaded = true;
  }, { once: true });

  function easeOutCubic(x) {
    return 1 - Math.pow(1 - x, 3);
  }

  function finishLoading() {
    if (fillEl) fillEl.style.width = "100%";
    if (percentEl) percentEl.textContent = "100%";

    setTimeout(() => {
      // Mulai pudarkan layar loading
      loaderEl.classList.add("is-hidden");

      // Munculkan halaman utama dengan jeda 160ms agar cross-fade terasa sangat halus
      setTimeout(() => {
        document.body.classList.add("page-ready");
      }, 160);

      setTimeout(() => {
        if (loaderEl && loaderEl.parentNode) {
          loaderEl.parentNode.removeChild(loaderEl);
        }
      }, 1150);
    }, 220);
  }

  function tick(now) {
    const elapsed = now - startTime;
    const rawRatio = Math.min(elapsed / duration, 1);
    const eased = easeOutCubic(rawRatio);

    const displayRatio = (!pageLoaded && eased > 0.96) ? 0.96 : eased;
    const pct = Math.round(displayRatio * 100);

    if (fillEl) fillEl.style.width = pct + "%";
    if (percentEl) percentEl.textContent = pct + "%";

    if (rawRatio < 1 || !pageLoaded) {
      requestAnimationFrame(tick);
    } else {
      finishLoading();
    }
  }

  requestAnimationFrame(tick);
})();
