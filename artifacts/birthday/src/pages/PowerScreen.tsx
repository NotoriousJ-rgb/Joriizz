import { useState } from "react";
import { motion } from "framer-motion";

interface PowerScreenProps {
  onBoot: () => void;
}

export default function PowerScreen({ onBoot }: PowerScreenProps) {
  const [pressed, setPressed] = useState(false);

  const handleClick = () => {
    setPressed(true);
    setTimeout(onBoot, 800);
  };

  return (
    <motion.div
      className="min-h-screen flex flex-col items-center justify-center bg-black"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.button
        onClick={handleClick}
        disabled={pressed}
        className="relative w-28 h-28 rounded-full border-2 border-[hsl(160,100%,50%)] flex items-center justify-center cursor-pointer transition-all duration-300 hover:bg-[hsl(160,100%,50%)] hover:text-black group focus:outline-none"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        animate={pressed ? { 
          boxShadow: "0 0 30px hsl(160, 100%, 50%), 0 0 60px hsl(160, 100%, 50%)",
          backgroundColor: "hsl(160, 100%, 50%)"
        } : {}}
      >
        <div className="absolute inset-0 rounded-full border-2 border-[hsl(160,100%,50%)] animate-[pulse-ring_2s_ease-out_infinite] opacity-0 group-hover:opacity-100" />
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`w-12 h-12 transition-colors ${pressed ? "text-black" : "text-[hsl(160,100%,50%)] group-hover:text-black"}`}
        >
          <path d="M18.36 6.64a9 9 0 1 1-12.73 0" />
          <line x1="12" y1="2" x2="12" y2="12" />
        </svg>
      </motion.button>

      <motion.p
        className="mt-8 text-[hsl(160,100%,50%)] text-sm tracking-widest uppercase"
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        {pressed ? "Booting..." : "Press power to start"}
      </motion.p>
    </motion.div>
  );
}
