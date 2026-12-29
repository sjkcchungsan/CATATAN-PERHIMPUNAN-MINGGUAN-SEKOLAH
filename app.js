let deferredPrompt = null;
const installBtn = document.getElementById("installBtn");
const installHelp = document.getElementById("installHelp");
const helpText = document.getElementById("helpText");

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  deferredPrompt = event;
  installBtn.hidden = false;
});

installBtn.addEventListener("click", async () => {
  if (deferredPrompt) {
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    deferredPrompt = null;
    installBtn.hidden = true;
  } else {
    const isAppleMobile = /iphone|ipad|ipod/i.test(navigator.userAgent);
    helpText.textContent = isAppleMobile
      ? 'Dalam Safari, tekan butang Share (ikon anak panah ke atas), kemudian pilih “Add to Home Screen”.'
      : 'Buka menu pelayar (⋮ atau ⋯), kemudian pilih “Install app” atau “Add to Home Screen”.';
    installHelp.hidden = false;
  }
});

function closeInstallHelp() { installHelp.hidden = true; }
document.getElementById("closeHelp").addEventListener("click", closeInstallHelp);
document.getElementById("okHelp").addEventListener("click", closeInstallHelp);
installHelp.addEventListener("click", (event) => {
  if (event.target === installHelp) closeInstallHelp();
});

window.addEventListener("appinstalled", () => {
  installBtn.hidden = true;
  deferredPrompt = null;
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch((error) => {
      console.error("Service worker registration failed:", error);
    });
  });
}
