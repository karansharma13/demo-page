import { createFileRoute } from "@tanstack/react-router";
import MiniGames from "../pages/MiniGames";

export const Route = createFileRoute("/mini-games")({
  component: RouteComponent,
});

function RouteComponent() {
  return <MiniGames />;
}
