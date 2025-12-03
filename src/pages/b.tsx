import { Link } from "@tanstack/react-router";
import cls from "./b.module.scss";
import RedSquare from "@/components/red-square";
export default function B() {
  return (
    <div className={cls.root}>
      <h1>Page b</h1>
      <RedSquare />
      <Link to="/a">link to a</Link>
    </div>
  );
}
