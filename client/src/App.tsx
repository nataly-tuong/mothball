import { useEffect, useRef, useSyncExternalStore, type JSX } from "react";
import {
  UsersIcon,
  ClipboardTextIcon,
  ToggleRightIcon,
  CoatHangerIcon,
  ClockCounterClockwiseIcon,
  MagnifyingGlassIcon,
  CaretDownIcon,
  PlusIcon,
  MinusIcon,
} from "@phosphor-icons/react";
import type { Icon } from "@phosphor-icons/react";
import MothballSVG from "./assets/favicon.svg";
import BgImage from "./assets/dddepth-061.jpg";
import PearlImage from "./assets/dddepth-063.jpg";
import ShellImage from "./assets/dddepth-267.jpg";
import DemoVideo from "./assets/how-it-works-demo.mp4";
import DemoPoster from "./assets/how-it-works-poster.jpg";
import HeroVideoWebm from "./assets/hero-demo.webm";
import HeroVideoMp4 from "./assets/hero-demo.mp4";
import HeroPoster from "./assets/hero-poster.jpg";
import { Link } from "react-router-dom";
import { useAuth } from "./context/AuthContext";

const steps: { title: string; text: string; Icon: Icon }[] = [
  {
    title: "Join a group",
    text: "Invite the people you share a closet with, so everyone sees the same inventory.",
    Icon: UsersIcon,
  },
  {
    title: "Track listings",
    text: "Log each item once, so nobody lists the same piece twice.",
    Icon: ClipboardTextIcon,
  },
  {
    title: "Manage status",
    text: "Mark what’s listed and what’s still waiting to be uploaded.",
    Icon: ToggleRightIcon,
  },
];

type PreviewStatus = "TO_UPLOAD" | "LISTED" | "SOLD";

const previewTheme: Record<
  PreviewStatus,
  { label: string; card: string; chip: string }
> = {
  TO_UPLOAD: {
    label: "To upload",
    card: "border-orange-200 bg-orange-50/80",
    chip: "border-orange-200 bg-orange-100/80 text-orange-900",
  },
  LISTED: {
    label: "Listed",
    card: "border-violet-200 bg-violet-50/80",
    chip: "border-violet-200 bg-violet-100/80 text-violet-900",
  },
  SOLD: {
    label: "Sold",
    card: "border-emerald-200 bg-emerald-50/80",
    chip: "border-emerald-200 bg-emerald-100/80 text-emerald-900",
  },
};

const previewItems: {
  name: string;
  meta: string;
  price?: string;
  status: PreviewStatus;
  swatch: string;
  stale?: number;
}[] = [
  {
    name: "Vintage denim jacket",
    meta: "Levi's · M",
    price: "$48.00",
    status: "LISTED",
    swatch: "bg-[#dfe6f3]",
    stale: 34,
  },
  {
    name: "Plaid mini skirt",
    meta: "Urban Outfitters · XS",
    price: "$24.00",
    status: "LISTED",
    swatch: "bg-[#f3e0e4]",
    stale: 31,
  },
  {
    name: "Black ankle boots",
    meta: "Dr. Martens · 7",
    status: "TO_UPLOAD",
    swatch: "bg-[#e4e0ea]",
  },
  {
    name: "Cream knit sweater",
    meta: "Aritzia · M",
    price: "$40.00",
    status: "SOLD",
    swatch: "bg-[#f5ecdd]",
  },
];

const previewFilters = [
  { label: "All", count: 10 },
  { label: "To upload", count: 3 },
  { label: "Listed", count: 6 },
  { label: "Sold", count: 1 },
];

const faqs = [
  {
    q: "Who can join my closet?",
    a: "Anyone you send your invite link to. They can sign up with an email and password or continue with Google.",
  },
  {
    q: "Do invite links expire?",
    a: "No. Each closet keeps the same code, so you can share it whenever someone new starts selling with you.",
  },
  {
    q: "Can I use it on my phone?",
    a: "Yes. Install it from your browser and it opens from your home screen like an app.",
  },
  {
    q: "How do I know what to re-list?",
    a: "Items that have been listed for a while get a small badge, so you can refresh them.",
  },
];

const glowRing = "shadow-[0_0_0_5px_#f7f7f7]";

const pillBase =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium transition duration-200 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lilac";

const primaryButton = `${pillBase} border border-plum bg-linear-to-b from-plum/80 to-plum px-7 py-3 text-base text-white shadow-lg shadow-plum/30 ring-1 ring-inset ring-white/25 hover:brightness-110 hover:shadow-xl hover:shadow-plum/40`;

const secondaryButton = `${pillBase} border border-plum/60 bg-linear-to-b from-white to-lavender/60 px-7 py-3 text-base text-plum shadow-lg shadow-plum/10 ring-1 ring-inset ring-white hover:border-plum hover:to-lavender hover:shadow-xl hover:shadow-plum/20`;

const sectionHeading =
  "font-fredoka text-3xl font-medium leading-tight tracking-tight md:text-[44px]";

function ClosetPreview(): JSX.Element {
  return (
    <div
      aria-hidden="true"
      className="relative z-10 mx-auto -mt-44 max-w-sm overflow-hidden rounded-2xl bg-purple-700/35 bg-cover bg-center px-2 pb-2 text-left shadow-[0_24px_60px_-16px_rgba(57,36,95,0.45)] ring-1 ring-plum/10 bg-blend-multiply md:hidden"
      style={{ backgroundImage: `url(${ShellImage})` }}
    >
      <div className="flex items-center justify-between px-1.5 py-2.5">
        <span className="flex items-center gap-1">
          <img src={MothballSVG} alt="" className="w-4" />
          <span className="font-gaegu text-2xl font-bold leading-none text-white">
            Mothball
          </span>
        </span>
        <span className="grid h-7 w-7 place-items-center rounded-full bg-lilac text-xs font-bold text-white ring-1 ring-white/40">
          N
        </span>
      </div>
      <div className="flex flex-col gap-2.5 rounded-xl border border-plum/15 bg-white px-3 pb-3 pt-3.5">
        <div className="flex flex-col gap-1.5">
          <p className="truncate font-fredoka text-xl font-medium leading-tight">
            Viktor &amp; Caitlyn's closet
          </p>
          <div className="flex items-center gap-2 text-xs">
            <span className="rounded-full border border-lavender-gray px-2.5 py-0.5">
              3 · Invite
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-orange-200 bg-orange-50 px-2 py-0.5 font-semibold text-orange-900">
              <ClockCounterClockwiseIcon size={11} weight="bold" />2 to re-list
            </span>
          </div>
        </div>
        <span className="flex items-center gap-2 rounded-full border border-lavender-gray px-3 py-2 text-xs text-plum/45">
          <MagnifyingGlassIcon size={14} className="text-plum" />
          Search title, brand, size, #tag
        </span>
        <div className="grid grid-cols-4 gap-0.5 rounded-full bg-lavender/70 p-1 text-[11px] font-medium">
          {previewFilters.map(({ label, count }, index) => (
            <span
              key={label}
              className={`flex items-center justify-center gap-1 rounded-full py-1.5 whitespace-nowrap ${
                index === 0 ? "bg-plum text-white" : "text-plum/80"
              }`}
            >
              {label}
              <span className={index === 0 ? "text-white/70" : "text-plum/45"}>
                {count}
              </span>
            </span>
          ))}
        </div>
        <ul className="grid grid-cols-2 gap-2">
          {previewItems.map(({ name, meta, price, status, swatch, stale }) => (
            <li
              key={name}
              className={`flex flex-col rounded-[14px] border p-1.5 ${previewTheme[status].card}`}
            >
              <div
                className={`relative grid aspect-square place-items-center rounded-lg ${swatch}`}
              >
                <CoatHangerIcon
                  size={26}
                  weight="fill"
                  className="opacity-60"
                />
                {stale && (
                  <span className="absolute left-1.5 top-1.5 inline-flex items-center gap-0.5 rounded-full bg-white/90 px-1.5 py-px text-[10px] font-medium">
                    <ClockCounterClockwiseIcon size={10} />
                    {stale}d
                  </span>
                )}
              </div>
              <div className="flex flex-col gap-0.5 px-1 pb-0.5 pt-1.5">
                <p className="truncate text-xs font-bold leading-tight">
                  {name}
                </p>
                {price && <p className="text-xs font-semibold">{price}</p>}
                <p className="mb-1.5 truncate text-[10px] text-plum/60">
                  {meta}
                </p>
                <span
                  className={`flex items-center justify-between rounded-full border px-2 py-0.5 text-[10px] font-medium ${previewTheme[status].chip}`}
                >
                  {previewTheme[status].label}
                  <CaretDownIcon size={9} weight="bold" />
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(callback: () => void) {
  const media = window.matchMedia(reducedMotionQuery);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

function prefersReducedMotion() {
  return window.matchMedia(reducedMotionQuery).matches;
}

function AutoplayVideo({
  sources,
  poster,
  label,
  className,
}: {
  sources: { src: string; type: string }[];
  poster: string;
  label: string;
  className: string;
}): JSX.Element {
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    prefersReducedMotion,
    () => false,
  );
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const element = video.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) element.play().catch(() => undefined);
        else element.pause();
      },
      { threshold: 0.25 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [reducedMotion]);

  if (reducedMotion) {
    return <img src={poster} alt={label} className={className} />;
  }

  return (
    <video
      ref={video}
      poster={poster}
      autoPlay
      muted
      loop
      playsInline
      disablePictureInPicture
      preload="metadata"
      aria-label={label}
      className={className}
    >
      {sources.map(({ src, type }) => (
        <source key={src} src={src} type={type} />
      ))}
    </video>
  );
}

function HeroDemo(): JSX.Element {
  return (
    <div className="relative z-10 mx-auto -mt-64 hidden max-w-5xl md:block">
      <AutoplayVideo
        sources={[
          { src: HeroVideoWebm, type: "video/webm" },
          { src: HeroVideoMp4, type: "video/mp4" },
        ]}
        poster={HeroPoster}
        label="Mothball's closet view: filtering by status, searching, opening an item, and checking activity"
        className="block aspect-[16/10] w-full rounded-2xl bg-white object-cover shadow-[0_30px_80px_-20px_rgba(57,36,95,0.45)] ring-1 ring-plum/10"
      />
    </div>
  );
}

function DemoPreview(): JSX.Element {
  return (
    <div
      className="flex justify-center rounded-[32px] border border-plum/10 bg-lavender/60 bg-cover bg-center p-7 bg-blend-overlay md:rounded-[40px] md:p-10"
      style={{ backgroundImage: `url(${BgImage})` }}
    >
      <div className="w-full max-w-72">
        <AutoplayVideo
          sources={[{ src: DemoVideo, type: "video/mp4" }]}
          poster={DemoPoster}
          label="Mothball on a phone: filtering the closet by status, opening an item, and checking activity"
          className="block aspect-[390/844] w-full rounded-[24px] bg-white object-cover shadow-[0_24px_60px_-16px_rgba(57,36,95,0.45)] ring-1 ring-plum/10"
        />
      </div>
    </div>
  );
}

export default function App(): JSX.Element {
  const { user } = useAuth();
  const startTo = user ? "/closet" : "/register";

  return (
    <div className="min-h-dvh bg-ivory text-plum">
      <header
        className="bg-lavender/60 bg-cover bg-center px-4 pb-52 pt-4 text-center bg-blend-overlay md:px-6 md:pb-80"
        style={{ backgroundImage: `url(${BgImage})` }}
      >
        <nav
          aria-label="Main"
          className="mx-auto flex max-w-3xl items-center justify-between rounded-[22px] border border-plum/10 bg-white/75 px-4 py-2 shadow-[0_0_0_5px_rgba(247,247,247,0.8)] backdrop-blur-xl"
        >
          <Link to="/" className="flex shrink-0 items-center gap-2">
            <img src={MothballSVG} alt="" className="w-5" />
            <span className="font-gaegu text-3xl font-bold leading-none">
              Mothball
            </span>
          </Link>

          <div className="hidden items-center gap-6 text-[15px] font-medium md:flex">
            <a href="#how-it-works" className="transition hover:opacity-60">
              How it works
            </a>
            <a href="#invites" className="transition hover:opacity-60">
              Invites
            </a>
            <a href="#questions" className="transition hover:opacity-60">
              Questions
            </a>
          </div>

          <div className="flex items-center gap-1 whitespace-nowrap text-sm font-semibold sm:gap-2">
            {user ? null : (
              <Link
                to="/login"
                className="px-3 py-3 transition hover:opacity-60"
              >
                Log in
              </Link>
            )}
            <Link
              to={startTo}
              className="inline-flex items-center justify-center rounded-full border-[1.5px] border-transparent bg-plum px-4 py-3 text-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.25),0_0_0_1px_rgba(0,0,0,0.15),0_3px_2px_0_rgba(0,0,0,0.06)] transition duration-200 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lilac active:scale-95 sm:px-6"
            >
              {user ? "Open closet" : "Get started"}
            </Link>
          </div>
        </nav>

        <img
          src={MothballSVG}
          alt="Mothball, a moth sitting on a pearl"
          className="mx-auto mt-11 w-16 md:mt-18 md:w-24"
        />
        <h1 className="mx-auto mt-4 max-w-3xl font-fredoka text-4xl font-medium leading-[1.05] tracking-tight md:mt-5 md:text-7xl">
          One closet for multiple people
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-plum/80 md:mt-5 md:text-xl">
          Always know what’s listed and what’s still waiting to be uploaded.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3 md:mt-9">
          <Link to={startTo} className={primaryButton}>
            Get Started
          </Link>
          {user ? null : (
            <Link to="/login" className={secondaryButton}>
              Login
            </Link>
          )}
        </div>
      </header>

      <main>
        <div className="px-4 md:px-6">
          <ClosetPreview />
          <HeroDemo />
        </div>

        <section
          id="how-it-works"
          className="mx-auto grid max-w-5xl scroll-mt-8 items-center gap-12 px-4 pt-20 md:grid-cols-2 md:gap-16 md:px-6 md:pt-36"
        >
          <div>
            <h2 className={sectionHeading}>How Mothball works</h2>
            <p className="mt-4 max-w-md text-base text-plum/80 md:text-lg">
              One shared closet for everyone who sells from it, with a clear
              record of what’s done and what’s next.
            </p>
            <ol className="mt-8 flex flex-col md:mt-9">
              {steps.map(({ title, text, Icon }) => (
                <li
                  key={title}
                  className="flex gap-4 border-t border-plum/10 py-5 md:py-6"
                >
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-plum/10 bg-white">
                    <Icon size={24} weight="fill" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold leading-snug">
                      {title}
                    </h3>
                    <p className="mt-1 text-base text-plum/70">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <DemoPreview />
        </section>

        <section
          id="invites"
          className="mt-20 scroll-mt-8 bg-lavender/35 bg-cover bg-center px-4 py-16 bg-blend-overlay md:mt-36 md:px-6 md:py-32"
          style={{ backgroundImage: `url(${PearlImage})` }}
        >
          <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-2 md:gap-12">
            <div>
              <h2 className={sectionHeading}>
                Bring everyone in with one link
              </h2>
              <p className="mt-4 max-w-md text-base text-plum/85 md:text-lg">
                Every closet has its own invite code that never changes. Send it
                once and people join with email or Google.
              </p>
              <Link to={startTo} className={`${primaryButton} mt-7`}>
                Start a closet
              </Link>
            </div>
            <div
              aria-hidden="true"
              className="flex w-full flex-col gap-4 md:max-w-sm md:justify-self-end"
            >
              <div
                className={`flex flex-col gap-3.5 rounded-[26px] border border-plum/10 bg-white p-5 ${glowRing}`}
              >
                <p className="text-[15px] font-semibold">
                  Invite to Viktor &amp; Caitlyn's closet
                </p>
                <div className="flex items-center gap-2">
                  <span className="flex-1 rounded-xl bg-lavender px-4 py-2.5 font-fredoka text-xl tracking-wider">
                    ABCD-1234
                  </span>
                  <span className="btn-small-secondary">Copy link</span>
                </div>
              </div>
              <div
                className={`hidden items-center gap-4 rounded-[26px] border border-plum/10 bg-white p-4 md:flex ${glowRing}`}
              >
                <img src={MothballSVG} alt="" className="w-14 shrink-0" />
                <div>
                  <p className="text-[15px] font-semibold">
                    Open it on your phone
                  </p>
                  <p className="mt-1 text-sm text-plum/70">
                    Log in from your name menu and choose Get the app to scan a
                    QR code.
                  </p>
                </div>
              </div>
              <p className="text-[15px] text-plum/85 md:hidden">
                On your phone, tap <b>Share</b> then <b>Add to Home Screen</b>{" "}
                to keep Mothball one tap away.
              </p>
            </div>
          </div>
        </section>

        <section
          id="questions"
          className="mx-auto flex max-w-5xl scroll-mt-8 flex-col gap-6 px-4 py-20 md:flex-row md:gap-12 md:px-6 md:py-36"
        >
          <h2 className={`${sectionHeading} md:w-72 md:shrink-0`}>Questions</h2>
          <div className="min-w-0 flex-1">
            {faqs.map(({ q, a }, index) => (
              <details
                key={q}
                open={index === 0}
                className="group border-b border-plum/10 py-5"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-medium md:text-xl [&::-webkit-details-marker]:hidden">
                  {q}
                  <PlusIcon
                    size={18}
                    weight="bold"
                    aria-hidden="true"
                    className="shrink-0 group-open:hidden"
                  />
                  <MinusIcon
                    size={18}
                    weight="bold"
                    aria-hidden="true"
                    className="hidden shrink-0 group-open:block"
                  />
                </summary>
                <p className="mt-2.5 max-w-xl text-base leading-relaxed text-plum/70">
                  {a}
                </p>
              </details>
            ))}
          </div>
        </section>

        <section className="px-4 pb-20 text-center md:px-6 md:pb-28">
          <img src={MothballSVG} alt="" className="mx-auto w-14 md:w-18" />
          <h2 className={`${sectionHeading} mt-4`}>Start your shared closet</h2>
          <p className="mt-3.5 text-base text-plum/80 md:text-lg">
            Create an account and invite the people you share with.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link to={startTo} className={primaryButton}>
              Get Started
            </Link>
            {user ? null : (
              <Link to="/login" className={secondaryButton}>
                Login
              </Link>
            )}
          </div>
        </section>
      </main>

      <footer className="border-t border-plum/10">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-6 text-sm text-plum/70">
          <span className="font-gaegu text-2xl font-bold text-plum">
            Mothball
          </span>
          <nav aria-label="Footer" className="flex gap-5">
            <Link
              to="/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-plum"
            >
              Privacy
            </Link>
          </nav>
          <span>© {new Date().getFullYear()} Mothball</span>
        </div>
      </footer>
    </div>
  );
}
