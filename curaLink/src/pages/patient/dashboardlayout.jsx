import React from "react";
import { NavLink, Outlet } from "react-router-dom";
import {
  Home,
  Users,
  FlaskConical,
  BookOpen,
  MessageCircle,
  Star,
  User,
} from "lucide-react";
import { usePatient, PatientProvider } from "../../context/patientContext";

function DashboardContent() {
  const { patient, loading } = usePatient();
  console.log("patient", patient);
  if (loading)
    return (
      <div className="flex justify-center items-center h-screen text-gray-500">
        Loading patient data...
      </div>
    );

  if (!patient)
    return (
      <div className="flex justify-center items-center h-screen text-gray-500">
        No patient data found.
      </div>
    );

  const navItems = [
    { path: "/patient/dashboard", label: "Dashboard", icon: Home },
    { path: "/patient/dashboard/experts", label: "Experts", icon: Users },
    {
      path: "/patient/dashboard/trials",
      label: "Clinical Trials",
      icon: FlaskConical,
    },
    {
      path: "/patient/dashboard/publications",
      label: "Publications",
      icon: BookOpen,
    },
    { path: "/patient/dashboard/forums", label: "Forums", icon: MessageCircle },
    { path: "/patient/dashboard/favorites", label: "Favorites", icon: Star },
    { path: "/patient/dashboard/profile", label: "Profile", icon: User },
  ];

  return (
    <div className="min-h-screen flex bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 p-6">
        <NavLink to="/">
          <h1 className="text-xl font-bold text-indigo-600 mb-6">CuraLink</h1>
        </NavLink>

        <nav className="space-y-2">
          {navItems.map(({ path, label, icon: Icon }) => (
            <NavLink
              key={path}
              to={path}
              end
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition ${
                  isActive
                    ? "bg-indigo-50 text-indigo-600"
                    : "text-gray-700 hover:bg-gray-100"
                }`
              }
            >
              <Icon className="w-4 h-4" />
              {label}
            </NavLink>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="p-4 bg-indigo-600 text-white font-semibold">
          Welcome, {patient.name || "Patient"}
        </header>

        {/* Outlet for nested pages */}
        <main className="flex-1 p-8 overflow-y-auto bg-gray-50">
          <Outlet context={{ patient }} />
        </main>
      </div>
    </div>
  );
}

export default function PatientDashboardLayout() {
  return (
    <PatientProvider>
      <DashboardContent />
    </PatientProvider>
  );
}
