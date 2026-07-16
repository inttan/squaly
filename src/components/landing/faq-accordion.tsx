"use client";

import { useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";
import { cn } from "@/lib/utils";
import { ChevronDown } from "lucide-react";

export type FaqItem = {
  q: string;
  a: string;
};

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const reduce = useReducedMotion();

  function toggle(index: number) {
    setOpenIndex((current) => (current === index ? null : index));
  }

  return (
    <div className="divide-y divide-border overflow-hidden rounded-3xl border border-border bg-card">
      {items.map((item, index) => {
        const open = openIndex === index;
        return (
          <div key={item.q} className="px-5">
            <button
              type="button"
              id={`faq-trigger-${index}`}
              aria-expanded={open}
              aria-controls={`faq-panel-${index}`}
              onClick={() => toggle(index)}
              className="flex w-full items-center justify-between gap-4 py-4 text-left"
            >
              <span className="text-sm font-bold tracking-tight text-foreground">
                {item.q}
              </span>
              <span
                className={cn(
                  "flex size-8 shrink-0 items-center justify-center rounded-full border border-border bg-muted/40 text-muted-foreground transition-colors duration-300",
                  open && "border-brand/25 bg-brand/10 text-brand"
                )}
              >
                <ChevronDown
                  className={cn(
                    "size-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                    open && "rotate-180"
                  )}
                  strokeWidth={2.25}
                />
              </span>
            </button>

            <AnimatePresence initial={false}>
              {open && (
                <motion.div
                  id={`faq-panel-${index}`}
                  role="region"
                  aria-labelledby={`faq-trigger-${index}`}
                  initial={
                    reduce
                      ? { height: "auto", opacity: 1 }
                      : { height: 0, opacity: 0 }
                  }
                  animate={{ height: "auto", opacity: 1 }}
                  exit={
                    reduce
                      ? { height: "auto", opacity: 1 }
                      : { height: 0, opacity: 0 }
                  }
                  transition={{
                    height: {
                      duration: reduce ? 0 : 0.32,
                      ease: [0.22, 1, 0.36, 1],
                    },
                    opacity: {
                      duration: reduce ? 0 : 0.22,
                      ease: "easeOut",
                    },
                  }}
                  className="overflow-hidden"
                >
                  <p className="pb-4 pr-10 text-sm leading-relaxed text-muted-foreground">
                    {item.a}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
