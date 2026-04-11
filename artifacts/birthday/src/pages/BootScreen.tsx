import { useState, useEffect } from "react";
import { motion } from "framer-motion";

interface BootScreenProps {
  onComplete: () => void;
}

const bootLines = [
  { text: "BIOS Version 1.0.0 - LOVE OS", delay: 0 },
  { text: "Checking memory... 999999K OK", delay: 400 },
  { text: "Detecting heart module... FOUND", delay: 800 },
  { text: "Loading feelings.sys... OK", delay: 1200 },
  { text: "Initializing love protocols... OK", delay: 1600 },
  { text: "Loading memories.dat... OK", delay: 2000 },
  { text: "Compiling 100 reasons... COMPLETE", delay: 2400 },
  { text: "Mounting happiness drive... OK", delay: 2800 },
  { text: "Starting LoveOS v2.0...", delay: 3200 },
  { text: "", delay: 3600 },
  { text: "System ready. Welcome, Babi.", delay: 4000 },
];

export default function BootScreen({ onComplete }: BootScreenProps) {
  const [visibleLines, setVisibleLines] = useState<number>(0);

  useEffect(() => {
    const timers = bootLines.map((line, i) =>
      setTimeout(() => setVisibleLines(i + 1), line.delay)
    );

    const finalTimer = setTimeout(onComplete, 5000);

    return () => {
      timers.forEach(clearTimeout);
      clearTimeout(finalTimer);
    };
  }, [onComplete]);

  return (
    <div className="min-h-screen bg-black p-6 crt-effect overflow-hidden">
      <div className="max-w-2xl mx-auto">
        {bootLines.slice(0, visibleLines).map((line, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.1 }}
            className="font-mono text-sm md:text-base text-[hsl(160,100%,50%)] mb-1"
          >
            {line.text && (
              <>
                <span className="text-[hsl(160,100%,30%)]">[</span>
                <span className="text-[hsl(120,100%,50%)]">OK</span>
                <span className="text-[hsl(160,100%,30%)]">]</span>
                {" "}
              </>
            )}
            {line.text}
          </motion.div>
        ))}

        {visibleLines > 0 && visibleLines < bootLines.length && (
          <span className="inline-block w-2 h-4 bg-[hsl(160,100%,50%)] cursor-blink mt-2" />
        )}

        {visibleLines >= bootLines.length && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-4"
          >
            <div className="w-full bg-[hsl(160,20%,10%)] rounded h-2 overflow-hidden">
              <motion.div
                className="h-full bg-[hsl(160,100%,50%)]"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              />
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
