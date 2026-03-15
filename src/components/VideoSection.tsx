"use client";

import { motion } from "framer-motion";
import SectionReveal from "./SectionReveal";

const VIDEO_COMPARISON = [
  {
    name: "Unified Latents",
    fvd: 1.3,
    highlight: true,
  },
  {
    name: "Video Diffusion",
    fvd: 16.2,
    highlight: false,
  },
  {
    name: "MAGVIT-v2",
    fvd: 1.5,
    highlight: false,
  },
  {
    name: "W.A.L.T.",
    fvd: 2.5,
    highlight: false,
  },
];

const MAX_FVD = 18;

export default function VideoSection() {
  return (
    <section id="video" className="py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <span className="inline-flex items-center gap-2 text-xs font-heading uppercase tracking-widest text-muted mb-4">
            <span className="w-2 h-2 rounded-full bg-cyan" />
            Video Generation
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-foreground mb-4">
            動画生成への展開
          </h2>
          <p className="text-muted text-lg max-w-2xl mb-12">
            Unified
            Latentsは画像だけでなく、動画生成においても最高水準の結果を達成している。
            AI動画が「使える」レベルに急速に近づいている。
          </p>
        </SectionReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* FVD Score card */}
          <SectionReveal delay={0.1}>
            <div className="bg-card-bg border border-card-border rounded-xl p-6 sm:p-8 shadow-card h-full">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-lg bg-cyan-light flex items-center justify-center text-cyan">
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
                    <polygon points="23 7 16 12 23 17 23 7" />
                    <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
                  </svg>
                </div>
                <div>
                  <p className="font-heading font-bold text-3xl text-cyan">
                    FVD 1.3
                  </p>
                  <p className="text-xs text-muted">Kinetics-600</p>
                </div>
              </div>
              <p className="text-sm text-muted leading-relaxed mb-6">
                FVD（Frechet Video
                Distance）は動画生成の品質を測る指標で、低いほど高品質。Unified
                Latentsは、Kinetics-600ベンチマークにおいてFVD
                1.3を達成し、最高水準を記録している。
              </p>
              <div className="bg-section-alt rounded-lg p-4">
                <p className="text-xs font-heading uppercase tracking-widest text-muted mb-2">
                  意味するもの
                </p>
                <p className="text-sm text-foreground font-medium">
                  AI動画が「使える」レベルに近づいている
                </p>
                <p className="text-xs text-muted mt-1">
                  動画生成ツールが実用的な教材作成や学習コンテンツ制作に活用できる日が近い。
                </p>
              </div>
            </div>
          </SectionReveal>

          {/* Comparison chart */}
          <SectionReveal delay={0.2}>
            <div className="bg-card-bg border border-card-border rounded-xl p-6 sm:p-8 shadow-card h-full">
              <h3 className="font-heading font-semibold text-lg text-foreground mb-2">
                FVD スコア比較
              </h3>
              <p className="text-xs text-muted mb-6">
                Kinetics-600 / 低いほど高品質
              </p>
              <div className="space-y-5">
                {VIDEO_COMPARISON.map((item, i) => {
                  const widthPercent = (item.fvd / MAX_FVD) * 100;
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
                          {item.fvd}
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
        </div>

        {/* Additional context */}
        <SectionReveal delay={0.3}>
          <div className="mt-8 bg-quote-bg border-l-4 border-quote-border rounded-r-lg p-6 max-w-3xl mx-auto">
            <p className="text-sm text-foreground leading-relaxed">
              動画生成は画像生成よりも格段に難しい技術的課題である。時間軸方向の一貫性（temporal
              consistency）を保ちながら、各フレームの品質も維持する必要がある。Unified
              Latentsが画像と動画の両方で最高水準を達成していることは、このフレームワークの汎用性の高さを示している。
            </p>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
