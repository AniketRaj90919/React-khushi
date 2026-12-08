import Header from "../Component/Header";
import Sidebar from "../Component/Sidebar";
import SecurityMain from "../Component/SecurityMain";

import "../CSS/Security.css";

function Security() {
  return (
    <div className="security-page">

      <Header />

      <Sidebar />

      <SecurityMain />

    </div>
  );
}

export default Security;