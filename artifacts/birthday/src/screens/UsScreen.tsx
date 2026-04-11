import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import BackButton from "@/components/BackButton";

const photos = [
  { src: "/photos/IMG_1216.jpg", caption: "Mirror selfie 🪞 my fave" },
  { src: "/photos/IMG_1156.jpg", caption: "Us being us 💛" },
  { src: "/photos/IMG_1158.jpg", caption: "Close like this forever 🫶" },
  { src: "/photos/IMG_1144.jpg", caption: "That smile though 😍" },
  { src: "/photos/IMG_1173.jpg", caption: "Even covered up she's stunning 🖤" },
];

export default function UsScreen({ onBack }: { onBack: () => void }) {
  const [active, setActive] = useState<number | null>(null);

  return (
    <div className="w-full h-full flex flex-col" style={{ background: "linear-gradient(160deg, #0a0a14 0%, #120818 100%)" }}>
      {/* Header */}
      <div className="flex items-center gap-2 px-3 py-2 border-b flex-shrink-0" style={{ borderColor: "rgba(255,154,213,0.2)" }}>
        <BackButton onBack={onBack} />
        <span className="text-[10px] font-bold tracking-widest" style={{ color: "#ff9ad5", fontFamily: "monospace" }}>
          US 🫶
        </span>
      </div>

      {/* Message */}
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="px-3 pt-2 pb-1 flex-shrink-0 text-center"
      >
        <p className="text-[9px] leading-relaxed" style={{ color: "rgba(255,154,213,0.7)", fontFamily: "monospace" }}>
          "Ohana means family. Nobody gets left behind." 🌺
        </p>
      </motion.div>

      {/* Photo grid */}
      <div className="flex-1 overflow-y-auto px-2 pb-2">
        <div className="grid grid-cols-2 gap-1.5">
          {/* Big featured photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.15 }}
            className="col-span-2 relative rounded-xl overflow-hidden cursor-pointer group"
            style={{ aspectRatio: "16/9", border: "2px solid rgba(255,154,213,0.3)" }}
            onClick={() => setActive(0)}
            whileHover={{ scale: 1.01, borderColor: "rgba(255,154,213,0.8)" }}
          >
            <img
              src={photos[0].src}
              alt={photos[0].caption}
              className="w-full h-full object-cover"
            />
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-2"
              style={{ background: "linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 50%)" }}
            >
              <span className="text-[9px]" style={{ color: "#ff9ad5", fontFamily: "monospace" }}>{photos[0].caption}</span>
            </div>
          </motion.div>

          {/* Smaller photos */}
          {photos.slice(1).map((photo, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 + i * 0.08 }}
              className="relative rounded-xl overflow-hidden cursor-pointer group"
              style={{ aspectRatio: "1/1", border: "2px solid rgba(255,154,213,0.2)" }}
              onClick={() => setActive(i + 1)}
              whileHover={{ scale: 1.03, borderColor: "rgba(255,154,213,0.8)" }}
            >
              <img
                src={photo.src}
                alt={photo.caption}
                className="w-full h-full object-cover"
              />
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-1"
                style={{ background: "linear-gradient(to top, rgba(0,0,0,0.65) 0%, transparent 60%)" }}
              >
                <span className="text-[8px] leading-tight" style={{ color: "#ff9ad5", fontFamily: "monospace" }}>{photo.caption}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom love note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-2 rounded-xl p-2 text-center"
          style={{ background: "rgba(255,154,213,0.05)", border: "1px solid rgba(255,154,213,0.12)" }}
        >
          <p className="text-[9px] leading-relaxed" style={{ color: "rgba(255,154,213,0.8)", fontFamily: "monospace" }}>
            I will always choose you. 💛
          </p>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {active !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 flex flex-col items-center justify-center z-50"
            style={{ background: "rgba(0,0,0,0.92)" }}
            onClick={() => setActive(null)}
          >
            <motion.div
              initial={{ scale: 0.85 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.85 }}
              className="relative w-full h-full flex flex-col items-center justify-center p-3"
              onClick={e => e.stopPropagation()}
            >
              <img
                src={photos[active].src}
                alt={photos[active].caption}
                className="max-w-full max-h-[78%] rounded-xl object-contain"
                style={{ boxShadow: "0 0 30px rgba(255,154,213,0.25)" }}
              />
              <p className="mt-2 text-[9px] text-center" style={{ color: "#ff9ad5", fontFamily: "monospace" }}>
                {photos[active].caption}
              </p>
              {/* Nav arrows */}
              <div className="flex gap-4 mt-2">
                <motion.button
                  onClick={() => setActive(a => a !== null ? (a - 1 + photos.length) % photos.length : 0)}
                  className="text-[10px] px-3 py-1 rounded-full cursor-pointer focus:outline-none"
                  style={{ border: "1px solid rgba(255,154,213,0.4)", color: "#ff9ad5", background: "transparent", fontFamily: "monospace" }}
                  whileHover={{ background: "rgba(255,154,213,0.1)" }}
                >
                  ← prev
                </motion.button>
                <motion.button
                  onClick={() => setActive(null)}
                  className="text-[10px] px-3 py-1 rounded-full cursor-pointer focus:outline-none"
                  style={{ border: "1px solid rgba(255,154,213,0.4)", color: "#ff9ad5", background: "transparent", fontFamily: "monospace" }}
                  whileHover={{ background: "rgba(255,154,213,0.1)" }}
                >
                  close
                </motion.button>
                <motion.button
                  onClick={() => setActive(a => a !== null ? (a + 1) % photos.length : 0)}
                  className="text-[10px] px-3 py-1 rounded-full cursor-pointer focus:outline-none"
                  style={{ border: "1px solid rgba(255,154,213,0.4)", color: "#ff9ad5", background: "transparent", fontFamily: "monospace" }}
                  whileHover={{ background: "rgba(255,154,213,0.1)" }}
                >
                  next →
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
