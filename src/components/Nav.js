import { useState } from "react";

const Nav = () => {
  const [active, setActive] = useState("Home");

  const linkBase =
    "nav-link cursor-pointer transition-colors duration-300 ease-out";

  return (
    <nav className="hidden lg:flex">
      <ul className="flex items-center space-x-12 font-secondary">
        <li
          className={`${linkBase} ${
            active === "Home" ? "nav-link-active" : ""
          }`}
          onClick={() => setActive("Home")}
        >
          <a href="#hero">Home</a>
        </li>
        <li
          className={`${linkBase} ${
            active === "Company" ? "nav-link-active" : ""
          }`}
          onClick={() => setActive("Company")}
        >
          <a href="#company">Company</a>
        </li>
        <li
          className={`${linkBase} ${
            active === "Features" ? "nav-link-active" : ""
          }`}
          onClick={() => setActive("Features")}
        >
          <a href="#features">Features</a>
        </li>
        <li className="btn">
          <a href="#signup">Sign Up</a>
        </li>
      </ul>
    </nav>
  );
};

export default Nav;
