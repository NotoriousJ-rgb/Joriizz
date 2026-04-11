import { AnimatePresence, motion } from "framer-motion";
import { Screen } from "@/App";
import PowerScreen from "@/screens/PowerScreen";
import BootScreen from "@/screens/BootScreen";
import MenuScreen from "@/screens/MenuScreen";
import ReasonsScreen from "@/screens/ReasonsScreen";
import MemoriesScreen from "@/screens/MemoriesScreen";
import UsScreen from "@/screens/UsScreen";
import HappyBirthdayScreen from "@/screens/HappyBirthdayScreen";
import StitchDecoration from "@/components/StitchDecoration";

const SONGS = [
  { id: "myh5xtfUG-I", label: "double take", artist: "dhruv" },
  { id: "aMX2JOzKoDY", label: "seasons", artist: "wave to earth" },
  { id: "NA40RemsKMo", label: "IKAW LANG", artist: "NOBITA" },
];

interface Props {
  screen: Screen;
  musicStarted: boolean;
  songIndex: number;
  songFading: boolean;
  onBoot: () => void;
  onBootComplete: () => void;
  onNav: (s: Screen) => void;
  onPrevSong: () => void;
  onNextSong: () => void;
}

export default function RetroComputer({
  screen, musicStarted, songIndex, songFading,
  onBoot, onBootComplete, onNav, onPrevSong, onNextSong,
}: Props) {
  const song = SONGS[songIndex];

  return (
    <div className="relative flex flex-col items-center select-none">

      {/* Stitch sitting on top */}
      <motion.div
        className="absolute -top-12 right-2 z-20"
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <StitchDecoration className="w-16 h-16 drop-shadow-lg" />
      </motion.div>

      {/* Monitor body */}
      <div
        className="relative rounded-2xl overflow-hidden"
        style={{
          width: "min(260px, 72vw)",
          background: "linear-gradient(180deg, #ffd700 0%, #ffb800 60%, #e8a000 100%)",
          boxShadow: "0 6px 20px rgba(180,120,0,0.4), inset 0 2px 0 rgba(255,255,255,0.5), inset 0 -3px 6px rgba(0,0,0,0.1)",
          padding: "10px 10px 6px",
          border: "2px solid #cc9000",
        }}
      >
        <div className="absolute top-2 left-1/2 -translate-x-1/2 w-10 h-0.5 rounded-full bg-yellow-300 opacity-60" />

        {/* Screen bezel */}
        <div
          className="relative rounded-xl overflow-hidden"
          style={{
            background: "#1a1a1a",
            boxShadow: "inset 0 2px 6px rgba(0,0,0,0.8), 0 1px 3px rgba(0,0,0,0.3)",
            border: "2px solid #111",
          }}
        >
          <div
            style={{
              height: "min(190px, 50vw)",
              background: screen === "power" ? "#0a0a0a" : "#0d1117",
              overflow: "hidden",
              position: "relative",
            }}
          >
            {/* Scanlines */}
            <div style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(transparent, transparent 2px, rgba(0,0,0,0.08) 2px, rgba(0,0,0,0.08) 4px)", zIndex: 10, pointerEvents: "none" }} />
            {/* Glare */}
            <div style={{ position: "absolute", top: 0, left: 0, width: "40%", height: "30%", background: "linear-gradient(135deg, rgba(255,255,255,0.05) 0%, transparent 100%)", zIndex: 11, pointerEvents: "none", borderRadius: "0 0 40% 0" }} />

            {/* Screen content with fade transitions */}
            <div className="relative z-[1] w-full h-full overflow-hidden">
              <AnimatePresence mode="wait">
                {screen === "power" && (
                  <motion.div key="power" className="w-full h-full" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
                    <PowerScreen onBoot={onBoot} />
                  </motion.div>
                )}
                {screen === "boot" && (
                  <motion.div key="boot" className="w-full h-full" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
                    <BootScreen onComplete={onBootComplete} />
                  </motion.div>
                )}
                {screen === "menu" && (
                  <motion.div key="menu" className="w-full h-full" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
                    <MenuScreen onNav={onNav} />
                  </motion.div>
                )}
                {screen === "happy-birthday" && (
                  <motion.div key="happy-birthday" className="w-full h-full" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
                    <HappyBirthdayScreen onBack={() => onNav("menu")} />
                  </motion.div>
                )}
                {screen === "reasons" && (
                  <motion.div key="reasons" className="w-full h-full" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
                    <ReasonsScreen onBack={() => onNav("menu")} />
                  </motion.div>
                )}
                {screen === "memories" && (
                  <motion.div key="memories" className="w-full h-full" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
                    <MemoriesScreen onBack={() => onNav("menu")} />
                  </motion.div>
                )}
                {screen === "us" && (
                  <motion.div key="us" className="w-full h-full" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
                    <UsScreen onBack={() => onNav("menu")} />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Brand bar below screen */}
        <div className="mt-1.5 flex items-center justify-between px-1.5">
          <span className="text-[9px] font-bold tracking-widest" style={{ color: "#8a6000", fontFamily: "Arial, sans-serif" }}>
            Jheiriza OS
          </span>
          <div className="flex gap-1.5 items-center">
            <div className="w-1.5 h-1.5 rounded-full bg-yellow-300 border border-yellow-600" />
            <div className="w-1.5 h-1.5 rounded-full bg-yellow-300 border border-yellow-600" />
          </div>
        </div>
      </div>

      {/* Monitor neck */}
      <div style={{ width: "40px", height: "12px", background: "linear-gradient(180deg, #e8a000 0%, #c88000 100%)", borderLeft: "2px solid #aa7000", borderRight: "2px solid #aa7000" }} />

      {/* Base */}
      <div
        style={{
          width: "min(170px, 47vw)",
          height: "14px",
          background: "linear-gradient(180deg, #ffd700 0%, #e8a000 100%)",
          borderRadius: "0 0 30px 30px",
          border: "2px solid #cc9000",
          borderTop: "none",
          boxShadow: "0 4px 8px rgba(180,120,0,0.3)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "8px",
        }}
      >
        <motion.div
          style={{ width: "6px", height: "6px", borderRadius: "50%", background: screen === "power" ? "#555" : "#00ff88" }}
          animate={screen !== "power" ? { opacity: [1, 0.5, 1] } : {}}
          transition={{ duration: 2, repeat: Infinity }}
        />
        <div style={{ width: "32px", height: "3px", background: "#b88000", borderRadius: "2px" }} />
      </div>

      {/* Music player bar */}
      {musicStarted && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-2 flex items-center gap-2 px-3 py-1.5 rounded-xl"
          style={{
            background: "rgba(0,0,0,0.18)",
            border: "1px solid rgba(255,215,0,0.25)",
            backdropFilter: "blur(8px)",
            width: "min(240px, 68vw)",
          }}
        >
          {/* Prev */}
          <motion.button
            onClick={onPrevSong}
            className="focus:outline-none cursor-pointer"
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
            style={{ color: "#ffd700", fontSize: "14px", lineHeight: 1 }}
            title="Previous song"
          >
            ⏮
          </motion.button>

          {/* Song info */}
          <div className="flex-1 flex items-center gap-2 min-w-0">
            {/* Animated note */}
            <motion.span
              animate={{ scale: [1, 1.3, 1], opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 0.8, repeat: Infinity }}
              style={{ color: "#ffd700", fontSize: "12px", flexShrink: 0 }}
            >
              ♪
            </motion.span>

            {/* Song label with fade on change */}
            <AnimatePresence mode="wait">
              <motion.div
                key={songIndex}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.35 }}
                className="flex flex-col min-w-0"
              >
                <span className="text-[10px] font-semibold truncate leading-tight" style={{ color: "#ffe066", fontFamily: "monospace" }}>
                  {song.label}
                </span>
                <span className="text-[8px] truncate leading-tight" style={{ color: "rgba(255,215,0,0.5)", fontFamily: "monospace" }}>
                  {song.artist}
                </span>
              </motion.div>
            </AnimatePresence>

            {/* Mini visualizer bars */}
            <div className="flex gap-[2px] items-end h-4 flex-shrink-0">
              {[1, 2, 3, 4].map((_, i) => (
                <motion.div
                  key={i}
                  style={{ width: "3px", background: "#ffd700", borderRadius: "1px" }}
                  animate={{ height: ["4px", `${8 + i * 3}px`, "4px"] }}
                  transition={{ duration: 0.5 + i * 0.15, repeat: Infinity, delay: i * 0.1 }}
                />
              ))}
            </div>
          </div>

          {/* Next */}
          <motion.button
            onClick={onNextSong}
            className="focus:outline-none cursor-pointer"
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
            style={{ color: "#ffd700", fontSize: "14px", lineHeight: 1 }}
            title="Next song"
          >
            ⏭
          </motion.button>
        </motion.div>
      )}

      {/* Hidden YouTube iframe */}
      {musicStarted && !songFading && (
        <iframe
          key={songIndex}
          className="sr-only absolute w-0 h-0 opacity-0 pointer-events-none"
          src={`https://www.youtube.com/embed/${song.id}?autoplay=1&loop=1&playlist=${song.id}&controls=0`}
          allow="autoplay"
          title="Birthday music"
        />
      )}
    </div>
  );
}
