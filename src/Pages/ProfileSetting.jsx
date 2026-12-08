import Header from "../Component/Header";
import Sidebar from "../Component/Sidebar";
import ProfileMain from "../Component/ProfileMain";

import "../CSS/ProfileSetting.css";

function Profile() {
  return (
    <div className="profile-page">

      <Header />

      <Sidebar />

      <ProfileMain />

    </div>
  );
}

export default Profile;