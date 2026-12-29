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
          if (response.status === 0 || response.type === "opaque") return response;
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
    if (window.crossOriginIsolated) {
      try {
        sessionStorage.removeItem("coiReloaded");
      } catch (_err) {
        // Ignore storage access errors in restricted contexts.
      }
      return;
    }
    if (!window.isSecureContext || !("serviceWorker" in navigator)) return;

    const reloadOnce = () => {
      try {
        if (sessionStorage.getItem("coiReloaded") === "1") return;
        sessionStorage.setItem("coiReloaded", "1");
      } catch (_err) {
        // Ignore storage access errors and still attempt one reload.
      }
      window.location.reload();
    };

    const scriptSrc = document.currentScript ? document.currentScript.src : "coi-serviceworker.js";
    navigator.serviceWorker
      .register(scriptSrc)
      .then((reg) => {
        if (reg.active) {
          reloadOnce();
        }
        reg.addEventListener("updatefound", () => {
          const nw = reg.installing;
          if (!nw) return;
          nw.addEventListener("statechange", () => {
            if (nw.state === "activated") {
              reloadOnce();
            }
          });
        });
      })
      .catch((err) => console.warn("COI service worker registration failed:", err));
  })();
}
