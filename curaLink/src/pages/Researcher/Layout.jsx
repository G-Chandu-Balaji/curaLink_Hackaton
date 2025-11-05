import React from "react";
import { NavLink, Outlet } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  FlaskConical,
  MessageSquare,
  Star,
  BookOpen,
} from "lucide-react";
import {
  ResearcherProvider,
  useResearcher,
} from "../../context/researcherContext";

function DashboardContent() {
  const { researcher, loading } = useResearcher();

  if (loading)
    return (
      <div className="flex justify-center items-center h-screen text-gray-500">
        Loading researcher data...
      </div>
    );

  if (!researcher)
    return (
      <div className="flex justify-center items-center h-screen text-gray-500">
        No researcher data found.
      </div>
    );

  const navItems = [
    {
      name: "Dashboard",
      path: "/researcher/dashboard",
      icon: <LayoutDashboard className="w-5 h-5" />,
    },
    {
      name: "My publications",
      path: "/researcher/publications",
      icon: <BookOpen className="w-5 h-5" />,
    },
    {
      name: "Collaborators",
      path: "/researcher/collaborators",
      icon: <Users className="w-5 h-5" />,
    },
    {
      name: "Clinical Trials",
      path: "/researcher/trials",
      icon: <FlaskConical className="w-5 h-5" />,
    },
    {
      name: "Forums",
      path: "/researcher/forums",
      icon: <MessageSquare className="w-5 h-5" />,
    },
    {
      name: "Favorites",
      path: "/researcher/favorites",
      icon: <Star className="w-5 h-5" />,
    },
  ];

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 shadow-sm p-5 flex flex-col">
        <div className="mb-10">
          <NavLink to="/">
            <h1 className="text-2xl font-bold text-indigo-700 tracking-tight">
              🧑‍🔬 ResearchHub
            </h1>
          </NavLink>
          <p className="text-sm text-gray-500 mt-1">
            Empowering Medical Research
          </p>
        </div>

        <nav className="space-y-2 flex-1">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-2.5 rounded-xl font-medium transition ${
                  isActive
                    ? "bg-indigo-100 text-indigo-700"
                    : "text-gray-700 hover:bg-gray-100"
                }`
              }
            >
              {item.icon}
              {item.name}
            </NavLink>
          ))}
        </nav>

        <div className="mt-auto pt-6 border-t border-gray-200">
          <p className="text-xs text-gray-500 text-center">
            © 2025 ResearchHub
          </p>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="p-4 bg-indigo-600 text-white font-semibold">
          Welcome, {researcher.name || "Researcher"}
        </header>

        <main className="flex-1 p-8 overflow-y-auto bg-gray-50">
          <Outlet context={{ researcher }} />
        </main>
      </div>
    </div>
  );
}

export default function ResearcherDashboardLayout() {
  return (
    <ResearcherProvider>
      <DashboardContent />
    </ResearcherProvider>
  );
}
