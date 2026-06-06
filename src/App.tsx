import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login/Login";
import MainLayout from "./components/layout/MainLayout";
import Dashboard from "./pages/Dashboard/Dashboard";
import Devices from "./pages/Devices/Devices";
import WorkOrders from "./pages/WorkOrders/WorkOrders";
import Trading from "./pages/Trading/Trading";
import Finance from "./pages/Finance/Finance";
import Management from "./pages/Management/Management";
import Messages from "./pages/Messages/Messages";
import Inspection from "./pages/Inspection/Inspection";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="devices" element={<Devices />} />
          <Route path="inspection" element={<Inspection />} />
          <Route path="workorders" element={<WorkOrders />} />
          <Route path="trading" element={<Trading />} />
          <Route path="finance" element={<Finance />} />
          <Route path="management" element={<Management />} />
          <Route path="messages" element={<Messages />} />
        </Route>
      </Routes>
    </Router>
  );
}
