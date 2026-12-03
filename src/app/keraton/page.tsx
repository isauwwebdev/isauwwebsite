import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "./content/icons";

export const metadata: Metadata = {
  title: "Keraton | Under Construction",
  description:
    "The Keraton page is getting a makeover. See you May 2027!",
  metadataBase: new URL("https://isauw.org/"),
};

export default function KeratonUnderConstruction() {
  return (
    <main className="min-h-screen bg-red flex items-center justify-center px-6 py-16">
      <div className="w-full max-w-2xl text-center">
        <div className="flex items-center justify-center gap-4 mb-8">
          <Icon className="h-6 w-6" />
          <p className="text-goldBright uppercase tracking-[0.3em] text-sm sm:text-base font-semibold">
            Under Construction
          </p>
          <Icon className="h-6 w-6" />
        </div>

        <h1 className="text-6xl sm:text-8xl font-bold bg-gradient-to-r from-orange-300 to-white text-transparent bg-clip-text pb-2">
          Keraton
        </h1>

        <p className="text-yellow text-lg sm:text-xl font-semibold mt-6 leading-relaxed">
          We&apos;re busy preparing something special for the next Keraton,
          the premier Indonesian festival on the West Coast.
        </p>

        <p className="text-3xl sm:text-5xl font-bold text-goldBright mt-10">
          See you May 2027!
        </p>

        <div className="mt-12 inline-block p-[4px] bg-gradient-to-r from-gold to-yellow rounded-full shadow-lg">
          <Link
            href="/"
            className="block bg-red text-goldBright hover:text-white transition-colors duration-300 rounded-full px-8 py-3 text-lg font-semibold no-underline"
          >
            Back to ISAUW.org
          </Link>
        </div>
      </div>
    </main>
  );
}
