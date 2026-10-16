import Link from "next/link";

const COLUMNS: { title: string; links: { t: string; h: string }[] }[] = [
  {
    title: "Products",
    links: [
      { t: "Dedicated Inference", h: "/products/dedicated-inference/" },
      { t: "Model APIs", h: "/products/model-apis/" },
      { t: "Training", h: "/products/training/" },
      { t: "Model Labs", h: "/products/baseten-for-model-labs/" },
    ],
  },
  {
    title: "Platform",
    links: [
      { t: "Model Runtimes", h: "/platform/model-performance/" },
      { t: "Infrastructure", h: "/platform/cloud-native-infrastructure/" },
      { t: "Multi-cloud", h: "/products/multi-cloud-capacity-management/" },
      { t: "Forward deployed engineers", h: "/platform/embedded-engineering/" },
    ],
  },
  {
    title: "Deployments",
    links: [
      { t: "Cloud", h: "/deployments/cloud/" },
      { t: "Self-hosted", h: "/deployments/self-hosted/" },
      { t: "Hybrid", h: "/deployments/hybrid/" },
      { t: "Model library", h: "/library/" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { t: "Large language models", h: "/solutions/llms/" },
      { t: "Compound AI", h: "/solutions/compound-ai/" },
      { t: "Image Generation", h: "/solutions/image-generation/" },
      { t: "Transcription", h: "/solutions/transcription/" },
      { t: "Text-to-speech", h: "/solutions/text-to-speech/" },
      { t: "Embeddings", h: "/solutions/embeddings/" },
      { t: "Enterprise", h: "/solutions/enterprise/" },
      { t: "Healthcare", h: "/solutions/healthcare/" },
    ],
  },
  {
    title: "Resources",
    links: [
      { t: "Documentation", h: "https://docs.baseten.co" },
      { t: "Changelog", h: "https://docs.baseten.co/changelog" },
      { t: "Base Labs", h: "https://labs.baseten.co" },
      { t: "Customers", h: "/resources/customers/" },
      { t: "Blog", h: "/blog/" },
      { t: "Guides", h: "/guides/" },
      { t: "Events", h: "/events/" },
      { t: "Savings calculator", h: "/calculator/" },
    ],
  },
  {
    title: "Company",
    links: [
      { t: "About us", h: "/about/" },
      { t: "Startups", h: "/startups/" },
      { t: "Partners", h: "/partners/" },
      { t: "Trust Center", h: "https://trust.baseten.co" },
      { t: "Careers", h: "/careers/" },
      { t: "Contact us", h: "/contact/" },
    ],
  },
];

const SOCIALS = [
  {
    t: "GitHub",
    h: "https://github.com/basetenlabs",
    d: "M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2 0 1.9 1.2 1.9 1.2 1 1.8 2.8 1.3 3.5 1 0-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.2-.4-.6-1.6.1-3.2 0 0 1-.3 3.4 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.7 1.6.3 2.8.1 3.2.8.8 1.3 1.9 1.3 3.2 0 4.6-2.8 5.6-5.5 5.9.5.4.9 1.1.9 2.2v3.3c0 .3.1.7.8.6A12 12 0 0 0 12 .3",
  },
  {
    t: "X",
    h: "https://x.com/baseten",
    d: "M18.9 1.2h3.7l-8.1 9.3L24 22.8h-7.5l-5.9-7.7-6.7 7.7H.2l8.7-9.9L0 1.2h7.7l5.3 7 6-7zm-1.3 19.4h2L6.6 3.3H4.4l13.2 17.3z",
  },
  {
    t: "LinkedIn",
    h: "https://www.linkedin.com/company/baseten",
    d: "M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.9-3-1.9 0-2.1 1.4-2.1 2.9v5.7H9.2V9h3.4v1.6h.1c.5-.9 1.6-1.9 3.4-1.9 3.6 0 4.3 2.4 4.3 5.5v6.3zM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2zM7.1 20.5H3.5V9h3.6v11.5zM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 1 .8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7c0-1-.8-1.7-1.8-1.7z",
  },
  {
    t: "YouTube",
    h: "https://www.youtube.com/@baseten",
    d: "M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.5 15.6V8.4L15.8 12l-6.3 3.6z",
  },
];

export function Footer() {
  return (
    <div className="bg-b-fills-700 text-b-fills-100">
      <div className="container max-w-[1296px] px-4">
        <div className="pt-16 pb-8">
          <div className="flex items-start justify-between gap-8 flex-wrap">
            <Link href="/" className="text-b-fills-100">
              <span className="font-neue font-semibold text-[28px] leading-none tracking-tight">
                baseten
              </span>
            </Link>
            <div className="flex items-center gap-4">
              {SOCIALS.map((s) => (
                <a
                  key={s.t}
                  href={s.h}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.t}
                  className="text-b-neutral-500 hover:text-b-bgreen-500 transition-colors"
                >
                  <svg className="size-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d={s.d} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          <div className="mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-x-6 gap-y-10">
            {COLUMNS.map((col) => (
              <div key={col.title}>
                <h3 className="font-mono uppercase text-r-label-m text-b-neutral-500 mb-4">
                  {col.title}
                </h3>
                <ul className="space-y-2.5">
                  {col.links.map((l) => (
                    <li key={l.t}>
                      <Link
                        href={l.h}
                        className="font-neue text-r-detail-reg text-b-fills-100/80 hover:text-b-bgreen-500 transition-colors"
                      >
                        {l.t}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-16 pt-6 border-t border-b-neutral-700/60 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <Link href="/terms-and-conditions/" className="font-mono uppercase text-r-label-m text-b-neutral-500 hover:text-b-fills-100 transition-colors">
                Terms and Conditions
              </Link>
              <Link href="/privacy-policy/" className="font-mono uppercase text-r-label-m text-b-neutral-500 hover:text-b-fills-100 transition-colors">
                Privacy Policy
              </Link>
              <Link href="/service-level-agreement/" className="font-mono uppercase text-r-label-m text-b-neutral-500 hover:text-b-fills-100 transition-colors">
                Service Level Agreement
              </Link>
            </div>
            <div className="flex items-center gap-6">
              <a
                href="https://status.baseten.co"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 font-mono uppercase text-r-label-m text-b-neutral-500 hover:text-b-fills-100 transition-colors"
              >
                <span className="size-2 rounded-full bg-b-bgreen-500 inline-block" />
                All systems normal
              </a>
              <span className="font-mono uppercase text-r-label-m text-b-neutral-500">
                © {new Date().getFullYear()} Baseten
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
