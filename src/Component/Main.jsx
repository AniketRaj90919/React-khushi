import Button from "./Button";
import Card from "./Card";
import "../CSS/Main.css";
import { useNavigate } from "react-router-dom";

function Main() {
   
  const navigate = useNavigate();

function handleSignupClick() {
navigate("/signup");
}

function handleSigninClick() {
navigate("/signin");
}

  return (
    <main className="main-section">

      <div className="main-text">
        <h1>Launch your Web Tech practice site in minutes</h1>

        <p>
          A clean, modern starter template with Login, Signup,
          Dashboard, Profile and Logout pages using only HTML/CSS/
          JS and browser localStorage perfect for learning and practicing web development fundamentals.
        </p>

        <div className="main-button">
          <Button text="Sign Up" onclick={handleSignupClick}/>
          <button className="account-button" onClick={handleSigninClick}>
            I already have an account
          </button>

        </div>
        
      </div>

      <Card/>
      

    </main>
    
  );
}

export default Main;