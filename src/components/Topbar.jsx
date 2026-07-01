import { Sun, Moon, Bell, Search, User } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

const Topbar = ({ activePage }) => {
  const { darkMode, toggleTheme } = useTheme();

  return (
    <div className="fixed top-0 left-64 right-0 h-16 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between px-6 z-40">
      <h1 className="text-lg font-semibold capitalize text-gray-800 dark:text-white">
        {activePage}
      </h1>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 bg-gray-100 dark:bg-gray-700 rounded-lg px-3 py-2">
          <Search size={16} className="text-gray-500 dark:text-gray-400" />
          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent text-sm outline-none text-gray-700 dark:text-gray-200 w-40"
          />
        </div>
        <button onClick={toggleTheme} className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300">
          {darkMode ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        <button className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300 relative">
          <Bell size={18} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
        <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center">
          <User size={16} className="text-white" />
        </div>
      </div>
    </div>
  );
};

export default Topbar;