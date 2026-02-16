import React from "react";
import { NavLink } from "react-router-dom";
import Logo from "../logo/logo";

const Nav = () => {
  return (
    <nav  className="flex justify-between p-4 gap-3 text-3xl" >

        <div className="logo">
            <Logo/>
        </div>


    <div className="flex justify-center gap-5">
    <NavLink to="/" 
      className={({ isActive }) => isActive && "text-[#9BC264] text-4xl transition-all duration-500 ease-in-out"}
      >
        Home
      </NavLink>


      <NavLink to="/browsejob"  className={({ isActive }) => isActive && "text-[#9BC264] text-4xl transition-all duration-500 ease-in-out"}>
        BrowserJob
      </NavLink>

      <NavLink to="/contact" className={({ isActive }) => isActive && "text-[#9BC264] text-4xl transition-all duration-500 ease-in-out"}>
        Contact
      </NavLink>

      <NavLink to="/blog" className={({ isActive }) => isActive && "text-[#9BC264] text-4xl transition-all duration-500 ease-in-out"}>
        Blog
      </NavLink>
    </div>

    <div className="btns flex justify-center items-center gap-3">
        <button className="text-xl">log in</button>
        <button className="w-[150px] h-[60px] rounded bg-[#9BC264]">post a job</button>
    </div>

    </nav>
  );
};

export default Nav;
