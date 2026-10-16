"use client";

import { useState } from "react";
import { Button, ArrowIcon } from "@/components/ui/Button";
import { Lottie } from "@/components/fx/Lottie";

const ACCORDION_ITEMS = [
  {
    title: "Multi-cloud capacity",
    body: "Deploy across AWS, GCP, and Azure from a single control plane.",
  },
  {
    title: "Self-hosted option",
    body: "Run Baseten inside your own VPC for full data sovereignty.",
  },
  {
    title: "Global reach",
    body: "Route inference to the nearest region for the lowest possible latency.",
  },
];

function Accordion({
  items,
}: {
  items: { title: string; body: string }[];
}) {
  const [open, setOpen] = useState(0);
  return (
    <div className="flex flex-col gap-2">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={i} className="relative border-b border-b-grey-100">
            <button
              onClick={() => setOpen(i)}
              className={`w-full flex items-center justify-between py-4 text-left font-neue transition-colors ${isOpen ? "text-b-fills-800" : "text-b-grey-500 hover:text-b-fills-800"}`}
            >
              <span className="text-r-h4-mobile-reg md:text-r-h4-reg">
                {item.title}
              </span>
              <span
                className={`size-4 flex items-center justify-center transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}
              >
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-4">
                  <path d="M8 3V13M3 8H13" />
                </svg>
              </span>
            </button>
            <div
              className={`grid transition-[grid-template-rows] duration-300 ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
            >
              <div className="overflow-hidden">
                <p
                  className={`pb-4 font-neue text-r-ps-reg text-b-grey-500`}
                >
                  {item.body}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function ScaleFast() {
  return (
    <section className="relative pb-12 overflow-hidden bg-b-fills-200">
      <div className="container w-full max-w-[1296px] px-4 relative">
        <div className="relative flex flex-col gap-4 px-6 py-12 col-span-full">
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-6">
            <h2
              className={`font-neue text-r-h1-mobile-semi md:text-r-h1-semi max-w-3xl text-pretty`}
            >
              Scale fast — in our cloud or yours.
            </h2>
            <Button
              href="/platform/cloud-native-infrastructure/"
              variant="outline"
              size="sm"
              icon={<ArrowIcon />}
            >
              Learn more
            </Button>
          </div>
          <p
            className={`[&_b]:md:font-semibold [&_strong]:md:font-semibold font-neue text-r-ps-semi text-b-grey-500 max-w-3xl`}
          >
            Rapidly scale workloads across any cloud provider with global
            capacity. We offer single-tenant and self-hosted deployment models
            to meet your security and compliance needs.
          </p>
        </div>
      </div>
      <div className="flex flex-col gap-6">
        <div className="relative">
          <div className="relative grid-layout min-h-[140px] lg:h-[464px] px-4">
            <div className="relative h-full max-w-full overflow-hidden col-span-full rounded-lg bg-b-fills-100">
              <Lottie
                path="/animations/map.json"
                className="w-full h-full"
                loop
              />
            </div>
          </div>
        </div>
        <div className="relative">
          <div className="container w-full max-w-[1296px] px-4">
            <div className="relative flex flex-col lg:flex-row gap-x-6">
              <div className="flex relative transition-all duration-300 lg:w-[calc(50%-12px)]">
                <Accordion items={ACCORDION_ITEMS} />
              </div>
              <div className="flex relative transition-all duration-300 lg:w-[calc(50%-12px)]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
