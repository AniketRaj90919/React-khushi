
import Header from "../Component/Header";
import Sidebar from "../Component/Sidebar";
import NotificationMain from "../Component/NotificationMain";
import "../CSS/Notification.css";

function Notification() {
  return (
    <div className="notification-page">
      <Header />
      <Sidebar />
      <NotificationMain />
    </div>
  );
}

export default Notification;

