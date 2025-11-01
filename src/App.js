import './App.css';
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./Component/HomePage/Home.jsx";
import SignIn from './Component/LoginPage/SignIn.jsx';
import SignUp from './Component/LoginPage/SignUp.jsx';
import NavBar from './Component/NavBar/NavBar.jsx';
import Footer from './Footer/Footer.jsx';
function App() {
  return (
    <div className="App">
      <Router>
        <NavBar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/SignIn" element={<SignIn />} />
          <Route path="/SignUp" element={<SignUp />} />
        </Routes>
        <Footer />
      </Router>
    </div>
  );
}

export default App;
