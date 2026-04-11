import { useState } from "react";
import { motion } from "framer-motion";

interface Props { onBoot: () => void; }

export default function PowerScreen({ onBoot }: Props) {
  const [pressed, setPressed] = useState(false);

  const handle = () => {
    if (pressed) return;
    setPressed(true);
    setTimeout(onBoot, 600);
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-[#0a0a0a] gap-4">
      {/* Power button */}
      <motion.button
        onClick={handle}
        className="relative w-16 h-16 rounded-full flex items-center justify-center cursor-pointer focus:outline-none"
        style={{
          background: pressed ? "#ffd700" : "transparent",
          border: "2px solid #ffd700",
          boxShadow: pressed ? "0 0 20px #ffd700, 0 0 40px rgba(255,215,0,0.4)" : "0 0 8px rgba(255,215,0,0.3)",
          transition: "all 0.3s",
        }}
        whileHover={{ scale: 1.1, boxShadow: "0 0 16px #ffd700, 0 0 32px rgba(255,215,0,0.4)" }}
        whileTap={{ scale: 0.95 }}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke={pressed ? "#0a0a0a" : "#ffd700"} strokeWidth="2.5" strokeLinecap="round" className="w-8 h-8">
          <path d="M18.36 6.64a9 9 0 1 1-12.73 0" />
          <line x1="12" y1="2" x2="12" y2="12" />
        </svg>
      </motion.button>

      <motion.p
        className="text-xs tracking-widest uppercase"
        style={{ color: "#ffd700", opacity: 0.6, fontFamily: "monospace" }}
        animate={{ opacity: [0.4, 0.8, 0.4] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        {pressed ? "Starting..." : "Power On"}
      </motion.p>

      {/* Small stitch paw prints */}
      <div className="absolute bottom-3 right-3 opacity-20">
        <svg viewBox="0 0 30 30" className="w-6 h-6" fill="#ffd700">
          <circle cx="10" cy="12" r="3" />
          <circle cx="20" cy="12" r="3" />
          <circle cx="6" cy="6" r="2" />
          <circle cx="15" cy="5" r="2" />
          <circle cx="24" cy="6" r="2" />
          <ellipse cx="15" cy="20" rx="7" ry="5" />
        </svg>
      </div>
    </div>
  );
}
