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
        className="absolute -top-16 right-4 z-20"
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <StitchDecoration className="w-24 h-24 drop-shadow-lg" />
      </motion.div>

      {/* Monitor body */}
      <div
        className="relative rounded-3xl overflow-hidden"
        style={{
          width: "clamp(300px, 90vw, 480px)",
          background: "linear-gradient(180deg, #ffd700 0%, #ffb800 60%, #e8a000 100%)",
          boxShadow: "0 8px 32px rgba(180,120,0,0.4), inset 0 2px 0 rgba(255,255,255,0.5), inset 0 -4px 8px rgba(0,0,0,0.1)",
          padding: "16px 16px 8px",
          border: "3px solid #cc9000",
        }}
      >
        <div className="absolute top-3 left-1/2 -translate-x-1/2 w-16 h-1 rounded-full bg-yellow-300 opacity-60" />

        {/* Screen bezel */}
        <div
          className="relative rounded-2xl overflow-hidden"
          style={{
            background: "#1a1a1a",
            boxShadow: "inset 0 2px 8px rgba(0,0,0,0.8), 0 2px 4px rgba(0,0,0,0.3)",
            border: "3px solid #111",
          }}
        >
          <div
            style={{
              height: "clamp(200px, 55vw, 320px)",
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
        <div className="mt-2 flex items-center justify-between px-2">
          <span className="text-xs font-bold tracking-widest" style={{ color: "#8a6000", fontFamily: "Arial, sans-serif", letterSpacing: "0.15em" }}>
            Jheiriza OS
          </span>
          <div className="flex gap-2 items-center">
            <div className="w-2 h-2 rounded-full bg-yellow-300 border border-yellow-600" />
            <div className="w-2 h-2 rounded-full bg-yellow-300 border border-yellow-600" />
          </div>
        </div>
      </div>

      {/* Monitor neck */}
      <div style={{ width: "60px", height: "18px", background: "linear-gradient(180deg, #e8a000 0%, #c88000 100%)", borderLeft: "2px solid #aa7000", borderRight: "2px solid #aa7000" }} />

      {/* Base */}
      <div
        style={{
          width: "clamp(200px, 55vw, 300px)",
          height: "22px",
          background: "linear-gradient(180deg, #ffd700 0%, #e8a000 100%)",
          borderRadius: "0 0 40px 40px",
          border: "2px solid #cc9000",
          borderTop: "none",
          boxShadow: "0 6px 12px rgba(180,120,0,0.3)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "12px",
        }}
      >
        <motion.div
          style={{ width: "8px", height: "8px", borderRadius: "50%", background: screen === "power" ? "#555" : "#00ff88" }}
          animate={screen !== "power" ? { opacity: [1, 0.5, 1] } : {}}
          transition={{ duration: 2, repeat: Infinity }}
        />
        <div style={{ width: "50px", height: "5px", background: "#b88000", borderRadius: "3px" }} />
      </div>

      {/* Music player bar */}
      {musicStarted && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-3 flex items-center gap-3 px-4 py-2 rounded-2xl"
          style={{
            background: "rgba(0,0,0,0.18)",
            border: "1px solid rgba(255,215,0,0.25)",
            backdropFilter: "blur(8px)",
            width: "clamp(200px, 70vw, 320px)",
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
