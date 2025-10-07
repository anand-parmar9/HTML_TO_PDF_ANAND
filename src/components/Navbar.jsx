import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{ padding: "10px", background: "#282c34", color: "white" }}>
      {/* <Link to="/" style={{ margin: "10px", color: "white" }}>Home</Link>
      <Link to="/about" style={{ margin: "10px", color: "white" }}>About</Link>
      <Link to="/contact" style={{ margin: "10px", color: "white" }}>Contact</Link>
      <Link to="/users" style={{ margin: "10px", color: "white" }}>Users</Link>
      <Link to="/demo" style={{ margin: "10px", color: "white" }}>Demo</Link>
      <Link to="/add-bank" style={{ margin: "10px", color: "white" }}>Add Bank</Link> */}
      <Link to="/html" style={{ margin: "10px", color: "white" }}>HTML</Link>

    </nav>
  );
}
