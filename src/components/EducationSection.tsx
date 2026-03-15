"use client";

import { motion } from "framer-motion";
import SectionReveal from "./SectionReveal";

const RECOMMENDATIONS = [
  {
    number: "01",
    title: "AI生成ツールの進化を見据える",
    subtitle: "教材としてのAI活用の見通し",
    description:
      "画像・動画の自動生成ツールは急速に進化している。教材作成、授業資料、学習コンテンツの制作において、AI生成ツールが標準的な選択肢となる日は近い。教育者はこの技術的動向を把握し、適切な活用方法を検討していく必要がある。",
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
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "「効率化」の技術的背景を知る",
    subtitle: "AIは巨大化だけでなく効率化の方向にも進化",
    description:
      "AIは「大きければ大きいほど良い」という方向だけでなく、「少ない計算で高品質」という効率化の方向にも進んでいる。Unified Latentsはその好例であり、限られたリソースでもAIの恩恵を受けられる未来を示唆している。教育現場のICT環境にも示唆を与える。",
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
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "著作権・倫理の議論に備える",
    subtitle: "「AIはコピーしているのか?」に正確に答えられるように",
    description:
      "AI生成物の著作権や倫理的問題は、教育現場で避けて通れないテーマとなっている。「AIは既存の画像をコピーしているのか?」「生成された画像の権利は誰に帰属するか?」といった問いに対して、技術的な理解に基づいた正確な議論ができるよう備える必要がある。",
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
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
  },
];

const colorClasses = {
  purple: {
    bg: "bg-purple-light",
    text: "text-purple",
    border: "border-purple/30",
    number: "text-purple",
  },
  cyan: {
    bg: "bg-cyan-light",
    text: "text-cyan",
    border: "border-cyan/30",
    number: "text-cyan",
  },
  success: {
    bg: "bg-success-light",
    text: "text-success",
    border: "border-success/30",
    number: "text-success",
  },
};

export default function EducationSection() {
  return (
    <section id="education" className="py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <span className="inline-flex items-center gap-2 text-xs font-heading uppercase tracking-widest text-muted mb-4">
            <span className="w-2 h-2 rounded-full bg-success" />
            Implications
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-foreground mb-4">
            教育現場への意味
          </h2>
          <p className="text-muted text-lg max-w-2xl mb-12">
            AI画像・動画生成技術の進化は、教育現場に具体的な影響をもたらす。教育者として押さえるべき3つのポイント。
          </p>
        </SectionReveal>

        <div className="space-y-6 mb-16">
          {RECOMMENDATIONS.map((rec, i) => {
            const colors = colorClasses[rec.color];
            return (
              <SectionReveal key={rec.number} delay={i * 0.1}>
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * i }}
                  className={`bg-card-bg border ${colors.border} border-card-border rounded-xl p-6 sm:p-8 shadow-card`}
                >
                  <div className="flex flex-col sm:flex-row gap-6">
                    {/* Number & Icon */}
                    <div className="flex sm:flex-col items-center sm:items-start gap-3 sm:gap-2 shrink-0">
                      <span
                        className={`font-heading font-bold text-3xl ${colors.number} opacity-30`}
                      >
                        {rec.number}
                      </span>
                      <div
                        className={`w-12 h-12 rounded-lg ${colors.bg} flex items-center justify-center ${colors.text}`}
                      >
                        {rec.icon}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <h3 className="font-heading font-bold text-xl text-foreground mb-1">
                        {rec.title}
                      </h3>
                      <p
                        className={`text-sm ${colors.text} font-medium mb-3`}
                      >
                        {rec.subtitle}
                      </p>
                      <p className="text-sm text-muted leading-relaxed">
                        {rec.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </SectionReveal>
            );
          })}
        </div>

        {/* Closing message */}
        <SectionReveal delay={0.4}>
          <div className="bg-card-bg border border-purple/20 border-card-border rounded-xl p-8 shadow-card text-center max-w-3xl mx-auto">
            <div className="w-12 h-12 rounded-lg bg-purple-light flex items-center justify-center text-purple mx-auto mb-4">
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
                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                <path d="M2 17l10 5 10-5" />
                <path d="M2 12l10 5 10-5" />
              </svg>
            </div>
            <h3 className="font-heading font-bold text-xl text-foreground mb-3">
              この論文が示すもの
            </h3>
            <p className="text-sm text-muted leading-relaxed max-w-xl mx-auto">
              Unified
              Latentsは、AI画像・動画生成が「研究段階」から「実用段階」へと移行する技術的マイルストーンである。
              教育者がこの技術を理解することは、来るべきAI時代の教育を設計するための基礎知識となる。
              技術の進化を恐れるのではなく、理解し、適切に活用していく姿勢が求められている。
            </p>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
