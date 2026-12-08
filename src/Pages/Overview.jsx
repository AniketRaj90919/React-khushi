import Header from "../Component/Header";
import Sidebar from "../Component/Sidebar";
import OverviewMain from "../Component/OverviewMain"

import "../CSS/Overview.css";

function Overview() {
  return (
    <div className="overview-page">

      <Header />

      <Sidebar />

      

          
          <OverviewMain/>

         

    </div>
  );
}

export default Overview;