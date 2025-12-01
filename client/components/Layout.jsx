import React from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import Logo from "../src/assets/LogoMCS.jpeg";

export default function Layout() {
  const location = useLocation();

  const isActive = (path) => (location.pathname === path ? "active-link" : "");

  return (
    <div className="layoutWrapper">
      <header>
        <div className="logoArea">
          <img src={Logo} alt="logo" />
          <h2>Mehmet Celal Suoglu Portfolio</h2>
        </div>

        <nav>
          <Link className={isActive("/")} to="/">Home</Link>
          <Link className={isActive("/about")} to="/about">About</Link>
          <Link className={isActive("/education")} to="/education">Education</Link>
          <Link className={isActive("/project")} to="/project">Projects</Link>
          <Link className={isActive("/services")} to="/services">Services</Link>
          <Link className={isActive("/contact")} to="/contact">Contact</Link>
        </nav>
      </header>

      <main className="content">
        <Outlet />
      </main>

      <footer className="footer">
        <p>Copyright © Mehmet Celal Suoglu, 301442929, COMP229, 2025</p>
      </footer>
    </div>
  );
}