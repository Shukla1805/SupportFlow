import "./App.css";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import Dashboard from "./components/Dashboard";

function App() {
  return (
    <div className="app-layout">
      {/* Sidebar */}
      <Sidebar />

      {/* Main content */}
      <main className="main-content">
        {/* Topbar */}
        <Topbar />

        {/* Dashboard */}
        <Dashboard />
      </main>
    </div>
  );
}

export default App;
