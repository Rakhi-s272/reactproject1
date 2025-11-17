import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import Home from "./assets/Home";
import About from "./assets/About";
import Contact from "./assets/Contact";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css"; 
import React from "react";
import Footer from "./footer";
// import 'mdb-react-ui-kit/dist/css/mdb.min.css';

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <Navbar />
        <div className="content-wrap">
          <Routes>
            <Route path="/" element={<Home/>} />
            <Route path="/Home" element={<Home/>} />
            <Route path="/About" element={<About/>} />
            <Route path="/Contact" element={<Contact/>} />
          </Routes>
        </div>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
