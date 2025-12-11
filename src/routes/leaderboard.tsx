import { createFileRoute } from "@tanstack/react-router";
import Leaderboard from "../pages/Leaderboard";

export const Route = createFileRoute("/leaderboard")({
  component: RouteComponent,
});

function RouteComponent() {
  return <Leaderboard />;
}
