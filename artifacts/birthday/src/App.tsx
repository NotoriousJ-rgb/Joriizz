import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import RetroComputer from "@/components/RetroComputer";

export type Screen = "power" | "boot" | "menu" | "reasons" | "memories" | "us";

function App() {
  const [screen, setScreen] = useState<Screen>("power");
  const [musicStarted, setMusicStarted] = useState(false);

  const handleBoot = () => {
    setScreen("boot");
    if (!musicStarted) {
      setMusicStarted(true);
    }
  };

  const handleBootComplete = () => {
    setScreen("menu");
  };

  const handleNav = (s: Screen) => setScreen(s);

  return (
    <div className="min-h-screen flex items-center justify-center p-4" style={{
      background: "linear-gradient(160deg, #fff5c0 0%, #ffe066 40%, #ffb347 100%)"
    }}>
      <RetroComputer
        screen={screen}
        musicStarted={musicStarted}
        onBoot={handleBoot}
        onBootComplete={handleBootComplete}
        onNav={handleNav}
      />
    </div>
  );
}

export default App;
