import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import About from "../pages/About";
import Contact from "../pages/Contact";
import UserList from "../pages/UserList";
import Demo from "../pages/Demo";
import AddBank from "../pages/AddBank";
import Html from "../pages/Html";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/users" element={<UserList />} />
      <Route path="/demo" element={<Demo />} />
      <Route path="/add-bank" element={<AddBank />} />
      <Route path="/html" element={<Html />} />
    </Routes>
  );
}
