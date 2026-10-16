import { Button, ArrowIcon } from "@/components/ui/Button";

export function CTA() {
  return (
    <section className="relative overflow-hidden pt-[1px] bg-b-fills-200">
      <div className="container w-full max-w-[1296px] px-4 relative py-8 md:pb-[70px]">
        <div className="relative gap-4 lg:gap-8 flex flex-col w-full items-center px-4 text-center">
          <h2
            className={`text-pretty font-neue text-r-h1-mobile-semi md:text-r-h1-semi`}
          >
            Explore Baseten today
          </h2>
          <div className="flex flex-col flex-wrap w-full md:w-auto max-w-full items-center md:flex-row gap-4 justify-center">
            <Button
              href="https://login.baseten.co/sign-up"
              variant="green"
              size="lg"
              icon={<ArrowIcon />}
              external
            >
              Start deploying
            </Button>
            <Button href="/talk-to-us/" variant="outline" size="lg" icon={<ArrowIcon />}>
              Talk to an engineer
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
