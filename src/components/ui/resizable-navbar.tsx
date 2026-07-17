"use client";

/**
 * Aceternity UI — Resizable Navbar
 * Fixed full-width floating pill shell (max-w-7xl for desktop room).
 * @see https://ui.aceternity.com/components/resizable-navbar
 */
import { cn } from "@/lib/utils";
import { IconMenu2, IconX } from "@tabler/icons-react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "motion/react";
import React, { useRef, useState } from "react";

interface NavbarProps {
  children: React.ReactNode;
  className?: string;
}

interface NavBodyProps {
  children: React.ReactNode;
  className?: string;
  visible?: boolean;
}

interface NavItemsProps {
  items: {
    name: string;
    link: string;
  }[];
  className?: string;
  onItemClick?: () => void;
}

interface MobileNavProps {
  children: React.ReactNode;
  className?: string;
  visible?: boolean;
}

interface MobileNavHeaderProps {
  children: React.ReactNode;
  className?: string;
}

interface MobileNavMenuProps {
  children: React.ReactNode;
  className?: string;
  isOpen: boolean;
  onClose: () => void;
}

export const Navbar = ({ children, className }: NavbarProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setVisible(latest > 24);
  });

  return (
    <motion.div
      ref={ref}
      className={cn(
        "pointer-events-none fixed inset-x-0 top-0 z-50 w-full",
        className
      )}
    >
      <div className="pointer-events-none flex justify-center px-3 pt-4 sm:px-4 sm:pt-5">
        <div className="pointer-events-auto w-full max-w-7xl">
          {React.Children.map(children, (child) =>
            React.isValidElement(child)
              ? React.cloneElement(
                  child as React.ReactElement<{ visible?: boolean }>,
                  { visible }
                )
              : child
          )}
        </div>
      </div>
    </motion.div>
  );
};

export const NavBody = ({ children, className, visible }: NavBodyProps) => {
  return (
    <motion.div
      animate={{
        boxShadow: visible
          ? "0 8px 30px rgba(20, 20, 20, 0.08), 0 1px 0 rgba(255,255,255,0.6) inset"
          : "0 1px 0 rgba(20, 20, 20, 0.04)",
      }}
      transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
      className={cn(
        "relative z-[60] mx-auto hidden w-full flex-row items-center justify-between rounded-xl border border-border/70 bg-background/85 px-2 py-2 shadow-[0_8px_30px_oklch(0.3_0.04_170_/_0.08)] backdrop-blur-xl lg:flex sm:px-3",
        className
      )}
    >
      {children}
    </motion.div>
  );
};

export const NavItems = ({ items, className, onItemClick }: NavItemsProps) => {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <motion.div
      onMouseLeave={() => setHovered(null)}
      className={cn(
        "absolute inset-0 hidden flex-1 flex-row items-center justify-center space-x-0.5 text-sm font-semibold text-muted-foreground lg:flex",
        className
      )}
    >
      {items.map((item, idx) => (
        <a
          onMouseEnter={() => setHovered(idx)}
          onClick={onItemClick}
          className="relative px-3.5 py-2 text-[14px] font-semibold tracking-[-0.01em] text-muted-foreground transition-colors hover:text-foreground"
          key={`link-${idx}`}
          href={item.link}
        >
          {hovered !== null && hovered === idx && (
            <motion.div
              layoutId="hovered"
              className="absolute inset-0 h-full w-full rounded-xl bg-muted/80"
            />
          )}
          <span className="relative z-20">{item.name}</span>
        </a>
      ))}
    </motion.div>
  );
};

export const MobileNav = ({ children, className, visible }: MobileNavProps) => {
  return (
    <motion.div
      animate={{
        boxShadow: visible
          ? "0 8px 30px rgba(20, 20, 20, 0.08)"
          : "0 1px 0 rgba(20, 20, 20, 0.04)",
      }}
      transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
      className={cn(
        "relative z-50 mx-auto flex w-full flex-col items-center justify-between rounded-xl border border-border/70 bg-background/85 px-2 py-2 shadow-[0_8px_30px_oklch(0.3_0.04_170_/_0.08)] backdrop-blur-xl lg:hidden",
        className
      )}
    >
      {children}
    </motion.div>
  );
};

export const MobileNavHeader = ({
  children,
  className,
}: MobileNavHeaderProps) => {
  return (
    <div
      className={cn("flex w-full flex-row items-center justify-between", className)}
    >
      {children}
    </div>
  );
};

export const MobileNavMenu = ({
  children,
  className,
  isOpen,
}: MobileNavMenuProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -8, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -8, scale: 0.97 }}
          transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
          className={cn(
            "absolute inset-x-0 top-[calc(100%+0.75rem)] z-50 flex w-full flex-col items-start justify-start gap-1 rounded-3xl border border-border bg-background p-3 shadow-[0_16px_48px_rgba(20,20,20,0.12)]",
            className
          )}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export const MobileNavToggle = ({
  isOpen,
  onClick,
}: {
  isOpen: boolean;
  onClick: () => void;
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={isOpen ? "Tutup menu" : "Buka menu"}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background text-foreground"
    >
      {isOpen ? (
        <IconX className="h-4 w-4" />
      ) : (
        <IconMenu2 className="h-4 w-4" />
      )}
    </button>
  );
};

export const NavbarLogo = ({
  href = "/",
  name = "Squaly",
}: {
  href?: string;
  name?: string;
}) => {
  return (
    <a
      href={href}
      className="relative z-20 flex items-center gap-2.5 rounded-xl py-1 pl-1.5 pr-2 sm:pl-2 sm:gap-3"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/brand/icon-32.png"
        alt=""
        width={36}
        height={36}
        className="size-9 shrink-0 rounded-xl shadow-sm"
      />
      <span className="font-heading text-[19px] font-extrabold tracking-[-0.04em] text-foreground sm:text-[20px]">
        {name}
      </span>
    </a>
  );
};

export const NavbarButton = ({
  href,
  as: Tag = "a",
  children,
  className,
  variant = "primary",
  ...props
}: {
  href?: string;
  as?: React.ElementType;
  children: React.ReactNode;
  className?: string;
  variant?: "primary" | "secondary" | "dark" | "gradient";
} & (
  | React.ComponentPropsWithoutRef<"a">
  | React.ComponentPropsWithoutRef<"button">
)) => {
  const baseStyles =
    "inline-flex h-10 items-center justify-center gap-2 whitespace-nowrap rounded-xl px-4 text-[13px] font-semibold tracking-tight transition-all select-none sm:px-5 sm:text-[14px] disabled:pointer-events-none disabled:opacity-45";

  const variantStyles = {
    primary:
      "bg-brand text-brand-foreground shadow-[0_1px_0_oklch(1_0_0_/_0.2)_inset,0_8px_20px_-8px_var(--glow-brand)] hover:opacity-90",
    secondary:
      "bg-transparent text-muted-foreground shadow-none hover:bg-muted/60 hover:text-foreground",
    dark: "bg-foreground text-background hover:opacity-90",
    gradient: "bg-brand text-brand-foreground",
  };

  return (
    <Tag
      href={href || undefined}
      className={cn(baseStyles, variantStyles[variant], className)}
      {...props}
    >
      {children}
    </Tag>
  );
};
