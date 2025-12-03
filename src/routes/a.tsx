import A from "@/pages/a";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/a")({
  component: RouteComponent,
});

function RouteComponent() {
  return <A />;
}
