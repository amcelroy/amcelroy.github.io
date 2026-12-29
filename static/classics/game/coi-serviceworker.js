/* Cross-Origin Isolation Service Worker for Godot 4 threaded WebAssembly on GitHub Pages.
 * Sets COOP/COEP headers so SharedArrayBuffer works in Chrome, Firefox, and Safari/iOS.
 */
if (typeof window === "undefined") {
  self.addEventListener("install", () => self.skipWaiting());
  self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));

  self.addEventListener("fetch", (event) => {
    const req = event.request;
    if (req.method !== "GET") return;
    if (req.cache === "only-if-cached" && req.mode !== "same-origin") return;

    const url = new URL(req.url);
    if (url.origin !== self.location.origin) return;

    event.respondWith(
      fetch(req)
        .then((response) => {
          if (response.status === 0 || response.type === "opaque" || (response.status >= 300 && response.status < 400)) return response;
          const headers = new Headers(response.headers);
          headers.set("Cross-Origin-Embedder-Policy", "require-corp");
          headers.set("Cross-Origin-Opener-Policy", "same-origin");
          headers.set("Cross-Origin-Resource-Policy", "cross-origin");
          return new Response(response.body, {
            status: response.status,
            statusText: response.statusText,
            headers,
          });
        })
        .catch((err) => {
          console.error("COI service worker fetch failed:", err);
          return fetch(req);
        })
    );
  });
} else {
  (() => {
    const reloadKey = "coiReloaded:" + window.location.pathname;
    if (window.crossOriginIsolated) {
      try {
        sessionStorage.removeItem(reloadKey);
      } catch (_err) {
        // Ignore storage access errors in restricted contexts.
      }
      if (window.name === reloadKey) {
        window.name = "";
      }
      return;
    }
    if (!window.isSecureContext || !("serviceWorker" in navigator)) return;

    const hadController = Boolean(navigator.serviceWorker.controller);
    if (hadController) {
      // Already controlled by a service worker but still not isolated; avoid reload loops.
      return;
    }

    let reloading = false;
    const reloadOnce = () => {
      if (reloading || window.crossOriginIsolated) return;
      try {
        if (sessionStorage.getItem(reloadKey) === "1") return;
        sessionStorage.setItem(reloadKey, "1");
      } catch (_err) {
        if (window.name === reloadKey) return;
        window.name = reloadKey;
      }
      reloading = true;
      window.location.reload();
    };

    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (!window.crossOriginIsolated) {
        reloadOnce();
      }
    });

    const scriptSrc = document.currentScript ? document.currentScript.src : "coi-serviceworker.js";
    navigator.serviceWorker
      .register(scriptSrc)
      .then((reg) => {
        if (reg.active && !navigator.serviceWorker.controller) {
          reloadOnce();
        }
        reg.addEventListener("updatefound", () => {
          const nw = reg.installing;
          if (!nw) return;
          nw.addEventListener("statechange", () => {
            if (nw.state === "activated" && !window.crossOriginIsolated) {
              reloadOnce();
            }
          });
        });
      })
      .catch((err) => console.warn("COI service worker registration failed:", err));
  })();
}
