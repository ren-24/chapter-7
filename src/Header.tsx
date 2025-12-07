import { Link } from "react-router-dom";
import classes from "./Home.module.css";

export const Header = () => {
  return (
    <header className={classes.header}>
      <Link to="/">Blog</Link>
      <Link to="/inquiry">お問い合わせ</Link>
    </header>
  )
}