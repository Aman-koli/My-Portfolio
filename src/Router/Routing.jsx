import { Routes, Route } from "react-router-dom";
import Home from "../Pages/Home";
import About from "../Pages/About";
import Contact from "../Pages/Contact";
import Hobbies from "../Pages/Hobbies";
import Project from "../Pages/Project";

function Routing() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/hobbies" element={<Hobbies />} />
      <Route path="/project" element={<Project />} />
    </Routes>
  );
}

export default Routing;