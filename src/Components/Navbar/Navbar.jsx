import React, { useContext } from "react";
import { FaShoppingCart } from "react-icons/fa";
import "./Navbar.css";
import { Link } from "react-router-dom";
import { ShopContext } from "../ShopContext/ShopContext";



const Navbar = () => {
  const {quantity} = useContext(ShopContext)
  return (
    <div>
      <div className="navbar">
        <div className="link">
          <ul>
            <li>HOME</li>
            <li>CLOTHES</li>
          </ul>
        </div>
        <div className="logo">
          <h2>CIARA COLLECTIONS</h2>
        </div>
        <Link to="/cart">
          <div className="nav_icon_wrapper">
            <FaShoppingCart className="nav_icon" />
            <p className="nav_qty">{quantity}</p>
          </div>
        </Link>
      </div>
    </div>
  );
};

export default Navbar;
