import { motion, AnimatePresence } from "framer-motion";

interface OutputArrayProps {
  ids: number[];
}

const spring = { type: "spring" as const, duration: 0.4, bounce: 0 };

export function OutputArray({ ids }: OutputArrayProps) {
  return (
    <div className="flex items-center gap-0 font-mono text-sm">
      <span className="text-muted-foreground">[</span>
      <div className="flex flex-wrap gap-0">
        <AnimatePresence mode="popLayout">
          {ids.map((id, i) => (
            <motion.span
              key={`${id}-${i}`}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ ...spring, delay: i * 0.03 }}
              className="text-token-id font-bold tabular-nums"
            >
              {id}
              {i < ids.length - 1 && (
                <span className="text-muted-foreground">, </span>
              )}
            </motion.span>
          ))}
        </AnimatePresence>
      </div>
      <span className="text-muted-foreground">]</span>
      {ids.length === 0 && (
        <span className="text-muted-foreground ml-0.5">]</span>
      )}
    </div>
  );
}
