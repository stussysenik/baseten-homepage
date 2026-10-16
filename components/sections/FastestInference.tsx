"use client";

import { Button, ArrowIcon } from "@/components/ui/Button";

const CARDS = [
  {
    title: "Inference Engine",
    body: "A purpose-built inference engine that delivers sub-100ms latencies on the most demanding workloads.",
  },
  {
    title: "Autoscaling",
    body: "Scale from zero to thousands of replicas in seconds — pay only for what you use.",
  },
  {
    title: "Model Catalog",
    body: "Access the latest open-source models, optimized and ready to deploy with a single click.",
  },
  {
    title: "Observability",
    body: "Real-time dashboards, traces, and alerts so you always know what your models are doing.",
  },
];

function FeatureCard({ title, body }: { title: string; body: string }) {
  return (
    <div className="relative">
      <div className="relative group p-px h-full overflow-hidden rounded-lg">
        <div className="absolute inset-0 bg-b-bgreen-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="relative bg-b-fills-100 rounded-lg p-6 md:p-8 h-full flex flex-col gap-4">
          <h3
            className={`font-neue text-r-h4-mobile-semi md:text-r-h4-semi text-pretty`}
          >
            {title}
          </h3>
          <p
            className={`[&_b]:md:font-semibold [&_strong]:md:font-semibold font-neue text-r-ps-reg text-b-grey-500`}
          >
            {body}
          </p>
        </div>
      </div>
    </div>
  );
}

export function FastestInference() {
  return (
    <section className="relative overflow-hidden bg-b-fills-100">
      <div className="relative py-8 grid-layout md:pt-16 md:pb-14">
        <h1
          className={`text-pretty font-neue text-r-h1-mobile-semi md:text-r-h1-semi`}
        >
          The fastest inference takes more than GPUs.
        </h1>
        <p
          className={`[&_b]:md:font-semibold [&_strong]:md:font-semibold font-neue text-r-ps-semi md:text-r-ps-semi text-b-grey-500 mt-4 max-w-3xl`}
        >
          Baseten delivers the infrastructure, tooling, and expertise needed to
          bring the most performant AI products to market.
        </p>
      </div>
      <div className="relative grid-layout pb-12">
        <div className="col-span-full">
          <div className="relative grid gap-6 my-6 md:grid-cols-2 overflow-x-clip">
            {CARDS.map((card) => (
              <FeatureCard key={card.title} title={card.title} body={card.body} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
