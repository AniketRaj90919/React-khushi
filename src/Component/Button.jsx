import "../CSS/Button.css";

function Button({text, onclick}){
    return(
        <button className={`common-button 
        ${text === "Sign Up" ? "signup-button" : ""}`}

        onClick={onclick}
        >
            {text}
         </button>
    );
}
export default Button;













