"use client";

import { motion } from "framer-motion";
import SectionReveal from "./SectionReveal";

const COMPARISON_DATA = [
  { name: "Unified Latents", fid: 4.1, color: "cyan" as const, highlight: true },
  { name: "Pixel Diffusion", fid: 5.0, color: "muted" as const, highlight: false },
  { name: "SD Latents", fid: 6.8, color: "muted" as const, highlight: false },
];

const MAX_FID = 8;

export default function EfficiencySection() {
  return (
    <section id="efficiency" className="py-20 bg-section-alt">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <span className="inline-flex items-center gap-2 text-xs font-heading uppercase tracking-widest text-muted mb-4">
            <span className="w-2 h-2 rounded-full bg-cyan" />
            Efficiency
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-foreground mb-4">
            少ない計算で高品質
          </h2>
          <p className="text-muted text-lg max-w-2xl mb-12">
            Unified
            Latentsは、従来のピクセル空間拡散モデルやStable
            Diffusion型の潜在空間モデルを上回る性能を、より少ない計算量で達成する。
          </p>
        </SectionReveal>

        {/* Comparison bars */}
        <SectionReveal delay={0.1}>
          <div className="bg-card-bg border border-card-border rounded-xl p-6 sm:p-8 shadow-card mb-12">
            <h3 className="font-heading font-semibold text-lg text-foreground mb-6">
              FID スコア比較（ImageNet-256 / Class-conditional）
            </h3>
            <p className="text-xs text-muted mb-6">
              FID（Frechet Inception Distance）: 低いほど高品質
            </p>
            <div className="space-y-6">
              {COMPARISON_DATA.map((item, i) => {
                const widthPercent = (item.fid / MAX_FID) * 100;
                return (
                  <div key={item.name}>
                    <div className="flex items-center justify-between mb-2">
                      <span
                        className={`text-sm font-medium ${
                          item.highlight ? "text-cyan" : "text-muted"
                        }`}
                      >
                        {item.name}
                      </span>
                      <span
                        className={`font-heading font-bold text-sm ${
                          item.highlight ? "text-cyan" : "text-muted"
                        }`}
                      >
                        {item.fid}
                      </span>
                    </div>
                    <div className="h-3 bg-section-alt rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${widthPercent}%` }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 0.8,
                          delay: 0.2 + i * 0.1,
                          ease: [0.25, 0.1, 0.25, 1],
                        }}
                        className={`h-full rounded-full ${
                          item.highlight ? "bg-cyan" : "bg-muted-light"
                        }`}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </SectionReveal>

        {/* Quote */}
        <SectionReveal delay={0.2}>
          <div className="bg-quote-bg border-l-4 border-quote-border rounded-r-lg p-6 mb-12 max-w-3xl mx-auto">
            <p className="text-sm text-foreground italic leading-relaxed mb-3">
              &ldquo;UL outperforms other approaches including pixel space
              diffusion models and the latent space approach from Stable
              Diffusion with an FID of 4.1 on class-conditional ImageNet
              256x256 generation.&rdquo;
            </p>
            <p className="text-sm text-muted">
              （日本語訳：ULはクラス条件付きImageNet
              256x256生成において、ピクセル空間拡散モデルやStable
              Diffusionの潜在空間アプローチを含む他の手法を、FID
              4.1で上回る。）
            </p>
          </div>
        </SectionReveal>

        {/* Key points */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <SectionReveal delay={0.3}>
            <div className="bg-card-bg border border-card-border rounded-xl p-6 shadow-card h-full">
              <div className="w-10 h-10 rounded-lg bg-cyan-light flex items-center justify-center text-cyan mb-4">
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
                  <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
                  <polyline points="17 6 23 6 23 12" />
                </svg>
              </div>
              <h3 className="font-heading font-semibold text-foreground mb-2">
                計算効率の向上
              </h3>
              <p className="text-sm text-muted leading-relaxed">
                潜在空間を適切に設計することで、ピクセル空間で直接処理するよりも大幅に少ない計算量で同等以上の品質を達成する。これは教育現場など計算リソースに制約がある環境にとって重要な進展。
              </p>
            </div>
          </SectionReveal>
          <SectionReveal delay={0.4}>
            <div className="bg-card-bg border border-card-border rounded-xl p-6 shadow-card h-full">
              <div className="w-10 h-10 rounded-lg bg-success-light flex items-center justify-center text-success mb-4">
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
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
              </div>
              <h3 className="font-heading font-semibold text-foreground mb-2">
                品質の向上
              </h3>
              <p className="text-sm text-muted leading-relaxed">
                ImageNet-512ではFID
                1.4を達成し、これは画像生成品質の最高水準を更新する結果。AIが生成する画像の品質が「区別がつかない」レベルに近づいている。
              </p>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
