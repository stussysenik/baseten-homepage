import { Button, ArrowIcon } from "@/components/ui/Button";

const CARDS = [
  {
    title: "Continuous Batching",
    body: "Maximize throughput by dynamically batching incoming requests at the engine level.",
  },
  {
    title: "Quantization",
    body: "Automatic FP8/INT4 quantization to reduce memory footprint without sacrificing quality.",
  },
  {
    title: "Speculative Decoding",
    body: "Use a draft model to pre-compute tokens and slash time-to-first-token.",
  },
  {
    title: "Tensor Parallelism",
    body: "Split large models across multiple GPUs for single-request acceleration.",
  },
  {
    title: "KV Cache Optimization",
    body: "Smart prefix caching to avoid redundant computation across shared prompts.",
  },
  {
    title: "Graph Compilation",
    body: "Compile model graphs once and reuse them for every subsequent request.",
  },
];

function EngineCard({ title, body }: { title: string; body: string }) {
  return (
    <div className="flex justify-center p-6 gap-4 h-full flex-col transition-all duration-200 bg-b-fills-100 rounded-lg hover:bg-b-fills-200">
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
  );
}

export function Engineered() {
  return (
    <section className="overflow-hidden bg-b-fills-200">
      <div className="container w-full max-w-[1296px] px-4 relative">
        <div className="z-20 flex flex-col items-center gap-[14px] py-10 text-center">
          <h2
            className={`text-pretty font-neue text-r-h1-mobile-semi md:text-r-h1-semi`}
          >
            Engineered for the most demanding
            <br />
            Gen AI apps
          </h2>
          <p
            className={`[&_b]:md:font-semibold [&_strong]:md:font-semibold font-neue text-r-ps-semi text-b-grey-500 max-w-3xl`}
          >
            Custom performance optimizations tailored for Gen AI applications
            are baked into the Baseten Inference Stack.
          </p>
        </div>
      </div>
      <div className="relative col-span-full">
        <div className="container w-full max-w-[1296px] px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            {CARDS.map((card) => (
              <EngineCard key={card.title} title={card.title} body={card.body} />
            ))}
          </div>
        </div>
      </div>
      <div className="container w-full max-w-[1296px] px-4">
        <div className="mt-6 col-span-full">
          <div className="relative flex flex-col gap-4 p-6 min-h-[162px] bg-b-fills-100 rounded-lg">
            <div className="flex justify-between gap-6 flex-col md:flex-row md:items-end">
              <div className="flex flex-col gap-4">
                <p
                  className={`text-pretty font-neue text-r-h4-mobile-reg font-semibold md:text-r-h4-semi`}
                >
                  Dedicated inference for custom models
                </p>
                <p
                  className={`[&_b]:md:font-semibold [&_strong]:md:font-semibold font-neue text-r-ps-reg text-b-grey-500 max-w-2xl`}
                >
                  Deploy any custom or proprietary model and get out-of-the-box
                  model performance optimizations and massive horizontal
                  scaling.
                </p>
              </div>
              <Button
                href="https://docs.baseten.co/development/model/build-your-first-model"
                variant="outline"
                size="sm"
                icon={<ArrowIcon />}
                external
              >
                Build your first model
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
