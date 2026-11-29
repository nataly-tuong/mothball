import { useState, useSyncExternalStore, type JSX } from "react";
import { WifiSlashIcon } from "@phosphor-icons/react";
import MothballSVG from "../assets/favicon.svg";
import { clearNetworkDown, isNetworkDown, subscribeNetwork } from "../lib/api";

function subscribe(callback: () => void) {
  window.addEventListener("online", callback);
  window.addEventListener("offline", callback);
  return () => {
    window.removeEventListener("online", callback);
    window.removeEventListener("offline", callback);
  };
}

export default function OfflineScreen(): JSX.Element | null {
  const online = useSyncExternalStore(
    subscribe,
    () => navigator.onLine,
    () => true,
  );
  const requestFailed = useSyncExternalStore(
    subscribeNetwork,
    isNetworkDown,
    () => false,
  );
  const [checking, setChecking] = useState(false);
  const [stillOffline, setStillOffline] = useState(false);

  if (online && !requestFailed) return null;

  async function retry() {
    setChecking(true);
    setStillOffline(false);
    try {
      await fetch("/api/health", { cache: "no-store" });
      clearNetworkDown();
      window.location.reload();
    } catch {
      setChecking(false);
      setStillOffline(true);
    }
  }

  return (
    <div
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="offline-title"
      className="fixed inset-0 z-[100] grid place-items-center bg-plum/60 px-6 backdrop-blur-sm"
    >
      <div className="flex w-full max-w-sm flex-col items-center gap-3 rounded-[28px] border border-plum/10 bg-white px-6 py-9 text-center shadow-2xl shadow-plum/40 ring-[6px] ring-mist/40">
        <div className="relative">
          <img src={MothballSVG} alt="" className="w-24 opacity-90" />
          <span className="absolute -bottom-1 -right-3 grid h-10 w-10 place-items-center rounded-full border border-plum/10 bg-white text-coral shadow">
            <WifiSlashIcon size={18} weight="bold" aria-hidden="true" />
          </span>
        </div>
        <h2
          id="offline-title"
          className="font-fredoka text-3xl font-medium text-plum"
        >
          You're offline
        </h2>
        <p className="text-sm leading-relaxed text-plum/70">
          Mothball needs Wi-Fi or data to keep everyone's closet in sync.
          Reconnect and tap Try again.
        </p>
        {stillOffline && (
          <p role="status" className="text-sm font-medium text-coral">
            Still no connection.
          </p>
        )}
        <button
          type="button"
          onClick={retry}
          disabled={checking}
          className="btn-small-primary mt-2 min-w-48 py-2.5 text-base"
        >
          {checking ? "Checking..." : "Try again"}
        </button>
      </div>
    </div>
  );
}
