import { Button, ArrowIcon } from "@/components/ui/Button";

const FEATURE_CARDS = [
  {
    title: "Pre-optimized Model APIs",
    body:
      "Test new workloads, prototype products, or evaluate the latest AI models optimized to be the fastest in production.",
    href: "/products/model-apis/",
  },
  {
    title: "Run Training on Baseten",
    body:
      "Train your models with frontier RL using the Loops SDK and easily deploy them to production inference on the same platform.",
    href: "/products/training/",
  },
  {
    title: "Baseten for Model Labs",
    body:
      "Distribute and monetize your model on Baseten infrastructure.",
    href: "/products/baseten-for-model-labs/",
  },
];

function FeatureCard({
  title,
  body,
  href,
}: {
  title: string;
  body: string;
  href: string;
}) {
  return (
    <div className="relative">
      <div className="flex flex-col shrink-0 p-6 md:p-10 gap-3">
        <p
          className={`text-pretty font-neue text-r-h4-mobile-reg font-semibold md:text-r-h4-semi`}
        >
          {title}
        </p>
        <p
          className={`[&_b]:md:font-semibold [&_strong]:md:font-semibold font-neue text-r-ps-reg text-b-grey-500`}
        >
          {body}
        </p>
        <Button href={href} variant="outline" size="sm" icon={<ArrowIcon />}>
          Learn more
        </Button>
      </div>
      <div className="relative w-full grow flex items-center justify-center" />
    </div>
  );
}

export function Platform() {
  return (
    <section className="relative pt-12 overflow-hidden lg:pt-16 bg-b-fills-100">
      <div className="container w-full max-w-[1296px] px-4 relative">
        <div className="relative pb-16">
          <div className="px-3 w-full grid gap-4 md:gap-6 mx-auto text-center justify-center">
            <span
              className={`inline-flex px-2 pt-1 pb-1 font-mono text-base font-normal tracking-tight text-b-grey-500 w-max mx-auto`}
            >
              Products
            </span>
            <div className="flex items-center w-full z-50 relative md:flex-row flex-col gap-4 md:gap-6 justify-center">
              <h2
                className={`font-neue text-r-h1-mobile-semi md:text-r-h1-semi max-w-[856px] text-pretty`}
              >
                The platform for high-performance inference
              </h2>
            </div>
          </div>
        </div>

        <div className="relative grid items-start grid-cols-1 md:grid-cols-3 bg-b-fills-200 rounded-lg overflow-hidden">
          <FeatureCard
            title={FEATURE_CARDS[0].title}
            body={FEATURE_CARDS[0].body}
            href={FEATURE_CARDS[0].href}
          />
          <FeatureCard
            title={FEATURE_CARDS[1].title}
            body={FEATURE_CARDS[1].body}
            href={FEATURE_CARDS[1].href}
          />
          <FeatureCard
            title={FEATURE_CARDS[2].title}
            body={FEATURE_CARDS[2].body}
            href={FEATURE_CARDS[2].href}
          />
        </div>
      </div>
    </section>
  );
}
