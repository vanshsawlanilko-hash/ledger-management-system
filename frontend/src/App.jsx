import { useState } from "react";
import "./App.css";
import Dashboard from "./components/Dashboard";
import Customers from "./components/Customers";
import Expenses from "./components/Expenses";

const TABS = [
  { key: "dashboard", label: "Dashboard" },
  { key: "customers", label: "Customers" },
  { key: "expenses", label: "Expenses" }
];

function App() {
  const [activeTab, setActiveTab] = useState("dashboard");

  return (
    <div className="app-shell">
      <header className="app-header">
        <h1 className="app-title">हिsaab</h1>
        <nav className="app-nav">
          {TABS.map((tab) => (
            <button
              key={tab.key}
              className={
                activeTab === tab.key ? "nav-link active" : "nav-link"
              }
              onClick={() => setActiveTab(tab.key)}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </header>

      <main className="app-main">
        {activeTab === "dashboard" && <Dashboard />}
        {activeTab === "customers" && <Customers />}
        {activeTab === "expenses" && <Expenses />}
      </main>
    </div>
  );
}

export default App;
