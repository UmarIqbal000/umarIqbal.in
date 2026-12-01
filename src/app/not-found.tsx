import React from 'react';
import Link from 'next/link';

export default function NotFound() {
  return (
    <main id="main" className="mx-auto max-w-[1280px] px-5 py-24 sm:px-8">
      <h1 className="font-display text-[clamp(40px,5vw,72px)] font-bold leading-[1.0] text-ink">
        Page not found.
      </h1>
      <p className="mt-4 max-w-[54ch] text-[18px] text-slate">
        The page you asked for does not exist or moved during the redesign.
      </p>
      <div className="mt-8">
        <Link
          href="/"
          className="inline-flex min-h-[48px] items-center rounded-full bg-cobalt px-7 font-display text-[15px] font-semibold text-white"
        >
          Back home
        </Link>
      </div>
    </main>
  );
}
