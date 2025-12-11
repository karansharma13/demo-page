import React from "react";
import {
  HelpCircle,
  Mail,
  MessageCircle,
  Book,
  ExternalLink,
} from "lucide-react";
import { useThemeStore } from "../store/themeStore";

const Support: React.FC = () => {
  const { isDark } = useThemeStore();

  const faqs = [
    {
      question: "How do I start a quest?",
      answer:
        "Navigate to the Quests page and click on any quest card. Follow the step-by-step instructions to mint the campaign pass, bridge assets, and start trading.",
    },
    {
      question: "What are boost multipliers?",
      answer:
        "Boost multipliers increase your reward earnings. Complete specific trading volumes weekly to maintain your boost status.",
    },
    {
      question: "How is the leaderboard calculated?",
      answer:
        "Rankings are based on total trading volume, number of completed quests, and boost multipliers. The leaderboard refreshes every 24 hours.",
    },
    {
      question: "When can I claim my rewards?",
      answer:
        "Rewards can be claimed at the end of each quest period. Navigate to Your Activity to see pending rewards.",
    },
  ];

  return (
    <div
      className={`flex-1 overflow-auto p-4 md:p-8 ${isDark ? "bg-gray-900" : "bg-gray-50"}`}
    >
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <HelpCircle
              className={isDark ? "text-purple-400" : "text-purple-600"}
              size={40}
            />
            <h1
              className={`text-4xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}
            >
              Support Center
            </h1>
          </div>
          <p className={isDark ? "text-gray-400" : "text-gray-600"}>
            Get help and learn more about Purple Quest
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div
            className={`${isDark ? "bg-gray-800" : "bg-white"} rounded-2xl p-6 border ${isDark ? "border-gray-700" : "border-gray-200"} hover:shadow-lg transition-shadow`}
          >
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
              <Mail className="text-blue-600" size={24} />
            </div>
            <h3
              className={`text-lg font-bold mb-2 ${isDark ? "text-white" : "text-gray-900"}`}
            >
              Email Support
            </h3>
            <p
              className={`text-sm mb-4 ${isDark ? "text-gray-400" : "text-gray-600"}`}
            >
              Get help via email within 24 hours
            </p>

            <a
              href="mailto:support@purplequest.com"
              className="text-purple-600 font-medium text-sm hover:text-purple-700"
            >
              support@purplequest.com
            </a>
          </div>

          <div
            className={`${isDark ? "bg-gray-800" : "bg-white"} rounded-2xl p-6 border ${isDark ? "border-gray-700" : "border-gray-200"} hover:shadow-lg transition-shadow`}
          >
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
              <MessageCircle className="text-green-600" size={24} />
            </div>
            <h3
              className={`text-lg font-bold mb-2 ${isDark ? "text-white" : "text-gray-900"}`}
            >
              Live Chat
            </h3>
            <p
              className={`text-sm mb-4 ${isDark ? "text-gray-400" : "text-gray-600"}`}
            >
              Chat with our support team
            </p>
            <button className="text-purple-600 font-medium text-sm hover:text-purple-700">
              Start Chat →
            </button>
          </div>

          <div
            className={`${isDark ? "bg-gray-800" : "bg-white"} rounded-2xl p-6 border ${isDark ? "border-gray-700" : "border-gray-200"} hover:shadow-lg transition-shadow`}
          >
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
              <Book className="text-purple-600" size={24} />
            </div>
            <h3
              className={`text-lg font-bold mb-2 ${isDark ? "text-white" : "text-gray-900"}`}
            >
              Documentation
            </h3>
            <p
              className={`text-sm mb-4 ${isDark ? "text-gray-400" : "text-gray-600"}`}
            >
              Browse our knowledge base
            </p>

            <a
              href="https://docs.purplequest.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-purple-600 font-medium text-sm hover:text-purple-700 flex items-center gap-1"
            >
              View Docs <ExternalLink size={14} />
            </a>
          </div>
        </div>

        {/* Company Info */}
        <div
          className={`${isDark ? "bg-gray-800" : "bg-white"} rounded-2xl p-8 border ${isDark ? "border-gray-700" : "border-gray-200"} mb-8`}
        >
          <h2
            className={`text-2xl font-bold mb-4 ${isDark ? "text-white" : "text-gray-900"}`}
          >
            About Purple Quest
          </h2>
          <p className={`mb-4 ${isDark ? "text-gray-300" : "text-gray-700"}`}>
            Purple Quest is a leading DeFi platform that gamifies the trading
            experience. We're committed to making decentralized finance
            accessible, engaging, and rewarding for everyone.
          </p>
          <div
            className={`grid grid-cols-2 gap-4 p-4 ${isDark ? "bg-gray-700" : "bg-gray-50"} rounded-lg`}
          >
            <div>
              <div
                className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"} mb-1`}
              >
                Founded
              </div>
              <div
                className={`font-semibold ${isDark ? "text-white" : "text-gray-900"}`}
              >
                2023
              </div>
            </div>
            <div>
              <div
                className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"} mb-1`}
              >
                Total Users
              </div>
              <div
                className={`font-semibold ${isDark ? "text-white" : "text-gray-900"}`}
              >
                50,000+
              </div>
            </div>
            <div>
              <div
                className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"} mb-1`}
              >
                Trading Volume
              </div>
              <div
                className={`font-semibold ${isDark ? "text-white" : "text-gray-900"}`}
              >
                $100M+
              </div>
            </div>
            <div>
              <div
                className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"} mb-1`}
              >
                Countries
              </div>
              <div
                className={`font-semibold ${isDark ? "text-white" : "text-gray-900"}`}
              >
                150+
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div
          className={`${isDark ? "bg-gray-800" : "bg-white"} rounded-2xl p-8 border ${isDark ? "border-gray-700" : "border-gray-200"}`}
        >
          <h2
            className={`text-2xl font-bold mb-6 ${isDark ? "text-white" : "text-gray-900"}`}
          >
            Frequently Asked Questions
          </h2>
          <div className="space-y-6">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className={`pb-6 ${idx !== faqs.length - 1 ? `border-b ${isDark ? "border-gray-700" : "border-gray-200"}` : ""}`}
              >
                <h3
                  className={`text-lg font-semibold mb-2 ${isDark ? "text-white" : "text-gray-900"}`}
                >
                  {faq.question}
                </h3>
                <p className={isDark ? "text-gray-400" : "text-gray-600"}>
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Support;
