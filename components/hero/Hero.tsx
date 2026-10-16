import Link from "next/link";
import { ArrowIcon, Button } from "@/components/ui/Button";
import { Lottie } from "@/components/fx/Lottie";
import { RevealBlocks } from "@/components/fx/RevealBlocks";
import { GlobeScene } from "./GlobeScene";
import styles from "./Hero.module.css";

const HERO_BLOCKS = [
  { top: "6px", left: "18.2em", width: "128px", height: "32px", delay: 0.55 },
  { top: "0.9em", left: "6.6em", width: "128px", height: "32px", delay: 0.75 },
  { top: "0.9em", left: "14.9em", width: "128px", height: "32px", delay: 0.95 },
];

export function Hero() {
  return (
    <section className="relative w-full overflow-hidden h-auto md:h-[500px]">
      <div className="absolute top-1/2 right-[-260px] -translate-y-[52%] size-[1000px] max-lg:hidden pointer-events-none">
        <GlobeScene />
        <div className="absolute inset-0 grid place-items-center">
          <div className="w-[57.5rem] h-[58rem] border border-dashed border-ascii-line rounded-full" />
        </div>
        <Lottie path="/animations/home/homepage-hero.json" className="absolute inset-0" lazy={false} />
      </div>

      <div className="grid-layout items-center h-full max-md:pt-[104px] max-md:pb-12">
        <div className="col-span-12 md:col-span-6 lg:col-span-6 max-w-[560px]">
          <h1
            className={`font-neue text-r-h0-mobile relative flex flex-col gap-0 !mt-[-8px] md:!mt-0 md:pb-2 min-[1150px]:text-r-h0 ${styles.title}`}
          >
            <RevealBlocks blocks={HERO_BLOCKS} />
            <span>Inference is</span>
            <span>everything</span>
          </h1>

          <p className="mt-6 text-r-pl-mobile-reg md:text-r-pl-reg">
            The fastest model runtimes, cross-cloud high availability, and
            seamless developer workflows. Powered by the{" "}
            <strong className="font-normal highlight-grow">
              Baseten Inference Stack
            </strong>
            .
          </p>

          <div className="flex flex-wrap gap-3 mt-8">
            <Button
              href="https://login.baseten.co/sign-up"
              external
              icon={<ArrowIcon />}
            >
              Start deploying
            </Button>
            <Button
              href="/contact/"
              variant="outline"
              icon={<ArrowIcon />}
            >
              Talk to an engineer
            </Button>
          </div>

          <p className="mt-8 font-mono uppercase text-r-label-m text-b-grey-500">
            Trusted by{" "}
            <Link
              className="text-b-bgreen-600 underline hover:no-underline"
              href="/startups/"
            >
              the teams
            </Link>{" "}
            shipping the most-hyped AI products
          </p>
        </div>
      </div>
    </section>
  );
}
