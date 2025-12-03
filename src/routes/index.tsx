import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/")({ component: App });

function App() {
  return (
    <div>
      <Link to="/a">a</Link>
      <Link to="/b">b</Link>
    </div>
  );
}
