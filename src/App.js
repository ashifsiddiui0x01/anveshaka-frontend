import React from "react";
import {
  BrowserRouter as Router,
  Route,
  Routes,
  Navigate,
  Outlet,
  useLocation,
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Home from "./components/Home";
import Login from "./components/Login";
import Signup from "./components/Signup";
import Help from "./components/Help";
import ProfileCard from "./components/ProfileCard";
import FAQ from "./components/Faq";
import ComingSoon from "./components/ComingSoon";
import Error404 from "./components/Error";
import UnderMaintenance from "./components/UnderMaintainance";
import Trackers from "./components/Trackers";
import WhatsappTrackers from "./components/WhatsappTrackers";
import InstagramTrackers from "./components/InstagramTrackers";
import MessangerTrackers from "./components/MessangerTrackers";
import TelegramTrackers from "./components/TelegramTrackers";
import SignalTrackers from "./components/SignalTrackers";
import Cdr from "./components/Cdr";
import Ipdr from "./components/Ipdr";
import Camtrace from "./components/Camtrace";

const isAuthenticated = () => {

  return localStorage.getItem("authToken") ? true : false;
};
const ProtectedRoute = () => {
  const location = useLocation();

  return isAuthenticated() ? (
    <Outlet />
  ) : (
    <Navigate to="/" replace state={{ from: location }} />
  );
};

const AppLayout = ({ children }) => {
  const location = useLocation();
  const hideSidebarAndNavbar =
    location.pathname === "/" || location.pathname === "/signup";

  return (
    <>
      {!hideSidebarAndNavbar && <Navbar />}
      {!hideSidebarAndNavbar && <Sidebar />}
      {children}
    </>
  );
};

const App = () => {
  return (
    <AppLayout>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        <Route element={<ProtectedRoute />}>
          <Route path="/home" element={<Home />} />
        </Route>
        <Route element={<ProtectedRoute />}>
          <Route path="/help" element={<Help />} />
        </Route>
        <Route element={<ProtectedRoute />}>
          <Route path="/profile" element={<ProfileCard />} />
        </Route>
        <Route element={<ProtectedRoute />}>
          <Route path="/faq" element={<FAQ />} />
        </Route>
        <Route element={<ProtectedRoute />}>
          <Route path="/coming" element={<ComingSoon/>} />
        </Route>
        <Route element={<ProtectedRoute />}>
          <Route path="/maintainance" element={<UnderMaintenance/>} />
        </Route>
        <Route element={<ProtectedRoute />}>
          <Route path="/trackers" element={<Trackers/>} />
        </Route>
        <Route element={<ProtectedRoute />}>
          <Route path="/whatsapp-tracker" element={<WhatsappTrackers/>} />
        </Route>
        <Route element={<ProtectedRoute />}>
          <Route path="/instagram-tracker" element={<InstagramTrackers/>} />
        </Route>
        <Route element={<ProtectedRoute />}>
          <Route path="/messenger-tracker" element={<MessangerTrackers/>} />
        </Route>
        <Route element={<ProtectedRoute />}>
          <Route path="/telegram-tracker" element={<TelegramTrackers/>} />
        </Route>
        <Route element={<ProtectedRoute />}>
          <Route path="/signal-tracker" element={<SignalTrackers/>} />
        </Route>
        <Route element={<ProtectedRoute />}>
          <Route path="/cdr" element={<Cdr/>} />
        </Route>
        <Route element={<ProtectedRoute />}>
          <Route path="/ipdr" element={<Ipdr/>} />
        </Route>
        <Route element={<ProtectedRoute />}>
          <Route path="/camtrace" element={<Camtrace/>} />
        </Route>
        <Route element={<ProtectedRoute />}>
          <Route path="*" element={<Error404/>} />
        </Route>
     
      </Routes>
    </AppLayout>
  );
};

const AppWrapper = () => (
  <Router>
    <App />
  </Router>
);

export default AppWrapper;
