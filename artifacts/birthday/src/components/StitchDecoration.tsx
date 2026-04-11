export default function StitchDecoration({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Stitch"
    >
      {/* Body */}
      <ellipse cx="60" cy="75" rx="28" ry="30" fill="#4a9eff" />

      {/* Head */}
      <ellipse cx="60" cy="52" rx="30" ry="26" fill="#4a9eff" />

      {/* Big ears */}
      <ellipse cx="30" cy="28" rx="12" ry="20" fill="#4a9eff" transform="rotate(-15 30 28)" />
      <ellipse cx="90" cy="28" rx="12" ry="20" fill="#4a9eff" transform="rotate(15 90 28)" />

      {/* Inner ears */}
      <ellipse cx="30" cy="28" rx="7" ry="13" fill="#ff9ad5" transform="rotate(-15 30 28)" />
      <ellipse cx="90" cy="28" rx="7" ry="13" fill="#ff9ad5" transform="rotate(15 90 28)" />

      {/* Face - lighter area */}
      <ellipse cx="60" cy="56" rx="22" ry="18" fill="#5ab5ff" />

      {/* Eyes - big round */}
      <circle cx="50" cy="46" r="9" fill="white" />
      <circle cx="70" cy="46" r="9" fill="white" />
      <circle cx="51" cy="46" r="5" fill="#1a1a2e" />
      <circle cx="71" cy="46" r="5" fill="#1a1a2e" />
      {/* Eye shine */}
      <circle cx="53" cy="44" r="2" fill="white" />
      <circle cx="73" cy="44" r="2" fill="white" />

      {/* Nose */}
      <ellipse cx="60" cy="54" rx="5" ry="3.5" fill="#1a1a2e" />
      <ellipse cx="59" cy="53.5" rx="2" ry="1.5" fill="#3a3a5e" />

      {/* Mouth - big smile */}
      <path d="M 47 60 Q 60 72 73 60" fill="none" stroke="#1a1a2e" strokeWidth="2.5" strokeLinecap="round" />

      {/* Teeth */}
      <path d="M 52 63 Q 56 70 60 63 Q 64 70 68 63" fill="white" stroke="none" />

      {/* Arms */}
      <ellipse cx="28" cy="80" rx="9" ry="14" fill="#4a9eff" transform="rotate(-20 28 80)" />
      <ellipse cx="92" cy="80" rx="9" ry="14" fill="#4a9eff" transform="rotate(20 92 80)" />

      {/* Claws on arms */}
      <ellipse cx="18" cy="90" rx="4" ry="6" fill="#4a9eff" transform="rotate(-30 18 90)" />
      <ellipse cx="102" cy="90" rx="4" ry="6" fill="#4a9eff" transform="rotate(30 102 90)" />

      {/* Belly spots */}
      <ellipse cx="55" cy="78" rx="5" ry="4" fill="#3a8ee8" />
      <ellipse cx="65" cy="85" rx="4" ry="3" fill="#3a8ee8" />

      {/* Little antennae */}
      <line x1="55" y1="26" x2="50" y2="10" stroke="#4a9eff" strokeWidth="3" strokeLinecap="round" />
      <line x1="65" y1="26" x2="70" y2="10" stroke="#4a9eff" strokeWidth="3" strokeLinecap="round" />
      <circle cx="50" cy="9" r="3" fill="#4a9eff" />
      <circle cx="70" cy="9" r="3" fill="#4a9eff" />
    </svg>
  );
}
