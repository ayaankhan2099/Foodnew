import React, { Children } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from "./screen/auth/Login";
import Home from "./screen/UI/Home";
import Signup from "./screen/auth/Signup";
import Contact from "./screen/Contect/Contact";
import NotFound from "./Components/NotFound";
import ProtectedRoute from "./Components/Protected";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Signup />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/Home" element={<Home />} />
        <Route path="/Contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;