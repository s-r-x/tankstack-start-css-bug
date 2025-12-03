import { Link } from "@tanstack/react-router";
import cls from "./a.module.scss";
import RedSquare from "@/components/red-square";
export default function A() {
  return (
    <div className={cls.root}>
      <h1>Page a</h1>
      <RedSquare />
      <Link to="/b">link to b</Link>
    </div>
  );
}
