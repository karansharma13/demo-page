import React, { useState } from "react";
import {
  ArrowLeft,
  Share2,
  Sparkles,
  Play,
  Lock,
  ChevronRight,
  Gift,
  Flame,
  LogIn,
} from "lucide-react";
import { useThemeStore } from "../store/themeStore";
import SignInModal from "../components/SignInModal";

const Quests: React.FC = () => {
  const { isDark } = useThemeStore();
  const [isSignInOpen, setIsSignInOpen] = useState(false);

  return (
    <div
      className={`flex-1 overflow-auto ${isDark ? "bg-gray-900" : "bg-white"}`}
    >
      <SignInModal
        isOpen={isSignInOpen}
        onClose={() => setIsSignInOpen(false)}
      />

      {/* Hero Section with Live Background */}
      <div className="relative overflow-hidden bg-[#6366f1] text-white p-4 md:p-8 pb-16">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-1/2 -left-1/2 w-[150%] h-[150%] bg-gradient-to-br from-blue-400/30 via-purple-500/30 to-indigo-600/30 blur-3xl animate-pulse" />
          <img
            src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop"
            className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-overlay"
            alt="background texture"
          />
        </div>

        <div className="relative max-w-6xl mx-auto z-10">
          {/* Top Controls */}
          <div className="flex justify-between items-center mb-8 flex-wrap gap-3">
            <button className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full hover:bg-white/20 transition-colors text-sm font-medium">
              <ArrowLeft size={16} /> Back
            </button>
            <div className="flex gap-3">
              <button
                onClick={() => setIsSignInOpen(true)}
                className="flex items-center gap-2 px-4 py-2 bg-white text-indigo-600 rounded-full hover:bg-gray-100 transition-colors text-sm font-bold shadow-lg"
              >
                <LogIn size={16} /> Sign In
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full hover:bg-white/20 transition-colors text-sm font-medium">
                Share <Share2 size={16} />
              </button>
            </div>
          </div>

          {/* Hero Content */}
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
            {/* 3D Image Placeholder */}
            <div className="relative w-full max-w-xs aspect-square flex-shrink-0">
              <div className="absolute inset-0 bg-blue-500/20 blur-3xl rounded-full animate-pulse" />
              <img
                src="https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Travel%20and%20places/Rocket.png"
                alt="Defx 3D Portal"
                className="relative w-full h-full object-contain drop-shadow-2xl transform hover:scale-105 transition-transform duration-500 animate-float"
                style={{ animation: "float 6s ease-in-out infinite" }}
              />
            </div>

            {/* Text Content */}
            <div className="flex-1 text-center md:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-xs font-semibold mb-4 border border-white/10 shadow-lg">
                <Gift size={14} /> $10000 USDC + Boosted Defx Points{" "}
                <ChevronRight size={14} />
              </div>
              <h1 className="text-4xl md:text-6xl font-black mb-4 flex items-center justify-center md:justify-start gap-3 tracking-tight">
                Defx's Fee-Free Frenzy{" "}
                <Sparkles className="text-yellow-300" fill="currentColor" />
              </h1>
              <p className="text-blue-100 text-lg mb-6 max-w-xl font-medium leading-relaxed">
                Join Defx's Fee-Free Frenzy — trade perpetuals on a
                purpose-built CLOB L1 with zero fees and sub-millisecond
                execution.
              </p>
              <div className="flex items-center justify-center md:justify-start gap-6 text-sm font-bold text-white">
                <div className="flex items-center gap-2 bg-black/20 px-3 py-1.5 rounded-lg backdrop-blur-sm">
                  <UsersIcon /> 27,213 chads
                </div>
                <div className="flex items-center gap-2 bg-black/20 px-3 py-1.5 rounded-lg backdrop-blur-sm">
                  <div className="w-4 h-4 rounded-full bg-white/20" /> Defx
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 md:px-8 py-12 -mt-8 relative z-20">
        {/* Get Started Header */}
        <div className="flex flex-col md:flex-row items-center md:justify-between gap-4 mb-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center text-green-600 shadow-sm">
              <Play fill="currentColor" size={24} />
            </div>
            <div>
              <h2
                className={`text-2xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}
              >
                Get Started
              </h2>
              <p className={isDark ? "text-gray-400" : "text-gray-500"}>
                Get started by Minting the Campaign Pass
              </p>
            </div>
          </div>
          <button className="px-8 py-2.5 bg-[#8b5cf6] hover:bg-[#7c3aed] text-white font-bold rounded-full transition-all shadow-lg hover:shadow-purple-500/30">
            Trade
          </button>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {/* Card 1 */}
          <StepCard
            step="1"
            title="Mint Campaign Pass"
            description="Mint the campaign pass, make a bridge, and get ranked by your bridging amount — minimum $5 to appear on the leaderboard."
            reward="50 SUPR"
            actionLabel="Mint Campaign Pass"
            color="green"
            isDark={isDark}
            image="https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Activities/Admission%20Tickets.png"
          />

          {/* Card 2 */}
          <StepCard
            step="2"
            title="Bridge Assets"
            description="Mint the campaign pass, make a bridge, and get ranked by your bridging amount — minimum $5 to appear on the leaderboard."
            reward="50 SUPR"
            actionLabel="Bridge Assets"
            color="pink"
            isDark={isDark}
            image="https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Objects/Link.png"
          />

          {/* Card 3 */}
          <StepCard
            step="3"
            title="Trade"
            description="Mint the campaign pass, make a bridge, and get ranked by your bridging amount — minimum $5 to appear on the leaderboard."
            reward="50 SUPR"
            actionLabel="Trade"
            color="emerald"
            isDark={isDark}
            image="https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Objects/Coin.png"
          />
        </div>

        {/* Boost Section */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
              <Flame className="text-red-500" fill="currentColor" />
            </div>
            <div>
              <h2
                className={`text-2xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}
              >
                Boost
              </h2>
              <p className={isDark ? "text-gray-400" : "text-gray-500"}>
                Get started by Minting the Campaign Pass
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <BoostCard key={i} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const UsersIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="currentColor"
    className="w-4 h-4"
  >
    <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="8.5" cy="7" r="4" />
    <path d="M20 8v6M23 11h-6" />
  </svg>
);

interface StepCardProps {
  step: string;
  title: string;
  description: string;
  reward: string;
  actionLabel: string;
  color: "green" | "pink" | "emerald";
  isDark: boolean;
  image: string;
}

const StepCard: React.FC<StepCardProps> = ({
  step,
  title,
  description,
  reward,
  actionLabel,
  color,
  isDark,
  image,
}) => {
  const bgColors = {
    green: "bg-lime-100",
    pink: "bg-fuchsia-100",
    emerald: "bg-emerald-100",
  };

  const buttonColors = {
    green: "bg-[#8b5cf6] hover:bg-[#7c3aed]",
    pink: "bg-[#8b5cf6] hover:bg-[#7c3aed]",
    emerald: "bg-[#8b5cf6] hover:bg-[#7c3aed]",
  };

  const gradientClass = {
    green: "bg-gradient-to-b from-[#bef264] to-[#f7fee7]",
    pink: "bg-gradient-to-b from-[#f0abfc] to-[#fdf4ff]",
    emerald: "bg-gradient-to-b from-[#6ee7b7] to-[#ecfdf5]",
  };

  return (
    <div
      className={`rounded-3xl p-6 ${isDark ? "bg-gray-800" : "bg-white"} border ${isDark ? "border-gray-700" : "border-gray-100"} shadow-xl hover:shadow-2xl transition-all duration-300 flex flex-col group`}
    >
      {/* Illustration Area */}
      <div
        className={`h-48 rounded-2xl mb-6 flex items-center justify-center relative overflow-hidden ${isDark ? "bg-gray-700" : gradientClass[color]}`}
      >
        <img
          src={image}
          alt={title}
          className="w-32 h-32 object-contain transform group-hover:scale-110 transition-transform duration-500 drop-shadow-xl"
        />
      </div>

      <div className="flex-1">
        <h3
          className={`text-xl font-bold mb-2 ${isDark ? "text-white" : "text-gray-900"}`}
        >
          {step}. {title}
        </h3>
        <p
          className={`text-sm mb-6 ${isDark ? "text-gray-400" : "text-gray-500"} leading-relaxed`}
        >
          {description}
        </p>
      </div>

      <div
        className={`flex items-center justify-between pt-4 border-t ${isDark ? "border-gray-700" : "border-gray-100"}`}
      >
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-yellow-400 rounded flex items-center justify-center text-[10px] font-bold text-yellow-900 border border-yellow-600 shadow-sm">
            S
          </div>
          <span
            className={`font-bold ${isDark ? "text-white" : "text-gray-900"}`}
          >
            {reward}
          </span>
        </div>
        <button
          className={`px-4 py-2 rounded-full text-white text-sm font-bold transition-all shadow-md hover:shadow-lg flex items-center gap-1 ${buttonColors[color]}`}
        >
          {color === "pink" ? (
            <Lock size={14} />
          ) : color === "emerald" ? (
            <Lock size={14} />
          ) : null}
          {actionLabel} {color === "green" && <ChevronRight size={14} />}
        </button>
      </div>
    </div>
  );
};

const BoostCard: React.FC = () => {
  return (
    <div className="rounded-2xl overflow-hidden bg-pink-200 relative h-32 flex">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/diagmonds-light.png')] opacity-50" />

      {/* Content */}
      <div className="relative z-10 flex w-full">
        <div className="w-1/3 bg-purple-200/50 flex items-center justify-center relative">
          <div className="bg-yellow-400 text-purple-900 font-black text-2xl px-3 py-1 transform -rotate-3 shadow-lg border-2 border-yellow-200">
            1.25x
          </div>
        </div>
        <div className="w-2/3 bg-fuchsia-300/80 p-4 flex items-center">
          <p className="text-purple-900 font-bold text-sm leading-tight">
            Do a min volume of 10,000 USD every week for a min of 4 weeks to
            apply this boost
          </p>
        </div>
      </div>
    </div>
  );
};

export default Quests;
