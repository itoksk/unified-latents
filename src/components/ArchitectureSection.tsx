"use client";

import { motion } from "framer-motion";
import SectionReveal from "./SectionReveal";

const ARCH_COMPONENTS = [
  {
    name: "Encoder",
    description:
      "入力画像を圧縮して潜在表現にマッピングする。情報量と圧縮率のバランスを学習する。",
    color: "purple" as const,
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
        <polyline points="4 14 10 14 10 20" />
        <polyline points="20 10 14 10 14 4" />
        <line x1="14" y1="10" x2="21" y2="3" />
        <line x1="3" y1="21" x2="10" y2="14" />
      </svg>
    ),
  },
  {
    name: "Prior",
    description:
      "潜在空間内で拡散モデルを使って生成を行う。ノイズから意味のある潜在表現を生成する核心部分。",
    color: "cyan" as const,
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
        <path d="M8 12a4 4 0 0 1 8 0" />
        <line x1="12" y1="12" x2="12" y2="16" />
      </svg>
    ),
  },
  {
    name: "Decoder",
    description:
      "潜在表現を高解像度の画像・動画に復元する。圧縮によって失われた細部を補完する。",
    color: "success" as const,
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
        <polyline points="15 3 21 3 21 9" />
        <polyline points="9 21 3 21 3 15" />
        <line x1="21" y1="3" x2="14" y2="10" />
        <line x1="3" y1="21" x2="10" y2="14" />
      </svg>
    ),
  },
];

const colorClasses = {
  purple: {
    bg: "bg-purple-light",
    text: "text-purple",
    border: "border-purple/30",
    dot: "bg-purple",
  },
  cyan: {
    bg: "bg-cyan-light",
    text: "text-cyan",
    border: "border-cyan/30",
    dot: "bg-cyan",
  },
  success: {
    bg: "bg-success-light",
    text: "text-success",
    border: "border-success/30",
    dot: "bg-success",
  },
};

export default function ArchitectureSection() {
  return (
    <section id="architecture" className="py-20 bg-section-alt">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <span className="inline-flex items-center gap-2 text-xs font-heading uppercase tracking-widest text-muted mb-4">
            <span className="w-2 h-2 rounded-full bg-purple" />
            Architecture
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-foreground mb-4">
            3つの統一的学習
          </h2>
          <p className="text-muted text-lg max-w-2xl mb-12">
            Unified
            Latentsの革新は、Encoder・Prior・Decoderの3つのコンポーネントを統一的に学習（co-training）すること。
            従来は別々に訓練されていたこれらを、1つの学習プロセスで最適化する。
          </p>
        </SectionReveal>

        {/* Architecture cards with arrows */}
        <SectionReveal delay={0.1}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {ARCH_COMPONENTS.map((comp, i) => {
              const colors = colorClasses[comp.color];
              return (
                <div key={comp.name} className="relative">
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.15 * i }}
                    className={`bg-card-bg border ${colors.border} border-card-border rounded-xl p-6 shadow-card h-full`}
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div
                        className={`w-12 h-12 rounded-lg ${colors.bg} flex items-center justify-center ${colors.text}`}
                      >
                        {comp.icon}
                      </div>
                      <div>
                        <span
                          className={`text-xs font-heading uppercase tracking-widest ${colors.text}`}
                        >
                          Step {i + 1}
                        </span>
                        <h3
                          className={`font-heading font-bold text-xl ${colors.text}`}
                        >
                          {comp.name}
                        </h3>
                      </div>
                    </div>
                    <p className="text-sm text-muted leading-relaxed">
                      {comp.description}
                    </p>
                  </motion.div>
                  {/* Arrow between cards */}
                  {i < ARCH_COMPONENTS.length - 1 && (
                    <div className="hidden md:flex absolute -right-4 top-1/2 -translate-y-1/2 z-10 w-8 items-center justify-center">
                      <motion.svg
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 + i * 0.15 }}
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        className="text-muted-light"
                      >
                        <polyline points="9 18 15 12 9 6" />
                      </motion.svg>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </SectionReveal>

        {/* Co-training explanation */}
        <SectionReveal delay={0.2}>
          <div className="bg-quote-bg border-l-4 border-quote-border rounded-r-lg p-6 mb-12 max-w-3xl mx-auto">
            <p className="text-sm text-foreground italic leading-relaxed mb-3">
              &ldquo;We propose a unified framework that co-trains the encoder,
              prior, and decoder, allowing the latent representation to be
              optimized end-to-end for generation quality.&rdquo;
            </p>
            <p className="text-sm text-muted">
              （日本語訳：我々は、エンコーダー・プライオア・デコーダーを共同訓練する統一的フレームワークを提案し、潜在表現を生成品質のためにエンドツーエンドで最適化することを可能にする。）
            </p>
          </div>
        </SectionReveal>

        {/* Loss Factor explanation */}
        <SectionReveal delay={0.3}>
          <div className="bg-card-bg border border-card-border rounded-xl p-6 sm:p-8 shadow-card max-w-3xl mx-auto">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-purple-light flex items-center justify-center text-purple">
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
                  <circle cx="12" cy="12" r="3" />
                  <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
                </svg>
              </div>
              <h3 className="font-heading font-semibold text-lg text-foreground">
                Loss Factor: 学習のバランスを取る鍵
              </h3>
            </div>
            <p className="text-sm text-muted leading-relaxed mb-4">
              共同訓練では、3つのコンポーネントの学習バランスが重要になる。Loss
              Factor（損失係数）は、Encoderの圧縮目標とDecoder/Priorの生成品質目標の間のバランスを制御するハイパーパラメータ。
            </p>
            <div className="bg-section-alt rounded-lg p-4">
              <p className="text-xs text-muted mb-2">簡単に言えば</p>
              <p className="text-sm text-foreground font-medium">
                「どのくらい圧縮するか」と「どのくらい品質を重視するか」のバランスを調整するつまみ。
              </p>
              <p className="text-xs text-muted mt-2">
                この値を適切に設定することで、圧縮率と品質の最適なバランスポイントを見つけることができる。
              </p>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
