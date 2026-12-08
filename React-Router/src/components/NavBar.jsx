import React from "react";
import { Link } from "react-router-dom";

const NavBar = () => {
  return (
    <div>
      <ul>
        <Link to={"/"}>
          {" "}
          <li>Home</li>
        </Link>
        <Link to={"/about"}>
          <li>About</li>{" "}
        </Link>
        <Link to={"/contacts"}>
          {" "}
          <li>Contact</li>
        </Link>
        <Link to={"/products"}>
          <li>Products</li>{" "}
        </Link>
      </ul>
    </div>
  );
};

export default NavBar;
