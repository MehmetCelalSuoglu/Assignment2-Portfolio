import React from "react";
import { Routes, Route } from "react-router-dom";

import Home from "./components/Home.jsx";
import About from "./src/About.jsx";
import Education from "./src/education.jsx";
import Project from "./src/project.jsx";
import Services from "./src/services.jsx";
import Contact from "./src/contact.jsx";
import Layout from "./components/Layout.jsx";

const MainRouter = () => {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/education" element={<Education />} />
        <Route path="/project" element={<Project />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
      </Route>
    </Routes>
  );
};

export default MainRouter;
