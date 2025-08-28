import React from "react";
import { Home, BarChart3, Users,  Brain , HeartHandshake } from "lucide-react";


const menu = [
  { id: "overview", label: "Dashboard", icon: Home },
  { id: "analytics", label: "Insights", icon: BarChart3 },
  { id: "mood", label: "Mood Tracker", icon: Brain },
  { id: "community", label: "Community", icon: Users },
  { id: "settings", label: "Settings", icon: HeartHandshake },
];

export default function Sidebar({ activePage, setActivePage }) {
  return (
    <div className="w-64 bg-gradient-to-b from-purple-800 to-purple-600 text-white flex flex-col">
      <div className="p-6 text-2xl font-bold">MindCare</div>
      <nav className="flex-1 space-y-2 px-4">
        {menu.map((item) => (
          <button
            key={item.id}
            onClick={() => setActivePage(item.id)}
            className={`flex items-center w-full px-4 py-3 rounded-xl text-left transition ${
              activePage === item.id
                ? "bg-purple-500 shadow-lg"
                : "hover:bg-purple-700/50"
            }`}
          >
            <item.icon className="w-5 h-5 mr-3" />
            {item.label}
          </button>
        ))}
      </nav>
    </div>
  );
}
