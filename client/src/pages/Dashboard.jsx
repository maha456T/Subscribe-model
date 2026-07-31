import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import StatCard from "../components/StatCard";

function Dashboard() {
  return (
    <div className="container">
      <Sidebar />

      <div className="content">
        <Navbar />

        <div className="main">
          <h1>Dashboard</h1>

          <p>Welcome to Subscription Management System</p>

          <div className="cards">

    <StatCard
        title="Total Clients"
        value="25"
    />

    <StatCard
        title="Active Plans"
        value="18"
    />

    <StatCard
        title="Today's Sessions"
        value="12"
    />

    <StatCard
        title="Pending Payments"
        value="14,500"
    />

    </div>
        </div>
      </div>
    </div>

  );
}

export default Dashboard;