import DashboardLayout from "./components/layout/dashboardLayout";
import MarketHeader from "./components/market/MarketHeader";
import CoinCard from "./components/market/CoinCard";

function App() {
  return (
    <DashboardLayout>
      <MarketHeader />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <CoinCard />
        <CoinCard />
        <CoinCard />
      </div>
    </DashboardLayout>
  );
}

export default App;
