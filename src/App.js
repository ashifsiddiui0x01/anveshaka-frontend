import React from "react";
import {
  BrowserRouter as Router,
  Route,
  Routes,
} from "react-router-dom";

// import Dashboard from "./components/Dashboard";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
const App = () => {
  

  return (
    <>
      <Navbar/>
      <Sidebar />
      <Routes>

        {/* <Route
          path="/dashboard"
          element={<Dashboard/>} />
      */}
       
      </Routes>
    </>
  );
};

const AppWrapper = () => (
  <Router>
    <App />
  </Router>
);

export default AppWrapper;
