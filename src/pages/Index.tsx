import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { tokenize, decode } from "../lib/tokenizer";
import { TokenStream } from "../components/TokenStream";
import { VocabLedger } from "../components/VocabLedger";
import { OutputArray } from "../components/OutputArray";

const PLACEHOLDER = `Hello, world! Hello.`;

const Index = () => {
  const [text, setText] = useState(PLACEHOLDER);
  const result = useMemo(() => tokenize(text), [text]);
  const decoded = useMemo(() => decode(result.ids, result.vocab), [result.ids, result.vocab]);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="border-b border-border px-6 py-3 flex items-center justify-between">
        <div className="flex items-baseline gap-3">
          <h1 className="font-mono text-sm font-bold tracking-tighter text-foreground">
            TOKEN_VISUALIZER
          </h1>
        </div>
        <div className="flex gap-6 font-mono text-xs text-muted-foreground">
          <span>
            Vocab Size:{" "}
            <span className="text-token-id font-bold">{result.vocab.length}</span>
          </span>
          <span>
            Seq Length:{" "}
            <span className="text-token-id font-bold">{result.ids.length}</span>
          </span>
        </div>
      </header>

      <div className="flex-1 flex flex-col lg:flex-row">
        {/* Main Pipeline */}
        <main className="flex-1 flex flex-col min-w-0">
          {/* L3: Input */}
          <section className="border-b border-border p-6">
            <label className="font-mono text-xs text-muted-foreground uppercase tracking-wider mb-2 block">
              01 — Raw Input
            </label>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Type or paste text here..."
              rows={3}
              className="w-full bg-transparent font-mono text-base text-foreground resize-none outline-none placeholder:text-muted-foreground/50 leading-relaxed"
            />
          </section>

          {/* L2: Fragmentation */}
          <section className="border-b border-border p-6">
            <label className="font-mono text-xs text-muted-foreground uppercase tracking-wider mb-3 block">
              02 — Fragmentation{" "}
              <span className="text-muted-foreground/60">
                ({result.fragments.length} fragments)
              </span>
            </label>
            <div className="flex flex-wrap gap-1.5">
              {result.fragments.map((f, i) => (
                <span
                  key={`${f}-${i}`}
                  className="font-mono text-sm px-2 py-0.5 rounded-sm border border-token-string bg-token-string text-token-string"
                >
                  {f}
                </span>
              ))}
              {result.fragments.length === 0 && (
                <span className="font-mono text-xs text-muted-foreground">
                  AWAITING_INPUT
                </span>
              )}
            </div>
          </section>

          {/* Alphabetical Sort & ID Assignment */}
          <section className="border-b border-border p-6">
            <label className="font-mono text-xs text-muted-foreground uppercase tracking-wider mb-1 block">
              03 — Alphabetical Sort & ID Assignment
            </label>
            <p className="font-mono text-xs text-muted-foreground/60 mb-3">
              Unique tokens are sorted alphabetically and each is assigned an integer ID starting from 0.
            </p>
            <div className="flex flex-wrap gap-2">
              <AnimatePresence mode="popLayout">
                {result.vocab.map((entry) => (
                  <motion.div
                    key={entry.token}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ type: "spring", duration: 0.4, bounce: 0 }}
                    className="flex items-center gap-1.5 rounded-md border border-border bg-card px-2.5 py-1.5"
                  >
                    <span className="font-mono text-sm text-token-string">{entry.token}</span>
                    <span className="font-mono text-xs text-muted-foreground">→</span>
                    <span className="font-mono text-xs font-bold text-token-id tabular-nums">{entry.id}</span>
                  </motion.div>
                ))}
              </AnimatePresence>
              {result.vocab.length === 0 && (
                <span className="font-mono text-xs text-muted-foreground">AWAITING_INPUT</span>
              )}
            </div>
          </section>

          {/* Token Stream */}
          <section className="border-b border-border p-6">
            <label className="font-mono text-xs text-muted-foreground uppercase tracking-wider mb-3 block">
              04 — Token Stream
            </label>
            <TokenStream
              fragments={result.processed}
              vocabMap={result.vocabMap}
            />
          </section>

          {/* Final Mapping */}
          <section className="border-b border-border p-6">
            <label className="font-mono text-xs text-muted-foreground uppercase tracking-wider mb-1 block">
              05 — Final Mapping
            </label>
            <p className="font-mono text-xs text-muted-foreground/60 mb-3">
              Each word in the original sequence mapped to its token ID.
            </p>
            <div className="overflow-x-auto">
              <div className="flex gap-0">
                {result.processed.map((token, i) => (
                  <div key={`${token}-${i}`} className="flex flex-col items-center min-w-[3rem]">
                    <span className="font-mono text-sm text-token-string px-1 py-1 border border-border bg-card rounded-t-md w-full text-center truncate">
                      {token}
                    </span>
                    <div className="w-full flex justify-center text-muted-foreground/40 text-xs">↓</div>
                    <span className="font-mono text-sm font-bold text-token-id px-1 py-1 border border-border bg-card rounded-b-md w-full text-center tabular-nums">
                      {result.vocabMap[token] ?? -1}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            {result.processed.length === 0 && (
              <span className="font-mono text-xs text-muted-foreground">AWAITING_INPUT</span>
            )}
          </section>

          {/* Integer Output */}
          <section className="border-b border-border p-6">
            <label className="font-mono text-xs text-muted-foreground uppercase tracking-wider mb-3 block">
              06 — Integer Output (Encode)
            </label>
            <OutputArray ids={result.ids} />
          </section>

          {/* Decode */}
          <section className="p-6">
            <label className="font-mono text-xs text-muted-foreground uppercase tracking-wider mb-1 block">
              07 — Decoded Text (Decode)
            </label>
            <p className="font-mono text-xs text-muted-foreground/60 mb-3">
              Token IDs converted back to text using the vocabulary. Spaces before punctuation are removed.
            </p>
            <div className="font-mono text-base text-foreground bg-card border border-border rounded-md p-4 leading-relaxed">
              {decoded || <span className="text-muted-foreground/50">AWAITING_INPUT</span>}
            </div>
          </section>
        </main>

        {/* Sidebar: Vocab Ledger */}
        <aside className="lg:w-72 xl:w-80 border-l border-border p-6 flex flex-col gap-3">
          <label className="font-mono text-xs text-muted-foreground uppercase tracking-wider">
            Vocab Ledger
          </label>
          <p className="font-mono text-xs text-muted-foreground/60 leading-relaxed">
            Unique tokens sorted alphabetically and assigned integer IDs.
          </p>
          <VocabLedger vocab={result.vocab} />
        </aside>
      </div>
    </div>
  );
};

export default Index;
