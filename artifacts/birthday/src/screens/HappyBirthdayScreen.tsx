import { motion } from "framer-motion";
import BackButton from "@/components/BackButton";

const paragraphs = [
  "Happy happy birthday to my amazing wife, Joriz!",
  "Happy 19th birthday! This is a reminder of how special you are to me. Thank you so, so much for loving me unconditionally and for always being my number one supporter in everything and anything. Thank you for your patience, your understanding, and the way you always stay by my side even when things get hard.",
  "Even though we're far from each other, you never made me feel alone. In these 9 months, and even in the 5 years we've known each other, you've always been someone I can rely on, someone I can love fully and honestly.",
  "I'm so grateful to have you in my life. You're not just my girlfriend, you're my partner, my comfort, my home.",
  "I can't wait for the day we finally celebrate your birthday together. Until then, I'll keep loving you from here.",
  "I love you so much, always and forever. Enjoy your day, my love 💕💕💕",
];

export default function HappyBirthdayScreen({ onBack }: { onBack: () => void }) {
  return (
    <div className="w-full h-full flex flex-col" style={{ background: "linear-gradient(180deg, #0a0a14 0%, #0d0818 100%)" }}>
      {/* Header */}
      <div
        className="flex items-center gap-2 px-3 py-2 flex-shrink-0 border-b"
        style={{ borderColor: "rgba(255,215,0,0.15)" }}
      >
        <BackButton onBack={onBack} />
        <span className="text-[10px] font-bold tracking-widest" style={{ color: "#ffd700", fontFamily: "monospace" }}>
          HAPPY BIRTHDAY 🎂
        </span>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-3 py-3 flex flex-col gap-2.5">
        {/* Decorative top */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="text-center"
        >
          <motion.div
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="text-2xl"
          >
            🎂
          </motion.div>
          <div className="flex justify-center gap-1 mt-1">
            {["✨","💛","🎉","💕","🎈"].map((e, i) => (
              <motion.span
                key={i}
                className="text-sm"
                animate={{ y: [0, -3, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
              >
                {e}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* Paragraphs */}
        {paragraphs.map((p, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 + i * 0.12 }}
            className={`rounded-xl px-3 py-2.5 ${i === 0 ? "text-center" : ""}`}
            style={{
              background: i === 0
                ? "rgba(255,215,0,0.08)"
                : i === paragraphs.length - 1
                ? "rgba(255,154,213,0.06)"
                : "rgba(255,215,0,0.03)",
              border: `1px solid ${i === 0 ? "rgba(255,215,0,0.2)" : i === paragraphs.length - 1 ? "rgba(255,154,213,0.15)" : "rgba(255,215,0,0.08)"}`,
            }}
          >
            <p
              className={`text-[9px] leading-relaxed ${i === 0 ? "font-bold text-[11px]" : ""}`}
              style={{
                color: i === 0 ? "#ffd700"
                  : i === paragraphs.length - 1 ? "#ff9ad5"
                  : "#ffe066",
                fontFamily: "monospace",
              }}
            >
              {p}
            </p>
          </motion.div>
        ))}

        {/* Bottom */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-center pb-1"
        >
          <motion.div
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="text-xl"
          >
            💛
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
