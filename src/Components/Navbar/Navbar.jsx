import React from "react";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <>
      <nav className="navbar navbar-expand-lg sticky-top end-0 start-0 ">
        <div className="container d-flex flex-wrap justify-content-between py-4 ">
          <NavLink to={'/'} className="text-uppercase text-decoration-none fs-2 text-white fw-bolder">start framework</NavLink>

            <ul className="navbar-nav ">
              <li className="nav-item px-3 ">
                <NavLink  className=" text-uppercase text-decoration-none fs-6 text-white fw-bolder" to={"about"}>About</NavLink>
              </li>
              <li className="nav-item px-3 ">
                <NavLink className="text-uppercase text-decoration-none fs-6 text-white fw-bolder" to={"portfolio"}>Portfolio</NavLink>
              </li>
              <li className="nav-item px-3 ">
                <NavLink className="text-uppercase text-decoration-none fs-6 text-white fw-bolder" to={"contact"}>contact</NavLink>
              </li>
            </ul>

        </div>
      </nav>
    </>
  );
}
