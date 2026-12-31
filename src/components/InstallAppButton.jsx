import { useEffect, useState } from "react";
import { Download, Share, X } from "lucide-react";
import { trackEvent } from "../lib/analytics.js";

export default function InstallAppButton({ className = "" }) {
  const [deferred, setDeferred] = useState(null);
  const [isIos, setIsIos] = useState(false);
  const [standalone, setStandalone] = useState(false);
  const [iosTip, setIosTip] = useState(false);

  useEffect(() => {
    const isStandalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      window.navigator.standalone === true;
    setStandalone(isStandalone);

    const ua = window.navigator.userAgent;
    const ios = /iPad|iPhone|iPod/.test(ua) && !window.MSStream;
    setIsIos(ios);

    const onPrompt = (e) => {
      e.preventDefault();
      setDeferred(e);
    };
    const onInstalled = () => {
      setDeferred(null);
      setStandalone(true);
      trackEvent("pwa_install");
    };

    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  if (standalone || (!deferred && !isIos)) return null;

  const handleClick = async () => {
    if (deferred) {
      deferred.prompt();
      const { outcome } = await deferred.userChoice;
      if (outcome === "accepted") {
        trackEvent("pwa_install");
      }
      setDeferred(null);
      return;
    }
    if (isIos) {
      setIosTip(true);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className={`inline-flex items-center gap-1.5 rounded-lg border border-white/25 px-4 py-2 text-xs font-bold text-white transition hover:bg-white/10 ${className}`}
      >
        <Download size={14} /> Install App
      </button>

      {iosTip && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Install Greenpasture Homes on iOS"
          onClick={() => setIosTip(false)}
          className="fixed inset-0 z-50 flex items-end justify-center bg-g/70 p-4 backdrop-blur-sm sm:items-center"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-sm rounded-2xl bg-white p-6 text-ink shadow-2xl"
          >
            <button
              onClick={() => setIosTip(false)}
              aria-label="Close instructions"
              className="absolute right-3 top-3 rounded-full p-1.5 text-mut hover:bg-sage hover:text-g"
            >
              <X size={16} />
            </button>
            <div className="flex items-center gap-3">
              <img src="/greenpasture_icon.png" alt="" className="h-11 w-11 rounded-xl ring-1 ring-line" />
              <div>
                <h3 className="font-serif text-lg text-g">Install Greenpasture App</h3>
                <p className="text-xs text-mut">Add to your iPhone or iPad Home Screen</p>
              </div>
            </div>
            <ol className="mt-4 space-y-2 text-sm text-mut">
              <li className="flex items-center gap-2">
                1. Tap the <Share size={15} className="inline text-g2" /> <b className="text-ink">Share</b> button in Safari.
              </li>
              <li>
                2. Scroll down and tap <b className="text-ink">Add to Home Screen</b>.
              </li>
            </ol>
          </div>
        </div>
      )}
    </>
  );
}
