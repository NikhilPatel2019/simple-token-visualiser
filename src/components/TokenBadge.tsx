import { motion } from "framer-motion";

interface TokenBadgeProps {
  token: string;
  id: number;
  index: number;
  isNew?: boolean;
}

const spring = { type: "spring" as const, duration: 0.4, bounce: 0 };

export function TokenBadge({ token, id, index, isNew }: TokenBadgeProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ ...spring, delay: index * 0.04 }}
      className={`flex flex-col items-center gap-1 rounded-md border bg-card p-2 ${
        isNew ? "animate-flash-border" : "border-border"
      }`}
    >
      <span className="font-mono text-sm text-token-string leading-none">
        {token}
      </span>
      <div className="h-px w-full bg-border" />
      <span className="font-mono text-xs font-bold text-token-id leading-none tabular-nums">
        {id}
      </span>
    </motion.div>
  );
}
