import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Input from "../Component/Input";
import "../CSS/Signin.css";

function Signin() {

  const navigate = useNavigate();

  const [data, setData] = useState({
    email: "",
    password: ""
  });

  const [errors, setErrors] = useState({});
  const [remember, setRemember] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;

    setData({ ...data, [name]: value });

    setErrors((prev) => ({
      ...prev,
      [name]: ""
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    let error = {};

    if (!data.email) {
      error.email = "Please enter Email.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      error.email = "Please enter a valid email.";
    }

    if (!data.password) {
      error.password = "Please enter Password.";
    } else if (data.password.length < 6) {
      error.password = "Password must be at least 6 characters.";
    }

    const firstError = Object.keys(error)[0];

    if (firstError) {
      setErrors(error);
      return;
    }

    const savedUser = JSON.parse(localStorage.getItem("user"));

    if (!savedUser) {
      setErrors({
        email: "Please create an account first."
      });
      return;
    }

    if (
      savedUser.email !== data.email ||
      savedUser.password !== data.password
    ) {
      setErrors({
        email: "Invalid email or password."
      });
      return;
    }

    setErrors({});

    localStorage.setItem("remember", JSON.stringify(remember));

    alert("Login Successfully");
    navigate("/overview");
  }

  return (
    <div className="Container">

      <h1 className="heading">Welcome Back</h1>

      <p className="text">
        Sign in to continue to your dashboard
      </p>

      <form onSubmit={handleSubmit} noValidate>

        <div className="form-group">
          <label>Email Address:</label>

          <Input
            type="email"
            name="email"
            placeholder="Enter your email address"
            value={data.email}
            onChange={handleChange}
            required
          />

          <p className="error">{errors.email}</p>
        </div>

        <div className="form-group">
          <label>Password:</label>

          <Input
            type="password"
            name="password"
            placeholder="Enter your password"
            value={data.password}
            onChange={handleChange}
            required
          />

          <p className="error">{errors.password}</p>
        </div>

        <p className="password-info">
          Password must be at least 6 characters long.
        </p>

        <div className="checkbox">
          <input
            type="checkbox"
            checked={remember}
            onChange={(e) => setRemember(e.target.checked)}
          />

          <span>Remember me for 30 days</span>
        </div>

        <button type="submit" className="submit">
          Sign in
        </button>

      </form>

      <p className="Signup">
        New to WebTech Practice?
        <Link to="/signup"> Create an account</Link>
      </p>

    </div>
  );
}

export default Signin;
