"use client";

import SectionReveal from "./SectionReveal";

const REASONS = [
  {
    number: "01",
    title: "AI画像・動画生成の今後を理解する",
    description:
      "生成AIの技術進化を理解することで、教育現場でのAI活用の見通しを持つことができる。画像・動画生成の次のステップがどこに向かっているかを知ることは、デジタルリテラシー教育の基盤となる。",
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="10" />
        <path d="M12 16v-4" />
        <path d="M12 8h.01" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "「より少ない計算で、より高品質に」という方向性",
    description:
      "AIは巨大化するだけではない。この論文は、効率的な手法で従来を凌駕する品質を達成する方向性を示している。計算リソースの制約がある教育現場にとって、この技術的潮流は重要な意味を持つ。",
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "著作権・倫理の議論の基礎知識",
    description:
      "AI生成物の著作権や倫理的問題を議論するためには、生成AIがどのように画像や動画を作り出しているかの基本的な仕組みを理解する必要がある。この論文は、その技術的基盤を提供する。",
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
  },
];

export default function WhySection() {
  return (
    <section id="why" className="py-20 bg-section-alt">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <span className="inline-flex items-center gap-2 text-xs font-heading uppercase tracking-widest text-muted mb-4">
            <span className="w-2 h-2 rounded-full bg-purple" />
            Why it matters
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-foreground mb-4">
            なぜ教育者が知るべきか
          </h2>
          <p className="text-muted text-lg max-w-2xl mb-12">
            AI生成技術の進化は、教育現場に直接的な影響をもたらす。その最前線にある研究を理解する3つの理由。
          </p>
        </SectionReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {REASONS.map((reason, i) => (
            <SectionReveal key={reason.number} delay={i * 0.1}>
              <div className="bg-card-bg border border-card-border rounded-xl p-6 shadow-card h-full flex flex-col">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-purple-light flex items-center justify-center text-purple">
                    {reason.icon}
                  </div>
                  <span className="font-heading font-bold text-sm text-purple">
                    {reason.number}
                  </span>
                </div>
                <h3 className="font-heading font-semibold text-lg text-foreground mb-3">
                  {reason.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed flex-1">
                  {reason.description}
                </p>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
