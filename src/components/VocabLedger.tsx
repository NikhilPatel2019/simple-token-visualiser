import { motion, AnimatePresence } from "framer-motion";
import type { TokenEntry } from "../lib/tokenizer";

interface VocabLedgerProps {
  vocab: TokenEntry[];
}

const spring = { type: "spring" as const, duration: 0.4, bounce: 0 };

export function VocabLedger({ vocab }: VocabLedgerProps) {
  return (
    <div className="flex flex-col gap-0 overflow-auto max-h-64 rounded-md border border-border">
      {/* Header */}
      <div className="flex items-center border-b border-border px-3 py-1.5 bg-secondary sticky top-0 z-10">
        <span className="flex-1 font-mono text-xs text-muted-foreground tracking-tighter uppercase">
          String
        </span>
        <span className="w-16 text-right font-mono text-xs text-muted-foreground tracking-tighter uppercase">
          ID
        </span>
      </div>

      <AnimatePresence mode="popLayout">
        {vocab.map((entry) => (
          <motion.div
            key={entry.token}
            layout
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 12 }}
            transition={spring}
            className="flex items-center border-b border-border px-3 py-1.5 last:border-b-0 hover:bg-secondary/50 transition-colors"
          >
            <span className="flex-1 font-mono text-sm text-token-string truncate">
              {entry.token}
            </span>
            <span className="w-16 text-right font-mono text-sm font-bold text-token-id tabular-nums">
              {entry.id}
            </span>
          </motion.div>
        ))}
      </AnimatePresence>

      {vocab.length === 0 && (
        <div className="px-3 py-4 text-center text-xs text-muted-foreground font-mono">
          AWAITING_INPUT
        </div>
      )}
    </div>
  );
}
