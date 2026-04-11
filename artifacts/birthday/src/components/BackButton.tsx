import { motion } from "framer-motion";

export default function BackButton({ onBack }: { onBack: () => void }) {
  return (
    <motion.button
      onClick={onBack}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="flex items-center gap-1 cursor-pointer focus:outline-none"
      style={{ color: "rgba(255,215,0,0.6)", fontFamily: "monospace", fontSize: "11px" }}
    >
      ← back
    </motion.button>
  );
}
