import { motion } from "framer-motion";
import { Screen } from "@/App";

interface Props { onNav: (s: Screen) => void; }

const apps: {
  label: string;
  description: string;
  screen: Screen;
  gradient: string;
  icon: string;
}[] = [
  {
    label: "Happy Birthday",
    description: "Birthday Message",
    screen: "happy-birthday",
    gradient: "linear-gradient(135deg, #ffd700 0%, #ff9500 100%)",
    icon: "🎂",
  },
  {
    label: "100 Reasons",
    description: "Why I Love You",
    screen: "reasons",
    gradient: "linear-gradient(135deg, #ffe066 0%, #ffb800 100%)",
    icon: "💛",
  },
  {
    label: "Memories",
    description: "Our Moments",
    screen: "memories",
    gradient: "linear-gradient(135deg, #ffb347 0%, #e8820a 100%)",
    icon: "📸",
  },
  {
    label: "Us",
    description: "Our Photos",
    screen: "us",
    gradient: "linear-gradient(135deg, #ff9ad5 0%, #c45ea8 100%)",
    icon: "🫶",
  },
];

export default function MenuScreen({ onNav }: Props) {
  return (
    <div
      className="w-full h-full flex flex-col"
      style={{ background: "linear-gradient(180deg, #0a0a14 0%, #0f0f20 100%)" }}
    >
      {/* Status bar */}
      <div className="flex items-center justify-between px-4 pt-2 pb-1 flex-shrink-0">
        <span className="text-[9px]" style={{ color: "rgba(255,215,0,0.5)", fontFamily: "monospace" }}>
          Jheiriza OS
        </span>
        <div className="flex items-center gap-1">
          <motion.span
            className="text-[8px]"
            style={{ color: "rgba(255,215,0,0.4)" }}
            animate={{ opacity: [0.4, 0.9, 0.4] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            ♡
          </motion.span>
          <span className="text-[8px]" style={{ color: "rgba(255,215,0,0.4)", fontFamily: "monospace" }}>
            100%
          </span>
        </div>
      </div>

      {/* App grid */}
      <div className="flex-1 flex items-center justify-center px-4 pb-3">
        <div className="grid grid-cols-2 gap-4 w-full max-w-[240px]">
          {apps.map((app, i) => (
            <motion.button
              key={app.screen}
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                delay: i * 0.08,
                type: "spring",
                stiffness: 260,
                damping: 20,
              }}
              onClick={() => onNav(app.screen)}
              className="flex flex-col items-center gap-1.5 cursor-pointer focus:outline-none group"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.93 }}
            >
              {/* App icon */}
              <div
                className="relative w-full rounded-2xl flex items-center justify-center"
                style={{
                  aspectRatio: "1/1",
                  background: app.gradient,
                  boxShadow: "0 4px 14px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.25)",
                }}
              >
                {/* Glare */}
                <div
                  className="absolute top-0 left-0 right-0 rounded-t-2xl"
                  style={{
                    height: "45%",
                    background: "linear-gradient(180deg, rgba(255,255,255,0.22) 0%, transparent 100%)",
                    borderRadius: "16px 16px 40% 40%",
                  }}
                />
                <span
                  className="relative z-10"
                  style={{ fontSize: "clamp(22px, 8vw, 34px)", lineHeight: 1 }}
                >
                  {app.icon}
                </span>

                {/* Tap ripple */}
                <motion.div
                  className="absolute inset-0 rounded-2xl"
                  style={{ background: "rgba(255,255,255,0)", border: "2px solid transparent" }}
                  whileHover={{ border: "2px solid rgba(255,255,255,0.3)" }}
                />
              </div>

              {/* App name */}
              <div className="text-center">
                <div
                  className="text-[10px] font-semibold leading-tight"
                  style={{ color: "#ffe066", fontFamily: "monospace" }}
                >
                  {app.label}
                </div>
                <div
                  className="text-[8px] leading-tight"
                  style={{ color: "rgba(255,215,0,0.45)", fontFamily: "monospace" }}
                >
                  {app.description}
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Home indicator */}
      <div className="flex justify-center pb-2 flex-shrink-0">
        <div
          className="w-12 h-1 rounded-full"
          style={{ background: "rgba(255,215,0,0.2)" }}
        />
      </div>
    </div>
  );
}
