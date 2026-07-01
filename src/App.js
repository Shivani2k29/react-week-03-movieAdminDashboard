import { useState } from "react";
import { ThemeProvider } from "./context/ThemeContext";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import Dashboard from "./pages/Dashboard";
import CalendarPage from "./pages/Calendar";
import Kanban from "./pages/Kanban";
import Analytics from "./pages/Analytics";
import Movies from "./pages/Movies";

const App = () => {
  const [activePage, setActivePage] = useState("dashboard");

  const renderPage = () => {
    switch (activePage) {
      case "dashboard": return <Dashboard />;
      case "calendar": return <CalendarPage />;
      case "kanban": return <Kanban />;
      case "analytics": return <Analytics />;
      case "movies": return <Movies />;
      default: return <Dashboard />;
    }
  };

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-gray-100 dark:bg-gray-900">
        <Sidebar activePage={activePage} setActivePage={setActivePage} />
        <div className="ml-64">
          <Topbar activePage={activePage} />
          <main className="pt-24 px-6 pb-6">
            {renderPage()}
          </main>
        </div>
      </div>
    </ThemeProvider>
  );
};

export default App;
