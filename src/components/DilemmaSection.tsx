"use client";

import { motion } from "framer-motion";
import SectionReveal from "./SectionReveal";

const PIPELINE_STEPS = [
  {
    label: "画像",
    sublabel: "Original",
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <polyline points="21 15 16 10 5 21" />
      </svg>
    ),
  },
  {
    label: "圧縮",
    sublabel: "Encode",
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points="4 14 10 14 10 20" />
        <polyline points="20 10 14 10 14 4" />
        <line x1="14" y1="10" x2="21" y2="3" />
        <line x1="3" y1="21" x2="10" y2="14" />
      </svg>
    ),
  },
  {
    label: "生成",
    sublabel: "Generate",
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    ),
  },
];

const COMPONENTS = [
  {
    name: "Encoder",
    description: "画像をコンパクトな潜在表現に変換する",
    color: "purple" as const,
  },
  {
    name: "Prior",
    description: "潜在空間内でノイズから信号を生成する",
    color: "cyan" as const,
  },
  {
    name: "Decoder",
    description: "潜在表現から高品質な画像を復元する",
    color: "success" as const,
  },
];

const colorClasses = {
  purple: {
    bg: "bg-purple-light",
    text: "text-purple",
    border: "border-purple/30",
  },
  cyan: {
    bg: "bg-cyan-light",
    text: "text-cyan",
    border: "border-cyan/30",
  },
  success: {
    bg: "bg-success-light",
    text: "text-success",
    border: "border-success/30",
  },
};

export default function DilemmaSection() {
  return (
    <section id="dilemma" className="py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <span className="inline-flex items-center gap-2 text-xs font-heading uppercase tracking-widest text-muted mb-4">
            <span className="w-2 h-2 rounded-full bg-purple" />
            Core Problem
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-foreground mb-4">
            潜在表現のジレンマ
          </h2>
          <p className="text-muted text-lg max-w-2xl mb-12">
            AI画像生成は「どこまで情報を圧縮するか」という根本的なジレンマを抱えている。
            圧縮しすぎると品質が落ち、圧縮が足りないと計算コストが膨大になる。
          </p>
        </SectionReveal>

        {/* Pipeline visualization */}
        <SectionReveal delay={0.1}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-0 mb-16">
            {PIPELINE_STEPS.map((step, i) => (
              <div key={step.label} className="flex items-center">
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.15 }}
                  className="bg-card-bg border border-card-border rounded-xl p-6 shadow-card text-center w-36"
                >
                  <div className="w-12 h-12 rounded-lg bg-purple-light mx-auto flex items-center justify-center text-purple mb-3">
                    {step.icon}
                  </div>
                  <p className="font-heading font-semibold text-foreground">
                    {step.label}
                  </p>
                  <p className="text-xs text-muted mt-1">{step.sublabel}</p>
                </motion.div>
                {i < PIPELINE_STEPS.length - 1 && (
                  <motion.div
                    initial={{ opacity: 0, scaleX: 0 }}
                    whileInView={{ opacity: 1, scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 + i * 0.15 }}
                    className="hidden sm:block w-12 h-px bg-card-border mx-2 relative"
                  >
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 border-t-2 border-r-2 border-purple rotate-45 -mr-1" />
                  </motion.div>
                )}
              </div>
            ))}
          </div>
        </SectionReveal>

        {/* Quote */}
        <SectionReveal delay={0.2}>
          <div className="bg-quote-bg border-l-4 border-quote-border rounded-r-lg p-6 mb-16 max-w-3xl mx-auto">
            <p className="text-sm text-foreground italic leading-relaxed mb-3">
              &ldquo;Simply put, there is a trade-off between the information
              content of the latent, and the reconstruction quality of the
              output.&rdquo;
            </p>
            <p className="text-sm text-muted">
              （日本語訳：端的に言えば、潜在表現の情報量と出力の再構成品質の間にはトレードオフが存在する。）
            </p>
          </div>
        </SectionReveal>

        {/* Three components */}
        <SectionReveal delay={0.3}>
          <h3 className="font-heading font-semibold text-xl text-foreground mb-6 text-center">
            3つのコンポーネントの統一的学習
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {COMPONENTS.map((comp, i) => {
              const colors = colorClasses[comp.color];
              return (
                <motion.div
                  key={comp.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * i }}
                  className={`bg-card-bg border ${colors.border} border-card-border rounded-xl p-6 shadow-card relative`}
                >
                  <div
                    className={`w-10 h-10 rounded-lg ${colors.bg} flex items-center justify-center ${colors.text} mb-4`}
                  >
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                    </svg>
                  </div>
                  <h4
                    className={`font-heading font-bold text-lg ${colors.text} mb-2`}
                  >
                    {comp.name}
                  </h4>
                  <p className="text-sm text-muted leading-relaxed">
                    {comp.description}
                  </p>
                  {/* Connector arrow (except last) */}
                  {i < COMPONENTS.length - 1 && (
                    <div className="hidden md:block absolute -right-3 top-1/2 -translate-y-1/2 z-10">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        className="text-muted-light"
                      >
                        <polyline points="9 18 15 12 9 6" />
                      </svg>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
