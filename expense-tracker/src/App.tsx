import "./App.css";
import Header from "./components/header";
import Dashboard from "./components/Dasboard";
import SummaryCards from "./components/SummaryCard.tsx";
import RecentTransactions from "./components/RecentTransactions.tsx"

function App() {
  return (
    <div>

      <Header />
      <Dashboard />
    </div>
  );
}

export default App;