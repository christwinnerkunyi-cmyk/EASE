
import { useState } from "react";
import Navbar from "./Navbar.jsx";
import Sidebar from "./Sidebar.jsx";
import Dashboard from "./Dashboard.jsx";
import "./App.css"

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  function toggleSidebar() {
    setSidebarOpen(previousState => !previousState);
  }

  return (
    <div className="app">
      <Navbar onMenuClick={toggleSidebar} />

      <div className="app-body">
        {sidebarOpen && <Sidebar />}

      <div className="main-content">
        <Dashboard/>
      </div>

      </div>

    </div>
  );
}

export default App;
