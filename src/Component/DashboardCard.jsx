
import "../CSS/DashboardCard.css";

function DashboardCard() {
  return (
    <section className="dashboard-cards">

      <div className="dashboard-card">
        <h3>Theme</h3>
        <p>dark/light mode persisted across all pages</p>

        <div className="card-progress">
          <div className="card-progress-fill"></div>
        </div>
      </div>

      <div className="dashboard-card">
        <h3>Authentication</h3>
        <p>Secure session stored in browser storage</p>

        <div className="card-progress">
          <div className="card-progress-fill"></div>
        </div>
      </div>

      <div className="dashboard-card">
        <h3>Profile</h3>
        <p>25% profile completed (1/5) fields</p>

        <div className="card-progress">
          <div className="card-progress-fill"></div>
        </div>
      </div>

      <div className="dashboard-card">
        <h3>Security</h3>
        <p>password protection and account security</p>

        <div className="card-progress">
          <div className="card-progress-fill"></div>
        </div>
      </div>

    </section>
  );
}

export default DashboardCard;