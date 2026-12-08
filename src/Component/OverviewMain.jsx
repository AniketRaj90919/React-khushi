import DashboardCard from "./DashboardCard";

function OverviewMain(){
    return(
        <main className="overview-content">

        <div className="overview-box">

          <section className="welcome-section">
            <h2>Welcome Back, Demo User</h2>

            <p>
              Manage your profile setting and account preference.
              Your data is securely stored in your browser's localStorage.
            </p>
          </section>

          <DashboardCard />

          <section className="quick-action">

            <h2>Quick Actions</h2>

            <div className="action-cards">

              <div className="action-card">
                <h3>Edit Profile</h3>
                <p>Update your personal information</p>
              </div>

              <div className="action-card">
                <h3>Change Password</h3>
                <p>Update your account security</p>
              </div>

            </div>

          </section>

        </div>

      </main>
    );
}
export default OverviewMain;