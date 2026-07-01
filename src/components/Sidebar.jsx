import { Film, LayoutDashboard, Calendar, LayoutGrid, BarChart2, Table } from "lucide-react";

const navItems = [
  { name: "Dashboard", icon: <LayoutDashboard size={18} />, path: "dashboard" },
  { name: "Calendar", icon: <Calendar size={18} />, path: "calendar" },
 { name: "Kanban", icon: <LayoutGrid size={18} />, path: "kanban" },
  { name: "Analytics", icon: <BarChart2 size={18} />, path: "analytics" },
  { name: "Movies", icon: <Table size={18} />, path: "movies" },
];

const Sidebar = ({ activePage, setActivePage }) => {
  return (
    <div className="w-64 h-screen bg-gray-900 text-white flex flex-col fixed left-0 top-0 z-50">
      <div className="flex items-center gap-2 p-6 border-b border-gray-700">
        <Film size={24} className="text-purple-400" />
        <span className="text-xl font-bold text-purple-400">CineAdmin</span>
      </div>
      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => (
          <button
            key={item.path}
            onClick={() => setActivePage(item.path)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all text-sm font-medium
              ${activePage === item.path
                ? "bg-purple-600 text-white"
                : "text-gray-400 hover:bg-gray-800 hover:text-white"
              }`}
          >
            {item.icon}
            {item.name}
          </button>
        ))}
      </nav>
      <div className="p-4 border-t border-gray-700 text-xs text-gray-500 text-center">
        CineAdmin v1.0 © 2026
      </div>
    </div>
  );
};

export default Sidebar;