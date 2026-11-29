import { useSyncExternalStore, type JSX } from "react";
import { isWaking, subscribeWaking } from "../lib/api";
import MothballSVG from "../assets/favicon.svg";

export default function WakeNotice(): JSX.Element | null {
  const waking = useSyncExternalStore(subscribeWaking, isWaking, () => false);

  if (!waking) return null;

  return (
    <div
      role="status"
      className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-50 mx-auto flex max-w-md items-center gap-4 rounded-3xl border border-plum/10 bg-white px-5 py-4 shadow-xl shadow-plum/25 ring-[6px] ring-mist/50"
    >
      <div className="relative shrink-0">
        <img src={MothballSVG} alt="" className="w-12 animate-bounce" />
        <span
          aria-hidden="true"
          className="absolute -right-2 -top-2 font-gaegu text-lg font-bold text-lilac"
        >
          z z
        </span>
      </div>
      <div className="min-w-0 flex-1 text-plum">
        <p className="font-fredoka text-lg font-medium leading-tight">
          Waking up Mothball...
        </p>
        <p className="mt-0.5 text-sm leading-snug text-plum/70">
          The server naps when nobody's around. This can take up to a minute.
        </p>
        <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-lavender">
          <span className="block h-full w-1/2 animate-pulse rounded-full bg-linear-to-r from-lilac to-plum" />
        </div>
      </div>
    </div>
  );
}
