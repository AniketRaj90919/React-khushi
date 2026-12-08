import Header from "../Component/Header";
import Sidebar from "../Component/Sidebar";
import HelpSupportMain from "../Component/Help&SupportMain";
import "../CSS/Help&Support.css";

function HelpSupport() {
  return (
    <div className="help-support-page">
      <Header />
      <Sidebar />
      <HelpSupportMain />
    </div>
  );
}

export default HelpSupport;

