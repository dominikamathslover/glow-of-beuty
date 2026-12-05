import { Link, NavLink } from "react-router";
import { FaBasketShopping } from "react-icons/fa6";
import { FaMagnifyingGlass } from "react-icons/fa6";

export default function Navbar() {
  return (
    <nav className="nav-top ">
      <Link className="nav-logo glitter-text nav-link" to="/">
        Glow of beauty
      </Link>

      <NavLink className="nav-link" to="/shop">
        <FaMagnifyingGlass />
      </NavLink>
      <NavLink className="nav-link" to="/cart">
        <FaBasketShopping />
      </NavLink>
    </nav>
  );
}
