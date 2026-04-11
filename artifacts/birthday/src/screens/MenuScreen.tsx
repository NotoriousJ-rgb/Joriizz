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
      <div className="flex items-center justify-between px-3 pt-1.5 pb-0.5 flex-shrink-0">
        <span className="text-[8px]" style={{ color: "rgba(255,215,0,0.5)", fontFamily: "monospace" }}>
          Jheiriza OS
        </span>
        <div className="flex items-center gap-1">
          <motion.span
            className="text-[7px]"
            style={{ color: "rgba(255,215,0,0.4)" }}
            animate={{ opacity: [0.4, 0.9, 0.4] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            ♡
          </motion.span>
          <span className="text-[7px]" style={{ color: "rgba(255,215,0,0.4)", fontFamily: "monospace" }}>
            100%
          </span>
        </div>
      </div>

      {/* App grid — fills remaining space */}
      <div className="flex-1 flex items-center justify-center px-3">
        <div
          className="grid grid-cols-2 w-full"
          style={{ gap: "clamp(6px, 2.5vw, 14px)", maxWidth: "260px" }}
        >
          {apps.map((app, i) => (
            <motion.button
              key={app.screen}
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                delay: i * 0.07,
                type: "spring",
                stiffness: 280,
                damping: 22,
              }}
              onClick={() => onNav(app.screen)}
              className="flex flex-col items-center cursor-pointer focus:outline-none"
              style={{ gap: "clamp(3px, 1vw, 6px)" }}
              whileHover={{ scale: 1.07 }}
              whileTap={{ scale: 0.92 }}
            >
              {/* Icon tile */}
              <div
                className="relative w-full rounded-2xl flex items-center justify-center"
                style={{
                  aspectRatio: "1/1",
                  background: app.gradient,
                  boxShadow: "0 3px 10px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.25)",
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
                  className="relative z-10 select-none"
                  style={{ fontSize: "clamp(20px, 6vw, 30px)", lineHeight: 1 }}
                >
                  {app.icon}
                </span>
              </div>

              {/* Label */}
              <div className="text-center w-full">
                <div
                  className="font-semibold leading-tight truncate"
                  style={{
                    color: "#ffe066",
                    fontFamily: "monospace",
                    fontSize: "clamp(8px, 2.2vw, 10px)",
                  }}
                >
                  {app.label}
                </div>
                <div
                  className="leading-tight truncate"
                  style={{
                    color: "rgba(255,215,0,0.45)",
                    fontFamily: "monospace",
                    fontSize: "clamp(7px, 1.8vw, 9px)",
                  }}
                >
                  {app.description}
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Home indicator */}
      <div className="flex justify-center pb-1.5 flex-shrink-0">
        <div className="w-10 h-0.5 rounded-full" style={{ background: "rgba(255,215,0,0.2)" }} />
      </div>
    </div>
  );
}
