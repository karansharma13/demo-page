import React from "react";
import { Trophy, TrendingUp } from "lucide-react";
import { useThemeStore } from "../store/themeStore";
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  createColumnHelper,
} from "@tanstack/react-table";

interface LeaderboardData {
  rank: number;
  address: string;
  boost: number;
  volume: string;
}

const columnHelper = createColumnHelper<LeaderboardData>();

const Leaderboard: React.FC = () => {
  const { isDark } = useThemeStore();

  const data: LeaderboardData[] = React.useMemo(
    () => [
      {
        rank: 1,
        address: "0x81D21D4A310f3D7680aA286f306ABA2D566886C7",
        boost: 1,
        volume: "$250.00",
      },
      {
        rank: 2,
        address: "0x81D21D4A310f3D7680aA286f306ABA2D566886C7",
        boost: 1,
        volume: "$150.00",
      },
      {
        rank: 3,
        address: "0x81D21D4A310f3D7680aA286f306ABA2D566886C7",
        boost: 1,
        volume: "$350.00",
      },
      {
        rank: 4,
        address: "0x81D21D4A310f3D7680aA286f306ABA2D566886C7",
        boost: 0,
        volume: "$450.00",
      },
      {
        rank: 5,
        address: "0x81D21D4A310f3D7680aA286f306ABA2D566886C7",
        boost: 0,
        volume: "$550.00",
      },
    ],
    []
  );

  const columns = React.useMemo(
    () => [
      columnHelper.accessor("rank", {
        header: "Rank",
        cell: (info) => {
          const rank = info.getValue();
          const emoji =
            rank === 1 ? "🥇" : rank === 2 ? "🥈" : rank === 3 ? "🥉" : rank;
          return <div className="text-2xl">{emoji}</div>;
        },
      }),
      columnHelper.accessor("address", {
        header: "User",
        cell: (info) => (
          <span className="font-mono text-sm">{info.getValue()}</span>
        ),
      }),
      columnHelper.accessor("boost", {
        header: "Defx Points Boost",
        cell: (info) => <span className="font-medium">{info.getValue()}</span>,
      }),
      columnHelper.accessor("volume", {
        header: "Bridged Volume",
        cell: (info) => (
          <span className="font-semibold">{info.getValue()}</span>
        ),
      }),
    ],
    []
  );

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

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
            Leaderboard
          </h1>
          <p className={isDark ? "text-gray-400" : "text-gray-600"}>
            Top performers in the campaign
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div
            className={`${isDark ? "bg-gray-800" : "bg-white"} rounded-2xl shadow-sm border ${isDark ? "border-gray-700" : "border-gray-200"} p-6`}
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center">
                <Trophy className="text-red-500" size={24} />
              </div>
              <div>
                <div
                  className={`text-2xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}
                >
                  #340
                </div>
                <div
                  className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"}`}
                >
                  Your rank
                </div>
              </div>
            </div>
          </div>

          <div
            className={`${isDark ? "bg-gray-800" : "bg-white"} rounded-2xl shadow-sm border ${isDark ? "border-gray-700" : "border-gray-200"} p-6`}
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <TrendingUp className="text-blue-500" size={24} />
              </div>
              <div>
                <div
                  className={`text-2xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}
                >
                  $213,129
                </div>
                <div
                  className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"}`}
                >
                  Volume Traded
                </div>
              </div>
            </div>
          </div>

          <div
            className={`${isDark ? "bg-gray-800" : "bg-white"} rounded-2xl shadow-sm border ${isDark ? "border-gray-700" : "border-gray-200"} p-6`}
          >
            <div className="flex items-center justify-between">
              <div>
                <div
                  className={`text-2xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}
                >
                  2 : 24 : 14
                </div>
                <div
                  className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"}`}
                >
                  Refresh in
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Table */}
        <div
          className={`${isDark ? "bg-gray-800" : "bg-white"} rounded-2xl shadow-sm border ${isDark ? "border-gray-700" : "border-gray-200"} overflow-x-auto`}
        >
          <table className="min-w-max w-full">
            <thead
              className={`${isDark ? "bg-gray-700" : "bg-gray-50"} border-b ${isDark ? "border-gray-600" : "border-gray-200"}`}
            >
              {table.getHeaderGroups().map((headerGroup) => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <th
                      key={header.id}
                      className={`text-left px-6 py-4 text-sm font-semibold ${isDark ? "text-gray-300" : "text-gray-700"}`}
                    >
                      {flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody>
              {table.getRowModel().rows.map((row) => (
                <tr
                  key={row.id}
                  className={`border-b ${isDark ? "border-gray-700 hover:bg-gray-700" : "border-gray-100 hover:bg-gray-50"}`}
                >
                  {row.getVisibleCells().map((cell) => (
                    <td
                      key={cell.id}
                      className={`px-6 py-4 ${isDark ? "text-gray-300" : "text-gray-700"}`}
                    >
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;
