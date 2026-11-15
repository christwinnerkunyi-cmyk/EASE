
import { useState, useEffect } from "react";
import Navbar from "./Navbar.jsx";
import Sidebar from "./Sidebar.jsx";
import Dashboard from "./Dashboard.jsx";
import "./App.css"

function App() {
  const [sidebarOpen, setSidebarOpen] = useState( () => window.innerWidth > 900);

  function toggleSidebar() {
    setSidebarOpen(previousState => !previousState);
  }

  useEffect(() => {
  function handleResize() {
    setSidebarOpen(window.innerWidth > 900);
  }

  window.addEventListener("resize", handleResize);

  return () => {
    window.removeEventListener("resize", handleResize);
  };
}, []);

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
