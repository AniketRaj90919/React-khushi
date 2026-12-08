import { FaBell, FaLock } from "react-icons/fa";

import {
  FiMail,
  FiClipboard,
  FiCheckSquare
} from "react-icons/fi";
function NotificationMain() {
  return (
    <main className="notification-content">
      <div className="notification-box">
        <h2>Notifications</h2>

        <h3 className="notification-subtitle">
           <FaBell className="notification-icon" />
                     Notification Preferences
                </h3>

        <p className="notification-description">
          Manage how and when you receive notifications about your account activity.
        </p>

        <div className="notification-options">
          <div className="notification-option">
            <FiMail className="notification-icon" />
            <h4>Email Notifications</h4>
            <p>Receive important updates via email</p>

            <label>
              <input type="checkbox" defaultChecked />
              Enable email notifications
            </label>
          </div>

          <div className="notification-option">
            <FaLock className="notification-icon" />
            <h4>Security Alerts</h4>
            <p>Get notified about security changes</p>

            <label>
              <input type="checkbox" defaultChecked />
              Enable security alerts
            </label>
          </div>
        </div>

        <h3 className="recent-activity-title">
             <FiClipboard className="notification-icon" />
              Recent Activity
       </h3>

        <div className="recent-activity-card">
        <FiCheckSquare className="notification-icon" />
          <h4>Profile Updated</h4>
          <p>Your profile information was successfully updated</p>
          <small>Today</small>
        </div>
      </div>
    </main>
  );
}

export default NotificationMain;
