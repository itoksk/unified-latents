import SectionReveal from "./SectionReveal";

export default function Footer() {
  return (
    <footer className="border-t border-card-border bg-section-alt">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <SectionReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Left: About */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-purple flex items-center justify-center">
                  <span className="text-white font-heading font-bold text-sm">
                    UL
                  </span>
                </div>
                <span className="font-heading font-bold text-lg text-purple">
                  Unified Latents
                </span>
              </div>
              <p className="text-sm text-muted leading-relaxed max-w-md">
                本サイトは論文 &ldquo;Unified Latents: How to train your
                latents&rdquo;
                の内容をわかりやすく再構成したものです。
              </p>
            </div>

            {/* Right: Paper info */}
            <div>
              <h3 className="font-heading font-semibold text-sm uppercase tracking-widest text-muted mb-4">
                論文情報
              </h3>
              <div className="space-y-2 text-sm text-muted">
                <p>
                  <span className="text-foreground font-medium">著者:</span>{" "}
                  Jonathan Heek, Emiel Hoogeboom, Thomas Mensink, Tim Salimans
                </p>
                <p>
                  <span className="text-foreground font-medium">所属:</span>{" "}
                  Google DeepMind Amsterdam
                </p>
                <p>
                  <span className="text-foreground font-medium">arXiv:</span>{" "}
                  <a
                    href="https://arxiv.org/abs/2602.17270"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-purple hover:underline transition-colors"
                  >
                    2602.17270
                  </a>
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-card-border flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-muted-light">
              Educational summary. Not affiliated with Google DeepMind.
            </p>
            <a
              href="https://arxiv.org/abs/2602.17270"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 text-sm text-purple border border-purple rounded-lg hover:bg-purple-light transition-colors"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                <polyline points="15 3 21 3 21 9" />
                <line x1="10" y1="14" x2="21" y2="3" />
              </svg>
              arXiv で原論文を読む
            </a>
          </div>
        </SectionReveal>
      </div>
    </footer>
  );
}
