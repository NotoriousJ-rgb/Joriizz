import { useState, useEffect } from "react";
import { motion } from "framer-motion";

interface Props { onComplete: () => void; }

const lines = [
  "OHANA OS v2.6.2 booting...",
  "Loading heart.exe...",
  "Mounting memories.dat... OK",
  "Detecting love module... FOUND",
  "Initializing Stitch protocol...",
  "Compiling 100 reasons... DONE",
  "Ohana means family.",
  "Family means nobody gets left behind.",
  "",
  "✨ Happy Birthday! ✨",
];

export default function BootScreen({ onComplete }: Props) {
  const [visible, setVisible] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    lines.forEach((_, i) => {
      timers.push(setTimeout(() => setVisible(i + 1), i * 420));
    });
    timers.push(setTimeout(() => { setDone(true); setTimeout(onComplete, 900); }, lines.length * 420 + 400));
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <div className="w-full h-full overflow-hidden p-3" style={{ background: "#0a0f0a", fontFamily: "monospace" }}>
      <div className="flex flex-col gap-[2px]">
        {lines.slice(0, visible).map((line, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.15 }}
            className="text-[10px] leading-tight"
            style={{
              color: line.includes("✨") ? "#ffd700"
                : line.includes("Ohana") || line.includes("Family") ? "#aaffaa"
                : "#88cc88",
            }}
          >
            {line && !line.includes("✨") && !line.includes("Ohana") && !line.includes("Family") && (
              <span style={{ color: "#ffd700", marginRight: "4px" }}>$</span>
            )}
            {line}
          </motion.div>
        ))}
        {visible > 0 && visible < lines.length && (
          <span className="inline-block w-1.5 h-3 bg-[#88cc88] cursor-blink" />
        )}
      </div>

      {done && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-2"
        >
          <div className="w-full h-1.5 rounded" style={{ background: "#1a2a1a" }}>
            <motion.div
              className="h-full rounded"
              style={{ background: "linear-gradient(90deg, #ffd700, #ffb800)" }}
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 0.8 }}
            />
          </div>
        </motion.div>
      )}
    </div>
  );
}
