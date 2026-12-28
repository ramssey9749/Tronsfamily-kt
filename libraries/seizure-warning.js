// seizure-warning.js
(function () {
  const OVERLAY_ID = "seizure-warning-overlay";

  function createWarningModal() {
    if (document.getElementById(OVERLAY_ID)) return;

    const style = document.createElement("style");
    style.id = "seizure-warning-styles";
    style.textContent = `
      #${OVERLAY_ID} {
        position: fixed;
        inset: 0;
        z-index: 2147483647;
        box-sizing: border-box;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: clamp(12px, 3vmin, 32px);
        background: rgba(10, 12, 16, 0.9);
        backdrop-filter: blur(6px);
        font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      }

      #${OVERLAY_ID} *,
      #${OVERLAY_ID} *::before,
      #${OVERLAY_ID} *::after {
        box-sizing: border-box;
      }

      #${OVERLAY_ID} .sw-modal {
        position: relative;
        width: 100%;
        height: 100%;
        max-width: 100%;
        max-height: 100%;
        padding: clamp(56px, 9vmin, 110px) clamp(24px, 6vw, 96px) clamp(24px, 5vh, 72px);
        border-radius: clamp(14px, 2.5vmin, 28px);
        background-color: #181b20;
        background-image:
          linear-gradient(rgba(10, 12, 16, 0.78), rgba(10, 12, 16, 0.86)),
          url("background.png");
        background-repeat: repeat;
        background-size: auto;
        background-position: center;
        color: #f4f6f8;
        border: 2px solid rgba(251, 191, 36, 0.35);
        box-shadow: 0 24px 64px rgba(0, 0, 0, 0.65);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        text-align: center;
        overflow-y: auto;
      }

      #${OVERLAY_ID} .sw-close {
        position: absolute;
        top: clamp(14px, 2.5vmin, 28px);
        right: clamp(14px, 2.5vmin, 28px);
        width: clamp(44px, 6vmin, 68px);
        height: clamp(44px, 6vmin, 68px);
        border: none;
        border-radius: clamp(10px, 1.5vmin, 16px);
        background: rgba(255, 255, 255, 0.14);
        color: #f4f6f8;
        font-size: clamp(26px, 4vmin, 44px);
        line-height: 1;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: background-color 0.15s ease, transform 0.15s ease;
      }

      #${OVERLAY_ID} .sw-close:hover,
      #${OVERLAY_ID} .sw-close:focus-visible {
        background: rgba(255, 255, 255, 0.25);
        outline: 3px solid #fbbf24;
        outline-offset: 2px;
      }

      #${OVERLAY_ID} .sw-close:active {
        transform: scale(0.96);
      }

      #${OVERLAY_ID} .sw-content {
        width: 100%;
        max-width: min(92vw, 1100px);
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: clamp(14px, 2.6vmin, 32px);
      }

      #${OVERLAY_ID} .sw-badge {
        display: inline-block;
        padding: clamp(6px, 1vmin, 12px) clamp(14px, 2.2vmin, 26px);
        border-radius: 999px;
        background: rgba(251, 191, 36, 0.22);
        color: #fbbf24;
        font-size: clamp(13px, 2.1vmin, 24px);
        font-weight: 800;
        letter-spacing: 0.06em;
        text-transform: uppercase;
      }

      #${OVERLAY_ID} .sw-title {
        margin: 0;
        font-size: clamp(26px, 5.4vmin, 64px);
        font-weight: 800;
        line-height: 1.15;
        text-wrap: balance;
        overflow-wrap: break-word;
      }

      #${OVERLAY_ID} .sw-text {
        margin: 0;
        max-width: 38ch;
        font-size: clamp(17px, 3.2vmin, 36px);
        line-height: 1.45;
        color: #dce1e8;
        text-wrap: pretty;
        overflow-wrap: break-word;
      }
    `;

    const overlay = document.createElement("div");
    overlay.id = OVERLAY_ID;
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-labelledby", "sw-title");
    overlay.setAttribute("aria-describedby", "sw-text");

    overlay.innerHTML = `
      <div class="sw-modal">
        <button type="button" class="sw-close" aria-label="Close warning">×</button>
        <div class="sw-content">
          <span class="sw-badge">Photosensitivity Warning</span>
          <h2 id="sw-title" class="sw-title">Extreme Flashing Lights Warning</h2>
          <p id="sw-text" class="sw-text">
            This software contains extreme flashing lights and rapid visual patterns that may trigger seizures or discomfort in individuals with photosensitive epilepsy or other light sensitivities. Viewer discretion is advised.
          </p>
        </div>
      </div>
    `;

    const previouslyFocused = document.activeElement;

    function closeModal() {
      overlay.remove();
      style.remove();
      document.removeEventListener("keydown", handleKeyDown);
      if (previouslyFocused && typeof previouslyFocused.focus === "function") {
        previouslyFocused.focus();
      }
    }

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        closeModal();
      }
    }

    const closeButton = overlay.querySelector(".sw-close");
    closeButton.addEventListener("click", closeModal);
    document.addEventListener("keydown", handleKeyDown);

    document.head.appendChild(style);
    document.body.appendChild(overlay);
    closeButton.focus();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", createWarningModal, { once: true });
  } else {
    createWarningModal();
  }
})();