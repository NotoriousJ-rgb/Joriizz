import { motion } from "framer-motion";
import BackButton from "@/components/BackButton";

const memories = [
  { emoji: "💬", title: "The first time we talked", text: "Something about that first conversation — I knew you were different." },
  { emoji: "🌙", title: "Our late night talks", text: "Time disappears when I'm talking to you. Those nights are gold." },
  { emoji: "😂", title: "The laughs we share", text: "Nobody makes me laugh the way you do. Every moment is brighter." },
  { emoji: "🤝", title: "When you showed up for me", text: "You didn't have to, but you did. I'll never forget that." },
  { emoji: "🎶", title: "Our songs", text: "Certain songs now only belong to us. They always will." },
  { emoji: "🌟", title: "Watching you grow", text: "Getting to witness you becoming even more amazing — I'm so proud." },
  { emoji: "🫶", title: "Every quiet moment", text: "The simple moments with you feel like the most special ones." },
  { emoji: "🌺", title: "Ohana", text: "You became family before I even realized it was happening." },
];

export default function MemoriesScreen({ onBack }: { onBack: () => void }) {
  return (
    <div className="w-full h-full flex flex-col" style={{ background: "#0a0a14" }}>
      <div className="flex items-center gap-2 px-3 py-2 border-b" style={{ borderColor: "rgba(255,179,71,0.2)" }}>
        <BackButton onBack={onBack} />
        <span className="text-[10px] font-bold tracking-widest" style={{ color: "#ffb347", fontFamily: "monospace" }}>
          MEMORIES 📸
        </span>
      </div>
      <div className="flex-1 overflow-y-auto px-3 py-2 flex flex-col gap-2">
        {memories.map((m, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="rounded-lg p-2.5"
            style={{
              background: "rgba(255,179,71,0.05)",
              border: "1px solid rgba(255,179,71,0.15)",
            }}
          >
            <div className="flex items-center gap-2 mb-1">
              <span className="text-base">{m.emoji}</span>
              <span className="text-[10px] font-bold" style={{ color: "#ffb347", fontFamily: "monospace" }}>{m.title}</span>
            </div>
            <p className="text-[9px] leading-relaxed" style={{ color: "#cc8844", fontFamily: "monospace" }}>{m.text}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
