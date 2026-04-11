import { motion } from "framer-motion";
import BackButton from "@/components/BackButton";

const reasons = [
  "Your smile lights up every room 💛",
  "The way you laugh at your own jokes",
  "How caring you are to everyone around you",
  "Your voice — it's my favorite sound",
  "You always know how to make me feel better",
  "Your late-night texts that go on forever",
  "How you get excited about little things",
  "The way you hold on tight",
  "Your kindness to everyone you meet",
  "You never give up, even when it's hard",
  "How you make ordinary moments feel special",
  "The little things you do without being asked",
  "Your patience — even when I'm being a lot",
  "How you listen, really listen",
  "Your heart — it's so, so big",
  "The way you say my name",
  "You're my safe place",
  "You make me want to be better",
  "Your hugs feel like home",
  "You remember the small details about me",
  "How you face challenges with courage",
  "Your honesty, even when it's hard to hear",
  "The way your eyes sparkle when you're happy",
  "You bring out the best in me",
  "How dedicated you are to everything you do",
  "The way you care for the people you love",
  "You make me laugh harder than anyone",
  "Your random acts of sweetness",
  "How you light up when you talk about things you love",
  "You are irreplaceable to me",
  "Your strength through everything",
  "The way you love without holding back",
  "You make life more colorful",
  "Your curiosity and hunger to learn",
  "How you support me in my dreams",
  "The comfort you bring just by being near",
  "You are the first person I want to tell good news",
  "Your warmth — it's felt by everyone",
  "How you never make me feel alone",
  "You are enough, exactly as you are",
  "The way you look in the morning",
  "Your determination is contagious",
  "You believe in me when I don't",
  "How you handle everything with grace",
  "You are my favorite hello",
  "The way you make hard days easier",
  "Your random thoughtfulness",
  "You inspire me every single day",
  "How you love deeply and fiercely",
  "You are my person, always",
  "The way you check on me",
  "Your little habits I've memorized",
  "How everything feels better with you",
  "You are brave in the most beautiful ways",
  "The way you say sorry when you mean it",
  "Your eyes — they give you away every time",
  "How you make silence comfortable",
  "You show up, no matter what",
  "The way you make me feel seen",
  "You hold my heart so gently",
  "How you grow every single day",
  "Your creativity and imagination",
  "The dreams you share with me",
  "You make the future feel exciting",
  "How you make me feel chosen",
  "Your laughter is my favorite song",
  "The way you forgive",
  "You bring peace to my chaos",
  "How much effort you put into everything",
  "The memories we've already made",
  "You are more than I ever dreamed of",
  "How naturally kind you are",
  "The little texts just to say hi",
  "Your presence calms me down",
  "How you make everyone around you feel loved",
  "You are my greatest adventure",
  "The way you hold space for me",
  "Your resilience after every storm",
  "How you love with your whole self",
  "You make even the quiet days feel full",
  "The way you look at me",
  "You carry yourself with so much grace",
  "How you've changed my world for the better",
  "Your honesty is a gift",
  "The way you make me feel at home",
  "You are exactly who I needed",
  "How proud I am to know you",
  "Your tenderness when things get heavy",
  "The way you fight for what matters",
  "You are the answer to prayers I forgot I prayed",
  "How you make every day brighter",
  "Your love is the kind stories are written about",
  "The way you never stop trying",
  "You are irreplaceable",
  "How safe you make me feel",
  "Your whole heart — you give it freely",
  "The way you are you",
  "You are my ohana 🌺",
  "I love you in ways I don't have words for yet 💛",
];

export default function ReasonsScreen({ onBack }: { onBack: () => void }) {
  return (
    <div className="w-full h-full flex flex-col" style={{ background: "#0a0a14" }}>
      <div className="flex items-center gap-2 px-3 py-2 border-b flex-shrink-0" style={{ borderColor: "rgba(255,215,0,0.15)" }}>
        <BackButton onBack={onBack} />
        <span style={{ color: "#ffd700", fontFamily: "monospace", fontSize: "11px", fontWeight: 700 }}>💛 100 REASONS</span>
      </div>
      <div className="flex-1 overflow-y-auto px-3 py-2">
        {reasons.map((r, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: i * 0.012 }}
            className="flex gap-2 border-b"
            style={{ borderColor: "rgba(255,215,0,0.05)", paddingTop: "4px", paddingBottom: "4px" }}
          >
            <span style={{ color: "rgba(255,215,0,0.35)", minWidth: "22px", fontSize: "10px", fontFamily: "monospace", flexShrink: 0 }}>
              {String(i + 1).padStart(2, "0")}.
            </span>
            <span style={{ color: "#ffe066", fontSize: "11px", fontFamily: "monospace", lineHeight: 1.4 }}>{r}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
