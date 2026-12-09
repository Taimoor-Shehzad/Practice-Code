import React from "react";
import { Link } from "react-router-dom";

const NavBar = () => {
  return (
    <div className="container">
      <Link to={"/"} className="navBtn">
        Home
      </Link>
      <Link to={"/about"} className="navBtn">
        About
      </Link>
      <Link to={"/contacts"} className="navBtn">
        Contact
      </Link>
      <Link to={"/products"} className="navBtn">
        Products
      </Link>
    </div>
  );
};

export default NavBar;
