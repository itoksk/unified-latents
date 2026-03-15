"use client";

import { motion } from "framer-motion";

const STATS = [
  {
    value: "FID 1.4",
    label: "ImageNet-512",
    color: "purple" as const,
  },
  {
    value: "FVD 1.3",
    label: "Kinetics-600",
    color: "cyan" as const,
  },
  {
    value: "3-in-1",
    label: "統一フレームワーク",
    color: "success" as const,
  },
];

const colorMap = {
  purple: {
    bg: "bg-purple-light",
    text: "text-purple",
    border: "border-purple/20",
    dot: "bg-purple",
  },
  cyan: {
    bg: "bg-cyan-light",
    text: "text-cyan",
    border: "border-cyan/20",
    dot: "bg-cyan",
  },
  success: {
    bg: "bg-success-light",
    text: "text-success",
    border: "border-success/20",
    dot: "bg-success",
  },
};

export default function HeroSection() {
  return (
    <section
      id="overview"
      className="relative min-h-screen flex items-center pt-16 overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 -left-32 w-64 h-64 bg-purple/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-32 w-80 h-80 bg-cyan/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-3xl">
          {/* Tag */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <span className="inline-flex items-center gap-2 text-xs font-heading uppercase tracking-widest text-muted mb-6">
              <span className="w-2 h-2 rounded-full bg-purple" />
              Google DeepMind / arXiv 2602.17270
            </span>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="font-heading font-bold text-5xl sm:text-6xl lg:text-7xl text-foreground mb-4"
          >
            Unified{" "}
            <span className="text-purple">Latents</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="font-heading text-xl sm:text-2xl text-muted mb-6"
          >
            AI画像・動画生成の次世代基盤技術
          </motion.p>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-base sm:text-lg text-muted leading-relaxed max-w-2xl mb-12"
          >
            Google
            DeepMindが発表した、AIによる画像・動画生成の効率と品質を同時に向上させる新しい技術。
            従来のトレードオフを克服し、少ない計算量で最高水準の生成品質を実現する。
          </motion.p>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-4"
          >
            {STATS.map((stat, i) => {
              const colors = colorMap[stat.color];
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: 0.7 + i * 0.1 }}
                  className={`bg-card-bg border ${colors.border} border-card-border rounded-xl p-5 shadow-card`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span
                      className={`w-2 h-2 rounded-full ${colors.dot}`}
                    />
                    <span
                      className={`font-heading font-bold text-2xl ${colors.text}`}
                    >
                      {stat.value}
                    </span>
                  </div>
                  <p className="text-sm text-muted">{stat.label}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-6 h-10 rounded-full border-2 border-muted-light flex items-start justify-center pt-2"
          >
            <div className="w-1 h-2 rounded-full bg-muted-light" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
