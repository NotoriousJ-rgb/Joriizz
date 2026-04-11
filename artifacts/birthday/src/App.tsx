import { useState } from "react";
import RetroComputer from "@/components/RetroComputer";

export type Screen = "power" | "boot" | "menu" | "reasons" | "memories" | "us" | "happy-birthday";

function App() {
  const [screen, setScreen] = useState<Screen>("power");
  const [musicStarted, setMusicStarted] = useState(false);
  const [songIndex, setSongIndex] = useState(0);
  const [songFading, setSongFading] = useState(false);

  const handleBoot = () => {
    setScreen("boot");
    if (!musicStarted) setMusicStarted(true);
  };

  const handleNav = (s: Screen) => setScreen(s);

  const changeSong = (dir: 1 | -1) => {
    setSongFading(true);
    setTimeout(() => {
      setSongIndex(i => (i + dir + 3) % 3);
      setSongFading(false);
    }, 400);
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4"
      style={{ background: "linear-gradient(160deg, #fff5c0 0%, #ffe066 40%, #ffb347 100%)" }}
    >
      <RetroComputer
        screen={screen}
        musicStarted={musicStarted}
        songIndex={songIndex}
        songFading={songFading}
        onBoot={handleBoot}
        onBootComplete={() => setScreen("menu")}
        onNav={handleNav}
        onPrevSong={() => changeSong(-1)}
        onNextSong={() => changeSong(1)}
      />
    </div>
  );
}

export default App;
