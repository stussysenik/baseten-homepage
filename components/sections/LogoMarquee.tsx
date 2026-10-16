import { GridLines } from "@/components/fx/GridLines";
import styles from "./LogoMarquee.module.css";

/**
 * Wordmark placeholders standing in for the customer logos served from
 * DatoCMS on the reference site — swap each for the licensed asset.
 */
const LOGOS = [
  "Abridge",
  "Canva",
  "Cursor",
  "Datadog",
  "Decagon",
  "DoorDash",
  "Harvey",
  "HubSpot",
  "Lovable",
  "Notion",
  "OpenEvidence",
  "Parallel",
  "Ramp",
  "Scale",
  "Vercel",
  "Wayfair",
];

function Wordmark({ name }: { name: string }) {
  return (
    <span className="flex w-[199px] h-[50px] shrink-0 items-center justify-center">
      <span className="font-neue font-semibold text-[22px] tracking-tight text-b-fills-800 whitespace-nowrap">
        {name}
      </span>
    </span>
  );
}

export function LogoMarquee() {
  return (
    <section className="flex flex-col justify-center overflow-clip relative">
      <div className="container w-full max-w-[1296px] px-4 relative flex justify-center">
        <GridLines edges={["left", "right"]} delay={0.1} />
      </div>
      <div className="pb-16 pt-10">
        <div className="relative w-full overflow-hidden">
          <div className="relative flex">
            {[0, 1].map((copy) => (
              <div
                key={copy}
                aria-hidden={copy === 1}
                className={`flex shrink-0 items-center gap-6 pr-6 ${styles.scroll}`}
                style={{ animationDuration: "40s" }}
              >
                {LOGOS.map((name) => (
                  <Wordmark key={`${copy}-${name}`} name={name} />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
