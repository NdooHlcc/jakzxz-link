/* =========================================================================
   1. APPLY SITE_CONFIG & SHARE INTERACTION
   ========================================================================= */

(function applySiteConfig() {
  if (typeof SITE_CONFIG === "undefined") return;

  document.title = SITE_CONFIG.brandName + " — Link in Bio";
  document.getElementById("ui-brand-name").textContent = SITE_CONFIG.brandName;

  const bioEl = document.getElementById("ui-brand-bio");
  bioEl.innerHTML = "";
  bioEl.appendChild(document.createTextNode(SITE_CONFIG.bioLine1));
  bioEl.appendChild(document.createElement("br"));
  bioEl.appendChild(document.createTextNode(SITE_CONFIG.bioLine2));

  if (SITE_CONFIG.avatarUrl && SITE_CONFIG.avatarUrl.trim() !== "") {
    const imgEl = document.getElementById("avatar-img");
    const monoEl = document.getElementById("avatar-monogram");
    imgEl.src = SITE_CONFIG.avatarUrl.trim();
    imgEl.style.display = "block";
    monoEl.style.display = "none";
  }

  const mapLink = (idPrefix, data) => {
    if (!data) return;
    const anchor = document.getElementById("link-" + idPrefix);
    const title = document.getElementById("title-" + idPrefix);
    const sub = document.getElementById("sub-" + idPrefix);
    if (anchor) anchor.href = data.url;
    if (title) title.textContent = data.title;
    if (sub) sub.textContent = data.subtitle;
  };

  mapLink("telegram", SITE_CONFIG.links.telegram);
  mapLink("channel", SITE_CONFIG.links.telegramChannel);
  mapLink("tiktok", SITE_CONFIG.links.tiktok);
  mapLink("youtube", SITE_CONFIG.links.youtube);

  document.getElementById("ui-copyright").textContent = SITE_CONFIG.copyrightText;
  document.getElementById("toast-message").textContent = SITE_CONFIG.shareToastMessage;

  const shareBtn = document.getElementById("share-profile-btn");
  const toastEl = document.getElementById("glass-toast");
  let toastTimer = null;

  function triggerToast() {
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 2600);
  }

  shareBtn.addEventListener("click", async () => {
    const shareUrl = window.location.href;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(shareUrl);
      } else {
        const tempInput = document.createElement("input");
        tempInput.value = shareUrl;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand("copy");
        document.body.removeChild(tempInput);
      }
    } catch (_) {}
    triggerToast();
  });
})();

/* =========================================================================
   2. INTERACTIVE GLASS & BURGUNDY SILK LIGHT REFLECTION
   ========================================================================= */

(function initGlassLightTracker() {
  const root = document.documentElement;

  function updateLightPosition(clientX, clientY) {
    const xPct = ((clientX / window.innerWidth) * 100).toFixed(2) + "%";
    const yPct = ((clientY / window.innerHeight) * 100).toFixed(2) + "%";
    root.style.setProperty("--mx", xPct);
    root.style.setProperty("--my", yPct);
  }

  window.addEventListener("mousemove", (e) => {
    updateLightPosition(e.clientX, e.clientY);
  }, { passive: true });

  window.addEventListener("touchmove", (e) => {
    if (e.touches.length > 0) {
      updateLightPosition(e.touches[0].clientX, e.touches[0].clientY);
    }
  }, { passive: true });
})();
