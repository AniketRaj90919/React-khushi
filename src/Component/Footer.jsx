import Button from "./Button";
import "../CSS/Footer.css";
import { useNavigate } from "react-router-dom";

function Footer() {
  const navigate = useNavigate();

  const handleAboutClick = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleServicesClick = () => {
    document.getElementById("services")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleThemeClick = () => alert("This feature is not available yet!");
  const handleLoginClick = () => navigate("/signin");
  const handleSignupClick = () => navigate("/signup");

  return (
    <footer className="footer">

      <p>© 2025 WebTech Practice. Built for learning and growth.</p>

      <div className="footer-buttons">
        <Button text="About" onclick={() => handleAboutClick()} />
        <Button text="Services"onclick={() => handleServicesClick()} />
        <Button text="Theme"  onclick={() => handleThemeClick()}/>
        <Button text="Login"  onclick={() => handleLoginClick()} />
        <Button className="signup"text="Sign Up" onclick={() => handleSignupClick()}/>
      </div>

    </footer>
  );
}

export default Footer;