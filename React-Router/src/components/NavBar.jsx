import React from "react";
import { Link, NavLink } from "react-router-dom";

const NavBar = () => {
  return (
    <div className="container">
      <NavLink to={"/"} className="navBtn">
        Home
      </NavLink>
      <NavLink to={"/about"} className="navBtn">
        About
      </NavLink>
      <NavLink to={"/contacts"} className="navBtn">
        Contact
      </NavLink>
      <NavLink to={"/products"} className="navBtn">
        Products
      </NavLink>
      <NavLink to={"/jobs"} className="navBtn">
        Jobs
      </NavLink>
    </div>
  );
};

export default NavBar;
