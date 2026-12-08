import Button from "./Button";
import "../CSS/Navbar.css";
import { useNavigate } from "react-router-dom";

function Navbar() {  
 function handleclick(){

   document.getElementById("about").scrollIntoView({
      behavior: "smooth"
    });

 }
 function handleServicesClick() {
  document.getElementById("services").scrollIntoView({
    behavior: "smooth"
  });
}
function handleThemeClick() {
  alert("This feature is not available yet!");
}
function handleLoginClick() {
  navigate("/signin");
}

const navigate = useNavigate();

function handleSignupClick() {
  navigate("/signup");
}

  return (
    <header className="navbar">

      <h2>WebTech Practice</h2>

      <div className="nav-buttons">
        <Button text="About" onclick ={handleclick}  />
        <Button text="Services" onclick={handleServicesClick} />
        <Button text="Theme" onclick={handleThemeClick} />
        <Button text="Login" onclick={handleLoginClick} />
        <Button text="Sign Up" onclick={handleSignupClick} />
      </div>

    </header>
  );
}

export default Navbar;