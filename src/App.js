import React from "react";
import { BrowserRouter as Router, Route, Routes, Link } from "react-router-dom";
import AddSchools from "./pages/AddSchools";
import ShowSchools from "./pages/ShowSchools";
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  const brandStyle = {
    fontFamily: "'Pacifico', cursive",
    fontSize: "1.8rem",
    color: "yellow",
    textShadow: "2px 2px 4px rgba(0,0,0,0.4)",
  };

  return (
    <Router>
    
      <nav className="navbar navbar-dark nav-tabs bg-success px-4 sticky-top d-flex justify-content-between">
        <Link className="navbar-brand" to="/" style={brandStyle}>
          SchoolApp
        </Link>
        <div className="d-flex">
          <Link className="nav-link text-white mx-2 " to="/">Add School</Link>
          <Link className="nav-link text-white mx-2" to="/schools">Show Schools</Link>
        </div>
      </nav>

      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<AddSchools />} />
          <Route path="/schools" element={<ShowSchools />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
