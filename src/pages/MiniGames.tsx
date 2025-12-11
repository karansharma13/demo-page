import React from "react";
import { Gamepad2, ExternalLink, Star, Users } from "lucide-react";
import { useThemeStore } from "../store/themeStore";

interface Game {
  id: number;
  title: string;
  description: string;
  thumbnail: string;
  players: string;
  rating: number;
  link: string;
  badge?: string;
}

const MiniGames: React.FC = () => {
  const { isDark } = useThemeStore();

  const games: Game[] = [
    {
      id: 1,
      title: "Crypto Trading Simulator",
      description:
        "Practice trading without risk. Learn strategies and improve your skills.",
      thumbnail:
        "https://images.unsplash.com/photo-1611974765270-ca12586343bb?w=400&h=300&fit=crop",
      players: "12.5K",
      rating: 4.8,
      link: "https://example.com/trading-simulator",
      badge: "Popular",
    },
    {
      id: 2,
      title: "DeFi Quest Adventure",
      description:
        "Explore the world of DeFi through interactive challenges and puzzles.",
      thumbnail:
        "https://images.unsplash.com/photo-1614680376593-902f74cf0d41?w=400&h=300&fit=crop",
      players: "8.2K",
      rating: 4.6,
      link: "https://example.com/defi-quest",
      badge: "New",
    },
    {
      id: 3,
      title: "NFT Collection Game",
      description: "Collect, trade, and battle with unique NFT characters.",
      thumbnail:
        "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=300&fit=crop",
      players: "15.7K",
      rating: 4.9,
      link: "https://example.com/nft-collection",
      badge: "Trending",
    },
    {
      id: 4,
      title: "Blockchain Puzzle",
      description: "Solve complex blockchain puzzles and earn rewards.",
      thumbnail:
        "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=400&h=300&fit=crop",
      players: "5.3K",
      rating: 4.5,
      link: "https://example.com/blockchain-puzzle",
    },
    {
      id: 5,
      title: "Crypto Mining Tycoon",
      description: "Build your mining empire and compete with others.",
      thumbnail:
        "https://images.unsplash.com/photo-1621761191319-c6fb62004040?w=400&h=300&fit=crop",
      players: "9.8K",
      rating: 4.7,
      link: "https://example.com/mining-tycoon",
    },
    {
      id: 6,
      title: "Token Swap Challenge",
      description: "Test your speed in the ultimate token swapping challenge.",
      thumbnail:
        "https://images.unsplash.com/photo-1642104704074-907c0698cbd9?w=400&h=300&fit=crop",
      players: "6.4K",
      rating: 4.4,
      link: "https://example.com/token-swap",
    },
  ];

  return (
    <div
      className={`flex-1 overflow-auto p-4 md:p-8 ${isDark ? "bg-gray-900" : "bg-gray-50"}`}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <Gamepad2
              className={isDark ? "text-purple-400" : "text-purple-600"}
              size={40}
            />
            <h1
              className={`text-4xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}
            >
              Mini Games
            </h1>
          </div>
          <p className={isDark ? "text-gray-400" : "text-gray-600"}>
            Play games, earn rewards, and have fun while learning about DeFi
          </p>
        </div>

        {/* Featured Game Banner */}
        <div className="mb-8 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-8 text-white">
          <div className="flex items-center justify-between">
            <div>
              <span className="inline-block px-3 py-1 bg-white/20 rounded-full text-sm mb-3">
                🎮 Featured Game
              </span>
              <h2 className="text-3xl font-bold mb-2">
                Crypto Trading Simulator
              </h2>
              <p className="text-white/90 mb-4">
                Practice trading without any risk. Perfect for beginners!
              </p>
              <button className="px-6 py-3 bg-white text-purple-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                Play Now →
              </button>
            </div>
            <div className="hidden md:block">
              <div className="w-48 h-48 bg-white/10 rounded-2xl backdrop-blur-sm"></div>
            </div>
          </div>
        </div>

        {/* Games Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {games.map((game) => (
            <div
              key={game.id}
              className={`${isDark ? "bg-gray-800" : "bg-white"} rounded-2xl overflow-hidden shadow-sm border ${isDark ? "border-gray-700" : "border-gray-200"} hover:shadow-lg transition-all duration-200 hover:-translate-y-1`}
            >
              {/* Thumbnail */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={game.thumbnail}
                  alt={game.title}
                  className="w-full h-full object-cover"
                />
                {game.badge && (
                  <div className="absolute top-3 right-3 px-3 py-1 bg-purple-600 text-white text-xs font-semibold rounded-full">
                    {game.badge}
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-5">
                <h3
                  className={`text-xl font-bold mb-2 ${isDark ? "text-white" : "text-gray-900"}`}
                >
                  {game.title}
                </h3>
                <p
                  className={`text-sm mb-4 ${isDark ? "text-gray-400" : "text-gray-600"}`}
                >
                  {game.description}
                </p>

                {/* Stats */}
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex items-center gap-1">
                    <Users
                      size={16}
                      className={isDark ? "text-gray-400" : "text-gray-500"}
                    />
                    <span
                      className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"}`}
                    >
                      {game.players}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star
                      size={16}
                      className="text-yellow-500"
                      fill="currentColor"
                    />
                    <span
                      className={`text-sm font-medium ${isDark ? "text-white" : "text-gray-900"}`}
                    >
                      {game.rating}
                    </span>
                  </div>
                </div>

                {/* Play Button */}

                <a
                  href={game.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-medium transition-colors"
                >
                  <span>Play Game</span>
                  <ExternalLink size={16} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MiniGames;
