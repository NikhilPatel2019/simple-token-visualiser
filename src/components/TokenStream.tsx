import { motion, AnimatePresence } from "framer-motion";
import { TokenBadge } from "./TokenBadge";

interface TokenStreamProps {
  fragments: string[];
  vocabMap: Record<string, number>;
}

export function TokenStream({ fragments, vocabMap }: TokenStreamProps) {
  return (
    <div className="flex flex-wrap gap-2">
      <AnimatePresence mode="popLayout">
        {fragments.map((token, i) => (
          <TokenBadge
            key={`${token}-${i}`}
            token={token}
            id={vocabMap[token] ?? -1}
            index={i}
          />
        ))}
      </AnimatePresence>

      {fragments.length === 0 && (
        <span className="font-mono text-xs text-muted-foreground">
          NO_TOKENS
        </span>
      )}
    </div>
  );
}
