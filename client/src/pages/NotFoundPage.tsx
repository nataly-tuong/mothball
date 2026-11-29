import type { JSX } from "react";
import BgImage from "../assets/dddepth-061.jpg";
import MothballSVG from "../assets/favicon.svg";
import { Link } from "react-router-dom";

export default function NotFoundPage(): JSX.Element {
  return (
    <main
      className="flex min-h-dvh flex-col items-center bg-lavender/60 bg-cover bg-center px-6 pb-10 pt-6 text-center text-plum bg-blend-overlay"
      style={{ backgroundImage: `url(${BgImage})` }}
    >
      <Link
        to="/"
        className="flex items-center gap-1.5 self-center md:self-start"
      >
        <img src={MothballSVG} alt="" className="w-5" />
        <span className="font-gaegu text-3xl font-bold leading-none">
          Mothball
        </span>
      </Link>
      <div className="flex flex-1 flex-col items-center justify-center gap-4">
        <p
          aria-label="404"
          className="flex items-center font-fredoka text-[120px] font-semibold leading-none md:text-[200px]"
        >
          4
          <img src={MothballSVG} alt="" className="mx-1 w-18 md:mx-2 md:w-32" />
          4
        </p>
        <h1 className="font-fredoka text-3xl font-medium md:text-[44px]">
          Let's get you back!
        </h1>
        <p className="max-w-sm text-lg text-plum/70">
          Dust bunnies and no Mothball. This page doesn't exist.
        </p>
        <div className="mt-2 flex flex-wrap justify-center gap-3">
          <Link
            to="/closet"
            className="btn-small-primary px-6 py-2.5 text-base"
          >
            Back to closet
          </Link>
          <Link to="/" className="btn-small-secondary px-6 py-2.5 text-base">
            Go home
          </Link>
        </div>
      </div>
    </main>
  );
}
