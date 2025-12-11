import { createFileRoute } from "@tanstack/react-router";
import Quests from "../pages/Quests";

export const Route = createFileRoute("/")({
  component: RouteComponent,
});

function RouteComponent() {
  return <Quests />;
}
