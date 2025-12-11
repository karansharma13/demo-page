import React from "react";
import { Link } from "@tanstack/react-router";
import {
  LayoutDashboard,
  Trophy,
  Gamepad2,
  Activity,
  HelpCircle,
  Sun,
  Moon,
  User,
  ChevronUp,
} from "lucide-react";
import { useThemeStore } from "../../store/themeStore";

const Sidebar: React.FC = () => {
  const { isDark, toggle } = useThemeStore();

  const links = [
    { to: "/", label: "Quests", icon: LayoutDashboard },
    { to: "/leaderboard", label: "Leaderboard", icon: Trophy },
    { to: "/activity", label: "Your Activity", icon: Activity },
    { to: "/mini-games", label: "Mini Games", icon: Gamepad2 },
  ];

  return (
    <div
      className={`w-64 h-screen flex flex-col border-r ${isDark ? "bg-gray-900 border-gray-800 text-white" : "bg-white border-gray-200 text-gray-900"}`}
    >
      <div className="p-6">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-500 bg-clip-text text-transparent">
          Purple Quest
        </h1>
      </div>

      <nav className="flex-1 px-4 space-y-1">
        {links.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
              isDark
                ? "hover:bg-gray-800 text-gray-300 hover:text-white"
                : "hover:bg-gray-100 text-gray-600 hover:text-gray-900"
            }`}
            activeProps={{
              className: isDark
                ? "bg-purple-900/20 text-purple-400 font-medium"
                : "bg-purple-50 text-purple-600 font-medium",
            }}
          >
            <link.icon size={20} />
            <span>{link.label}</span>
          </Link>
        ))}
      </nav>

      <div className="px-4 pb-4 space-y-1">
        <Link
          to="/support"
          className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
            isDark
              ? "hover:bg-gray-800 text-gray-300 hover:text-white"
              : "hover:bg-gray-100 text-gray-600 hover:text-gray-900"
          }`}
          activeProps={{
            className: isDark
              ? "bg-purple-900/20 text-purple-400 font-medium"
              : "bg-purple-50 text-purple-600 font-medium",
          }}
        >
          <HelpCircle size={20} />
          <span>Support</span>
        </Link>

        <button
          onClick={toggle}
          className={`flex items-center gap-3 w-full px-4 py-3 rounded-lg transition-colors ${
            isDark
              ? "hover:bg-gray-800 text-gray-300"
              : "hover:bg-gray-100 text-gray-600"
          }`}
        >
          {isDark ? <Sun size={20} /> : <Moon size={20} />}
          <span>{isDark ? "Light Mode" : "Dark Mode"}</span>
        </button>
      </div>

      <div
        className={`p-4 border-t ${isDark ? "border-gray-800" : "border-gray-200"}`}
      >
        <div
          className={`flex items-center justify-between p-3 rounded-lg ${isDark ? "bg-gray-800" : "bg-gray-50"}`}
        >
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded bg-gray-300 flex items-center justify-center">
              <User size={16} className="text-gray-600" />
            </div>
            <div>
              <div className="text-sm font-medium">Profile</div>
              <div
                className={`text-xs ${isDark ? "text-gray-400" : "text-gray-500"}`}
              >
                0x81D...886C7
              </div>
            </div>
          </div>
          <ChevronUp
            size={16}
            className={isDark ? "text-gray-400" : "text-gray-500"}
          />
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
