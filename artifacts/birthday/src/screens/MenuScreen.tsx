import { motion } from "framer-motion";
import { Screen } from "@/App";

interface Props { onNav: (s: Screen) => void; }

const items: { label: string; icon: string; screen: Screen; color: string }[] = [
  { label: "100 Reasons I Love You", icon: "💛", screen: "reasons", color: "#ffd700" },
  { label: "Memorable Moments", icon: "📸", screen: "memories", color: "#ffb347" },
  { label: "Us", icon: "🫶", screen: "us", color: "#ff9ad5" },
];

export default function MenuScreen({ onNav }: Props) {
  return (
    <div
      className="w-full h-full flex flex-col items-center justify-center p-3 gap-2"
      style={{ background: "linear-gradient(180deg, #0a0a14 0%, #0f0f20 100%)" }}
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="text-center mb-1"
      >
        <div className="text-lg font-bold" style={{ color: "#ffd700", textShadow: "0 0 12px rgba(255,215,0,0.6)", fontFamily: "monospace", letterSpacing: "0.05em" }}>
          Happy Birthday
        </div>
        <div className="text-xs" style={{ color: "#ffb347", fontFamily: "monospace" }}>
          Babi 💛
        </div>
      </motion.div>

      {/* Menu items */}
      <div className="flex flex-col gap-1.5 w-full max-w-[220px]">
        {items.map((item, i) => (
          <motion.button
            key={item.screen}
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 + i * 0.12 }}
            onClick={() => onNav(item.screen)}
            className="w-full text-left px-3 py-2 rounded-lg text-xs font-medium flex items-center gap-2 cursor-pointer focus:outline-none transition-all"
            style={{
              background: "rgba(255,215,0,0.06)",
              border: `1px solid ${item.color}44`,
              color: item.color,
              fontFamily: "monospace",
            }}
            whileHover={{
              background: `${item.color}18`,
              border: `1px solid ${item.color}`,
              x: 4,
              boxShadow: `0 0 8px ${item.color}44`,
            }}
            whileTap={{ scale: 0.97 }}
          >
            <span className="text-sm">{item.icon}</span>
            {item.label}
          </motion.button>
        ))}
      </div>

      {/* Small stitch paw watermark */}
      <motion.div
        animate={{ opacity: [0.08, 0.15, 0.08] }}
        transition={{ duration: 3, repeat: Infinity }}
        className="absolute bottom-2 right-2"
        style={{ color: "#ffd700", fontSize: "20px" }}
      >
        🐾
      </motion.div>
    </div>
  );
}
