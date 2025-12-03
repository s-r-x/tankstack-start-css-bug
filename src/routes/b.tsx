import B from "@/pages/b";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/b")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div>
      <B />
    </div>
  );
}
