import { Link, NavLink } from "react-router";
import { FaBasketShopping } from "react-icons/fa6";
import { FaMagnifyingGlass } from "react-icons/fa6";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function Navbar() {
  const { totalItems } = useContext(CartContext);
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
        {totalItems !== 0 && <span className="total-items">{totalItems}</span>}
      </NavLink>
    </nav>
  );
}
