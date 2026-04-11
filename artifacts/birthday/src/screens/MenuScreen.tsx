import { motion } from "framer-motion";
import { Screen } from "@/App";

interface Props { onNav: (s: Screen) => void; }

const apps: { label: string; desc: string; screen: Screen; gradient: string; icon: string }[] = [
  { label: "Happy Birthday", desc: "Birthday Message", screen: "happy-birthday", gradient: "linear-gradient(135deg,#ffd700,#ff9500)", icon: "🎂" },
  { label: "100 Reasons",    desc: "Why I Love You",   screen: "reasons",         gradient: "linear-gradient(135deg,#ffe066,#ffb800)", icon: "💛" },
  { label: "Memories",       desc: "Our Moments",      screen: "memories",        gradient: "linear-gradient(135deg,#ffb347,#e8820a)", icon: "📸" },
  { label: "Us",             desc: "Our Photos",       screen: "us",              gradient: "linear-gradient(135deg,#ff9ad5,#c45ea8)", icon: "🫶" },
];

export default function MenuScreen({ onNav }: Props) {
  return (
    <div className="w-full h-full flex flex-col overflow-hidden"
      style={{ background: "linear-gradient(180deg,#0a0a14 0%,#0f0f20 100%)" }}>

      {/* Status bar */}
      <div className="flex items-center justify-between px-2 flex-shrink-0" style={{ paddingTop: "5px", paddingBottom: "3px" }}>
        <span style={{ color: "rgba(255,215,0,0.5)", fontFamily: "monospace", fontSize: "7px" }}>Jheiriza OS</span>
        <motion.span style={{ color: "rgba(255,215,0,0.4)", fontSize: "8px" }} animate={{ opacity: [0.4, 0.9, 0.4] }} transition={{ duration: 2, repeat: Infinity }}>♡</motion.span>
      </div>

      {/* App grid — 2 rows × 2 cols, fills all remaining height */}
      <div className="flex-1 grid grid-cols-2 min-h-0" style={{ gap: "6px", padding: "0 8px 6px" }}>
        {apps.map((app, i) => (
          <motion.button
            key={app.screen}
            initial={{ opacity: 0, scale: 0.75 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.07, type: "spring", stiffness: 300, damping: 22 }}
            onClick={() => onNav(app.screen)}
            className="flex flex-col items-center justify-center cursor-pointer focus:outline-none rounded-xl min-h-0"
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.93 }}
          >
            {/* Icon tile — fills cell height proportionally */}
            <div
              className="relative w-full rounded-xl flex items-center justify-center flex-1 min-h-0"
              style={{
                background: app.gradient,
                boxShadow: "0 2px 8px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.25)",
                maxHeight: "56px",
              }}
            >
              <div className="absolute top-0 left-0 right-0 rounded-t-xl"
                style={{ height: "45%", background: "linear-gradient(180deg,rgba(255,255,255,0.2) 0%,transparent 100%)", borderRadius: "10px 10px 50% 50%" }} />
              <span className="relative z-10 select-none" style={{ fontSize: "22px", lineHeight: 1 }}>{app.icon}</span>
            </div>

            {/* Label */}
            <div className="text-center w-full mt-0.5 flex-shrink-0">
              <div style={{ color: "#ffe066", fontFamily: "monospace", fontSize: "8px", fontWeight: 600, lineHeight: 1.2, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                {app.label}
              </div>
              <div style={{ color: "rgba(255,215,0,0.4)", fontFamily: "monospace", fontSize: "7px", lineHeight: 1.2, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                {app.desc}
              </div>
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
