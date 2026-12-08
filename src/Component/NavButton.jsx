import "../CSS/NavButton.css";

function NavButton({ text, active, onClick }) {
  return (
    <li
      className={active ? "nav-item active-item" : "nav-item"}
      onClick={onClick}
    >
      {text}
    </li>
  );
}

export default NavButton;