import React from "react";
import {
  Activity as ActivityIcon,
  Calendar,
  Award,
  TrendingUp,
} from "lucide-react";
import { useThemeStore } from "../store/themeStore";

interface ActivityItem {
  id: number;
  type: "trade" | "bridge" | "boost" | "reward";
  title: string;
  description: string;
  amount: string;
  date: string;
  status: "completed" | "pending" | "failed";
}

const Activity: React.FC = () => {
  const { isDark } = useThemeStore();

  const activities: ActivityItem[] = [
    {
      id: 1,
      type: "trade",
      title: "Trade Executed",
      description: "ETH/USDC Perpetual",
      amount: "+$1,250.00",
      date: "2 hours ago",
      status: "completed",
    },
    {
      id: 2,
      type: "bridge",
      title: "Bridge Transfer",
      description: "Ethereum → Etherlink",
      amount: "$5,000.00",
      date: "5 hours ago",
      status: "completed",
    },
    {
      id: 3,
      type: "boost",
      title: "Boost Applied",
      description: "1.25x Multiplier Active",
      amount: "4 weeks",
      date: "1 day ago",
      status: "completed",
    },
    {
      id: 4,
      type: "reward",
      title: "Reward Claimed",
      description: "Weekly Trading Bonus",
      amount: "+150 $UPR",
      date: "2 days ago",
      status: "completed",
    },
    {
      id: 5,
      type: "trade",
      title: "Trade Executed",
      description: "BTC/USDC Perpetual",
      amount: "+$850.00",
      date: "3 days ago",
      status: "completed",
    },
  ];

  const getIcon = (type: string) => {
    switch (type) {
      case "trade":
        return <TrendingUp className="text-blue-500" size={20} />;
      case "bridge":
        return <ActivityIcon className="text-purple-500" size={20} />;
      case "boost":
        return <Award className="text-green-500" size={20} />;
      case "reward":
        return <Award className="text-yellow-500" size={20} />;
      default:
        return <ActivityIcon className="text-gray-500" size={20} />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-700";
      case "pending":
        return "bg-yellow-100 text-yellow-700";
      case "failed":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div
      className={`flex-1 overflow-auto p-4 md:p-8 ${isDark ? "bg-gray-900" : "bg-gray-50"}`}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1
            className={`text-4xl font-bold mb-2 ${isDark ? "text-white" : "text-gray-900"}`}
          >
            Your Activity
          </h1>
          <p className={isDark ? "text-gray-400" : "text-gray-600"}>
            Track all your transactions and activities
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div
            className={`${isDark ? "bg-gray-800" : "bg-white"} rounded-2xl shadow-sm border ${isDark ? "border-gray-700" : "border-gray-200"} p-6`}
          >
            <div className="text-sm text-gray-500 mb-1">Total Volume</div>
            <div
              className={`text-2xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}
            >
              $213,129
            </div>
            <div className="text-sm text-green-500 mt-1">+12.5% this week</div>
          </div>

          <div
            className={`${isDark ? "bg-gray-800" : "bg-white"} rounded-2xl shadow-sm border ${isDark ? "border-gray-700" : "border-gray-200"} p-6`}
          >
            <div className="text-sm text-gray-500 mb-1">Total Trades</div>
            <div
              className={`text-2xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}
            >
              1,247
            </div>
            <div className="text-sm text-green-500 mt-1">+23 today</div>
          </div>

          <div
            className={`${isDark ? "bg-gray-800" : "bg-white"} rounded-2xl shadow-sm border ${isDark ? "border-gray-700" : "border-gray-200"} p-6`}
          >
            <div className="text-sm text-gray-500 mb-1">Rewards Earned</div>
            <div
              className={`text-2xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}
            >
              2,450 $UPR
            </div>
            <div className="text-sm text-blue-500 mt-1">+150 this week</div>
          </div>

          <div
            className={`${isDark ? "bg-gray-800" : "bg-white"} rounded-2xl shadow-sm border ${isDark ? "border-gray-700" : "border-gray-200"} p-6`}
          >
            <div className="text-sm text-gray-500 mb-1">Active Boosts</div>
            <div
              className={`text-2xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}
            >
              1.25x
            </div>
            <div className="text-sm text-purple-500 mt-1">28 days left</div>
          </div>
        </div>

        {/* Activity Timeline */}
        <div
          className={`${isDark ? "bg-gray-800" : "bg-white"} rounded-2xl shadow-sm border ${isDark ? "border-gray-700" : "border-gray-200"} overflow-hidden`}
        >
          <div
            className={`px-6 py-4 border-b ${isDark ? "border-gray-700" : "border-gray-200"}`}
          >
            <h2
              className={`text-xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}
            >
              Recent Activity
            </h2>
          </div>

          <div className="divide-y divide-gray-200">
            {activities.map((activity) => (
              <div
                key={activity.id}
                className={`p-6 ${isDark ? "hover:bg-gray-700" : "hover:bg-gray-50"} transition-colors`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`w-10 h-10 ${isDark ? "bg-gray-700" : "bg-gray-100"} rounded-lg flex items-center justify-center`}
                  >
                    {getIcon(activity.type)}
                  </div>

                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-1">
                      <div>
                        <h3
                          className={`font-semibold ${isDark ? "text-white" : "text-gray-900"}`}
                        >
                          {activity.title}
                        </h3>
                        <p
                          className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"}`}
                        >
                          {activity.description}
                        </p>
                      </div>
                      <div className="text-right">
                        <div
                          className={`font-bold ${isDark ? "text-white" : "text-gray-900"}`}
                        >
                          {activity.amount}
                        </div>
                        <div
                          className={`text-xs ${isDark ? "text-gray-400" : "text-gray-500"} mt-1`}
                        >
                          {activity.date}
                        </div>
                      </div>
                    </div>
                    <span
                      className={`inline-block px-2 py-1 text-xs rounded-full ${getStatusColor(activity.status)}`}
                    >
                      {activity.status}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Activity;
