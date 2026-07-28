import { useState } from "react";
import { faqs } from "../data/content";

export default function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section className="relative px-4 py-[clamp(80px,12vh,150px)] sm:px-8 lg:px-16">
      <div className="mx-auto grid max-w-[980px] gap-[clamp(26px,4vw,40px)]">
        <h2 className="rv m-0 text-[clamp(28px,4.2vw,54px)] font-black uppercase tracking-[-.042em]">
          Perguntas frequentes
        </h2>
        <div className="grid">
          {faqs.map((f, i) => (
            <div key={f.q} className="border-t border-white/15">
              <button
                type="button"
                onClick={() => setOpen((cur) => (cur === i ? -1 : i))}
                className="flex min-h-[66px] w-full cursor-pointer items-center justify-between gap-5 border-0 bg-transparent py-5 text-left text-[clamp(16px,2vw,20px)] font-semibold text-white transition-colors hover:text-cyan"
              >
                {f.q}
                <span className="flex-none font-mono text-[20px] text-cyan">{open === i ? "–" : "+"}</span>
              </button>
              {open === i && (
                <p className="m-0 max-w-[68ch] pb-6 text-[16px] leading-[1.64] text-white/60 [text-wrap:pretty]">
                  {f.a}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
