import { Button, ArrowIcon } from "@/components/ui/Button";

const QUOTES = [
  {
    quote:
      "I want the best possible experience for our users, but also for our company. Baseten has hands down provided the best performance we've seen.",
    author: "Nathan Sobo",
    role: "Founder, Zed Industries",
    logo: "Zed",
  },
  {
    quote:
      "With Baseten, we gained a lot of control over our entire inference pipeline and worked with Baseten's team to optimize our workloads.",
    author: "Sahaj Garg",
    role: "Co-founder, Wispr Flow",
    logo: "Wispr",
  },
  {
    quote:
      "With Baseten Embeddings Inference, we immediately saw 3x speed improvements. Doctors rely on speed when treating patients.",
    author: "Jagath Jai Kumar",
    role: "CTO, OpenEvidence",
    logo: "OpenEvidence",
  },
  {
    quote:
      "With the launch of Brain MAX we've discovered how addictive speech-to-text is — we use it every day and want it everywhere.",
    author: "Mahendan Karunakaran",
    role: "VP Eng, ClickUp",
    logo: "ClickUp",
  },
  {
    quote:
      "Inference for custom-built LLMs could be a major headache. Thanks to Baseten, we're getting cost-effective high-performance inference.",
    author: "Waseem Alshikh",
    role: "CTO, Writer",
    logo: "Writer",
  },
];

function QuoteCard({ quote, author, role, logo }: (typeof QUOTES)[number]) {
  return (
    <blockquote className="h-full transition-all duration-75 flex flex-col gap-6 md:gap-8 p-6 md:p-8 bg-b-fills-100 rounded-lg">
      <div className="flex h-8 max-h-8 w-auto max-w-52 shrink-0 items-center font-neue font-semibold text-xl text-b-fills-800">
        {logo}
      </div>
      <span className="text-b-fills-800 font-neue text-r-h4-mobile-reg md:text-r-h4-reg leading-relaxed">
        &ldquo;{quote}&rdquo;
      </span>
      <footer className="flex flex-col lg:items-end lg:justify-between lg:flex-row lg:gap-4 mt-auto">
        <div className="flex flex-col gap-1">
          <span className="font-neue text-r-label-m font-semibold text-b-fills-800">
            {author}
          </span>
          <span className="font-mono text-r-label-m text-b-grey-500">
            {role}
          </span>
        </div>
      </footer>
    </blockquote>
  );
}

export function Customers() {
  return (
    <section className="relative overflow-hidden bg-b-fills-100">
      <div className="container w-full max-w-[1296px] px-4 grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="relative z-20 flex flex-col items-start justify-center gap-4 md:col-span-4 md:py-12">
          <h2
            className={`text-pretty font-neue text-r-h1-mobile-semi md:text-r-h1-semi`}
          >
            What our customers are saying
          </h2>
          <Button href="/customers/" variant="outline" size="sm" icon={<ArrowIcon />}>
            See all
          </Button>
        </div>
        <div className="md:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {QUOTES.map((q, i) => (
            <QuoteCard key={i} {...q} />
          ))}
        </div>
      </div>
    </section>
  );
}
