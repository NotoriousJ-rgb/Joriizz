import { motion } from "framer-motion";

export default function BackButton({ onBack }: { onBack: () => void }) {
  return (
    <motion.button
      onClick={onBack}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="text-[9px] flex items-center gap-1 cursor-pointer focus:outline-none"
      style={{ color: "rgba(255,215,0,0.5)", fontFamily: "monospace" }}
    >
      ← back
    </motion.button>
  );
}
