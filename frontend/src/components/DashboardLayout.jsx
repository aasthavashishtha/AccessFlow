import Navbar from "./Navbar";

const DashboardLayout = ({ title, subtitle, children }) => {
  return (
    <div className="dashboard-layout">
      <Navbar />

      <main className="dashboard-content">
        <div className="dashboard-heading">
          <h1>{title}</h1>
          <p>{subtitle || "Welcome to your AccessFlow workspace."}</p>
        </div>

        {children}
      </main>
    </div>
  );
};

export default DashboardLayout;
