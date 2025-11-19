import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "./components/layout/Sidebar";
import TopNav from "./components/layout/TopNav";
import Dashboard from "./pages/Dashboard";
import Timesheet from "./pages/Timesheet";
import Approvals from "./pages/Approvals";
import Projects from "./pages/Projects";
import ProjectDetail from "./pages/ProjectDetail";
import Clients from "./pages/Clients";
import Contacts from "./pages/Contacts";
import Employees from "./pages/Employees";
import Reports from "./pages/Reports";
import Roles from "./pages/admin/Roles";
import Users from "./pages/admin/Users";
import Lookups from "./pages/admin/Lookups";

function App() {
  return (
    <div className="App bg-[#F8F9FB] min-h-screen">
      <BrowserRouter>
        <Sidebar />
        <TopNav />
        <main className="ml-16 mt-16">
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/timesheet" element={<Timesheet />} />
            <Route path="/approvals" element={<Approvals />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:id" element={<ProjectDetail />} />
            <Route path="/clients" element={<Clients />} />
            <Route path="/contacts" element={<Contacts />} />
            <Route path="/employees" element={<Employees />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/admin/roles" element={<Roles />} />
            <Route path="/admin/users" element={<Users />} />
            <Route path="/admin/lookups" element={<Lookups />} />
          </Routes>
        </main>
      </BrowserRouter>
    </div>
  );
}

export default App;
