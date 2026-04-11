import { motion } from "framer-motion";
import BackButton from "@/components/BackButton";

export default function UsScreen({ onBack }: { onBack: () => void }) {
  return (
    <div className="w-full h-full flex flex-col" style={{ background: "#0a0a14" }}>
      <div className="flex items-center gap-2 px-3 py-2 border-b" style={{ borderColor: "rgba(255,154,213,0.2)" }}>
        <BackButton onBack={onBack} />
        <span className="text-[10px] font-bold tracking-widest" style={{ color: "#ff9ad5", fontFamily: "monospace" }}>
          US 🫶
        </span>
      </div>

      <div className="flex-1 overflow-y-auto flex flex-col items-center justify-center p-4 text-center gap-3">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", delay: 0.1 }}
          className="text-3xl"
        >
          🫶
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-col gap-2"
        >
          <p className="text-[10px] leading-relaxed" style={{ color: "#ff9ad5", fontFamily: "monospace" }}>
            It has always been you and me.
          </p>
          <p className="text-[9px] leading-relaxed" style={{ color: "#cc77aa", fontFamily: "monospace" }}>
            No matter what happens,{"\n"}
            through every storm and every quiet moment —
          </p>
          <p className="text-[10px] font-bold leading-relaxed" style={{ color: "#ff9ad5", fontFamily: "monospace" }}>
            I will always choose you.
          </p>
          <p className="text-[9px] leading-relaxed" style={{ color: "#cc77aa", fontFamily: "monospace" }}>
            You are my person.{"\n"}
            My love. My everything.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-2 px-3 py-2 rounded-lg"
          style={{ background: "rgba(255,154,213,0.06)", border: "1px solid rgba(255,154,213,0.15)" }}
        >
          <p className="text-[9px] italic" style={{ color: "#ff9ad5", fontFamily: "monospace" }}>
            "Ohana means family.{"\n"}Family means nobody gets left behind."
          </p>
          <p className="text-[8px] mt-1" style={{ color: "rgba(255,154,213,0.5)", fontFamily: "monospace" }}>
            — Lilo & Stitch, 2002
          </p>
        </motion.div>

        <motion.div
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-2xl mt-1"
        >
          💛
        </motion.div>
      </div>
    </div>
  );
}
