import Navbar from "../Component/Navbar";
import Main from "../Component/Main";
import About from "../Component/About";
import Include from "../Component/Include";
import Footer from "../Component/Footer";

import "../CSS/Landing.css";

function Landing() {
  return (
    <div className="landing">
      <div className="navbar-section">
         <Navbar />
      </div>
      
    <div className="Main-section">
      <Main />
    </div>

    <div className="About-section">
       <About/>
    </div>
    
    <div className="Include-section">
      <Include/>
    </div>

    <div className="Footer-section">
      <Footer/>
    </div>

    </div>
  );
}

export default Landing;