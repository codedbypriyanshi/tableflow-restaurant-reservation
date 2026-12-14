import React from "react";
import { Link, useHistory } from "react-router-dom";

import "./Navbar.css";

const NavBar = () => {
  const history = useHistory();
  return (
    <nav className="navbar py-2">
      <div className="container-lg d-flex justify-content-between align-items-center">
        <Link
          className="navbar-brand d-flex align-items-center fw-bold text-white"
          to="/"
        >
          <i className="bi bi-calendar2-check fs-4 me-2" />
          <span className="fs-4">TableFlow</span>
          <p hidden>periodic tables</p>
        </Link>
        <button
          className="btn btn-light"
          onClick={() => history.push("/search")}
        >
          <i className="bi bi-search me-2"></i>Find Reservation
        </button>
      </div>
    </nav>
  );
};

export default NavBar;