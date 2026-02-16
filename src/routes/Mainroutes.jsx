import React from "react";
import { Routes, Route, } from "react-router-dom";
import Home from "../pages/Home";
import JobBrowser from "../pages/JobBrowser";
import Blog from "../pages/Blog";
import Contact from "../pages/Contact";

const Mainroutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home/>} />
      <Route path="/browsejob" element={<JobBrowser/>} />
      <Route path="/blog" element={<Blog/>} />
      <Route path="/contact" element={<Contact/>} />
    </Routes>
  );
};

export default Mainroutes;
