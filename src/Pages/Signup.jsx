import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Input from "../Component/Input";
import Button from "../Component/Button";
import "../CSS/Signup.css";

function Signup() {

  const navigate = useNavigate();

  const [data, setData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const [errors, setErrors] = useState({});
  const [agree, setAgree] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;

    setData({ ...data, [name]: value });

    
    if (value === "") {
      setErrors((prev) => ({
        ...prev,
        [name]: ""
      }));
    }
  }

  function handleSubmit(e) {
    e.preventDefault();

    let error = {};

    if (!data.firstName) {
      error.firstName = "Please enter First Name.";
    } else if (!/^[A-Za-z]+$/.test(data.firstName)) {
      error.firstName = "Only alphabets are allowed.";
    }

    if (!data.lastName) {
      error.lastName = "Please enter Last Name.";
    } else if (!/^[A-Za-z]+$/.test(data.lastName)) {
      error.lastName = "Only alphabets are allowed.";
    }

    if (!data.email) {
      error.email = "Please enter Email.";
    } else if (!/^[A-Za-z0-9]{4,}@[A-Za-z]+\.[A-Za-z]{2,}$/.test(data.email)) {
      error.email = "Please enter a valid email.";
    }

    if (!data.password) {
      error.password = "Please enter Password.";
    } else if (data.password.length < 6) {
      error.password = "Password must be at least 6 characters.";
    }

    if (!data.confirmPassword) {
      error.confirmPassword = "Please confirm your password.";
    } else if (data.confirmPassword !== data.password) {
      error.confirmPassword = "Password does not match.";
    }
    if (!agree) {
      error.terms = "Please agree to the Terms.";
   }

    const firstError = Object.keys(error)[0];

    if (firstError) {
      setErrors({ [firstError]: error[firstError] });
      return;
    }

    setErrors({});

    localStorage.setItem("user", JSON.stringify(data));

    alert("Account Created Successfully");
    navigate("/signin");
  }

  return (
    <div className="Container">

      <h1 className="heading">Create your account</h1>

      <p className="text">
        Sign up to access the practice dashboard.
      </p>

      <form onSubmit={handleSubmit} noValidate>

        <div className="row">

          <div className="form-group">
            <label>First name:</label>
            <Input
              type="text"
              name="firstName"
              placeholder="Enter First Name"
              value={data.firstName}
              onChange={handleChange}
              required
            />
            <p className="error">{errors.firstName}</p>
          </div>

          <div className="form-group">
            <label>Last Name:</label>
            <Input
              type="text"
              name="lastName"
              placeholder="Enter Last Name"
              value={data.lastName}
              onChange={handleChange}
              required
            />
            <p className="error">{errors.lastName}</p>
          </div>

        </div>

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

        <div className="row">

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

          <div className="form-group">
            <label>Confirm Password:</label>
            <Input
              type="password"
              name="confirmPassword"
              placeholder="Confirm your password"
              value={data.confirmPassword}
              onChange={handleChange}
              required
            />
            <p className="error">{errors.confirmPassword}</p>
          </div>

        </div>

        <p className="password-info">
          Use at least 6 characters, with letter & number</p>

        <div className="checkbox">
          <input type="checkbox" 
           checked={agree}
          onChange={(e) => setAgree(e.target.checked)}
          />
          <span>I agree to the Terms</span>
        </div>
        <p className="error">{errors.terms}</p>

        <Button text="Create Account" />

      </form>

      <p className="Signup">
        Already have account?
        <Link to="/signin"> Sign in</Link>
      </p>

    </div>
  );
}

export default Signup;
