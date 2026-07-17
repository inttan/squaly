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
    <div className="overflow-hidden rounded-2xl border border-border/70 bg-card/90 shadow-sm backdrop-blur-sm">
      {items.map((item, index) => {
        const open = openIndex === index;
        return (
          <div
            key={item.q}
            className={cn(
              "border-b border-border/60 last:border-b-0",
              open && "bg-brand/[0.03]"
            )}
          >
            <button
              type="button"
              id={`faq-trigger-${index}`}
              aria-expanded={open}
              aria-controls={`faq-panel-${index}`}
              onClick={() => toggle(index)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
            >
              <span className="text-sm font-bold tracking-tight text-foreground">
                {item.q}
              </span>
              <span
                className={cn(
                  "flex size-8 shrink-0 items-center justify-center rounded-xl border border-border/80 bg-muted/40 text-muted-foreground transition-all duration-300",
                  open && "border-brand/30 bg-brand/10 text-brand rotate-0"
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
                  <p className="px-5 pb-4 pr-14 text-sm leading-relaxed text-muted-foreground">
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
