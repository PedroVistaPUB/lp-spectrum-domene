import type { ReactNode } from "react";

export const Eyebrow = ({ children, tone = "cyan" }: { children: ReactNode; tone?: "cyan" | "ember" | "muted" }) => (
  <span
    className={`rv font-mono text-[11px] uppercase tracking-[.24em] ${
      tone === "ember" ? "text-ember" : tone === "muted" ? "text-white/50" : "text-cyan"
    }`}
  >
    {children}
  </span>
);

export const Display = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <h2
    className={`rv m-0 text-[clamp(34px,5.6vw,82px)] font-black uppercase leading-[.92] tracking-[-.042em] ${className}`}
  >
    {children}
  </h2>
);

export const Section = ({ children, className = "", id }: { children: ReactNode; className?: string; id?: string }) => (
  <section id={id} className={`relative px-4 py-[clamp(90px,15vh,180px)] sm:px-8 lg:px-16 ${className}`}>
    <div className="mx-auto grid max-w-[1500px] gap-[clamp(32px,5vw,56px)]">{children}</div>
  </section>
);

export const Cta = ({
  href,
  children,
  variant = "cyan",
}: {
  href: string;
  children: ReactNode;
  variant?: "cyan" | "ember" | "ghost";
}) => {
  const base =
    "inline-flex items-center justify-center rounded px-9 text-[14px] font-black uppercase tracking-[.1em] transition-all duration-300 hover:-translate-y-0.5 min-h-[58px]";
  const skin =
    variant === "ember"
      ? "bg-ember text-ink hover:shadow-[0_0_56px_rgba(255,122,47,.5)]"
      : variant === "ghost"
      ? "border border-white/25 text-white hover:border-white hover:bg-white/[.07] font-bold"
      : "bg-cyan text-ink hover:shadow-[0_0_48px_rgba(34,223,255,.5)]";
  return (
    <a href={href} className={`${base} ${skin}`}>
      {children}
    </a>
  );
};
