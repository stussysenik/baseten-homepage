"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowIcon, Button } from "@/components/ui/Button";

const PRODUCT_MENU = [
  { t: "Dedicated Inference", h: "/products/dedicated-inference/" },
  { t: "Model APIs", h: "/products/model-apis/" },
  { t: "Training", h: "/products/training/" },
  { t: "Model Labs", h: "/products/baseten-for-model-labs/" },
  { t: "Model Runtimes", h: "/platform/model-performance/" },
  { t: "Infrastructure", h: "/platform/cloud-native-infrastructure/" },
  { t: "Multi-cloud", h: "/products/multi-cloud-capacity-management/" },
  { t: "Forward deployed engineers", h: "/platform/embedded-engineering/" },
];

const LINKS = [
  { t: "Solutions", h: "/solutions/llms/" },
  { t: "Resources", h: "/blog/" },
  { t: "Models", h: "/library/" },
  { t: "Customers", h: "/resources/customers/" },
  { t: "Pricing", h: "/pricing/" },
  { t: "Base Labs", h: "https://labs.baseten.co", external: true },
  { t: "Docs", h: "https://docs.baseten.co", external: true },
];

function Wordmark() {
  return (
    <span className="font-neue font-semibold text-[20px] leading-none tracking-tight text-b-fills-800">
      baseten
    </span>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [banner, setBanner] = useState(true);

  useEffect(() => {
    if (window.localStorage.getItem("cookie-consent")) setBanner(false);
  }, []);

  const dismiss = () => {
    window.localStorage.setItem("cookie-consent", "1");
    setBanner(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {banner && (
        <div className="bg-b-bgreen-500 text-b-fills-800">
          <div className="grid-layout items-center py-2 text-r-detail-mobile-reg md:text-r-detail-reg">
            <p className="col-span-10 max-md:!text-[12px] max-md:!leading-[16px]">
              Baseten uses cookies to improve your experience on our site. By
              using the site, you consent to our{" "}
              <Link className="underline" href="/privacy-policy/">
                Privacy Policy
              </Link>
              .
            </p>
            <div className="col-span-2 flex justify-end">
              <button
                onClick={dismiss}
                className="font-mono uppercase text-r-label-m cursor-pointer underline hover:no-underline"
              >
                Got it
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="bg-b-fills-100">
        <div className="grid-layout">
          <nav className="col-span-12 flex items-center justify-between h-[38px]">
            <div className="flex items-center gap-6">
              <Link
                className="max-h-[34px] text-b-fills-800 hover:text-b-bgreen-600 transition-colors duration-100"
                href="/"
              >
                <Wordmark />
              </Link>
              <div className="relative group" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
                <button className="font-mono uppercase text-r-label-m cursor-pointer py-2 flex items-center gap-1">
                  Products
                  <svg className="size-2" viewBox="0 0 8 6" fill="currentColor" aria-hidden="true">
                    <path d="M0 0h8L4 6z" />
                  </svg>
                </button>
                {open && (
                  <div className="absolute left-0 top-full -translate-x-4 w-[560px] bg-b-fills-100 outline outline-1 outline-b-fills-800/15 p-6 grid grid-cols-2 gap-x-8 gap-y-1 shadow-sm">
                    {PRODUCT_MENU.map((item) => (
                      <Link
                        key={item.t}
                        href={item.h}
                        className="font-neue text-r-detail-reg py-1.5 hover:text-b-bgreen-600 transition-colors"
                      >
                        {item.t}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center gap-6">
              <ul className="items-center hidden xl:flex gap-6">
                {LINKS.map((l) => (
                  <li key={l.t} className="relative">
                    {l.external ? (
                      <a
                        className="font-mono uppercase text-r-label-m hover:text-b-bgreen-600 transition-colors"
                        href={l.h}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {l.t}
                      </a>
                    ) : (
                      <Link
                        className="font-mono uppercase text-r-label-m hover:text-b-bgreen-600 transition-colors"
                        href={l.h}
                      >
                        {l.t}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
              <div className="flex items-center gap-2">
                <Link
                  className="font-mono uppercase text-r-label-m hover:text-b-bgreen-600 transition-colors px-2"
                  href="https://login.baseten.co"
                >
                  Log in
                </Link>
                <Button
                  href="https://login.baseten.co/sign-up"
                  size="sm"
                  external
                  icon={<ArrowIcon />}
                >
                  Get started
                </Button>
              </div>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
