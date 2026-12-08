import { useState, useEffect } from "react";
import Input from "../Component/Input";
import Button from "../Component/Button";

function ProfileMain() {

  const [data, setData] = useState({
    fullName: "",
    dob: "",
    email: "",
    phone: "",
    address: "",
    pinCode: "",
    city: "",
    country: "",
    github: ""
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (user) {
      setData(prev => ({
        ...prev,
        fullName: user.firstName + " " + user.lastName,
        email: user.email
      }));
    }
  }, []);


  function handleChange(e) {
    const { name, value } = e.target;

    setData({
      ...data,
      [name]: value
    });

    setErrors({
      ...errors,
      [name]: ""
    });
  }

  
  function handleSubmit(e) {
    e.preventDefault();

    let newErrors = {};

    const updatedName = data.fullName.trim();
    const updatedEmail = data.email.trim();

    if (updatedName === "") {
      newErrors.fullName = "Full Name is required";
    }

    if (updatedEmail === "") {
      newErrors.email = "Email Address is required";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    const user = JSON.parse(localStorage.getItem("user")) || {};

    const nameParts = updatedName.split(/\s+/);

    const updatedUser = {
      ...user,
      firstName: nameParts[0],
      lastName: nameParts.slice(1).join(" "),
      email: updatedEmail
    };

    localStorage.setItem("user", JSON.stringify(updatedUser));

    setData({
      ...data,
      fullName: updatedName,
      email: updatedEmail
    });

    setSuccess("Successfully Changed!");

    setTimeout(() => {
      setSuccess("");
    }, 3000);
  }

 function handleCancel() {

  setData({
    fullName: "",
    dob: "",
    email: "",
    phone: "",
    address: "",
    pinCode: "",
    city: "",
    country: "",
    github: ""
  });

  setErrors({});
  setSuccess("");
}

  return (
    <main className="profile-content">

      <div className="profile-box">

        <form onSubmit={handleSubmit}>

          <h2>Profile Settings</h2>

          <h3>Personal Information</h3>

          <div className="profile-row">

            <div className="profile-field">
              <label>Full Name</label>
              <Input
                type="text"
                name="fullName"
                placeholder="Demo User"
                value={data.fullName}
                onChange={handleChange}
              />
              
            </div>

            <div className="profile-field">
              <label>Date of Birth</label>
              <Input
                type="date"
                name="dob"
                placeholder="dd-mm-yyyy"
                value={data.dob}
                onChange={handleChange}
              />
            </div>

          </div>

          <div className="profile-row">

            <div className="profile-field">
              <label>Email Address</label>
              <Input
                type="email"
                name="email"
                placeholder="demo@gmail.com"
                value={data.email}
                onChange={handleChange}
              />
              
            </div>

            <div className="profile-field">
              <label>Phone Number</label>
              <Input
                type="number"
                name="phone"
                placeholder="+91 9876543210"
                value={data.phone}
                onChange={handleChange}
              />
            </div>

          </div>

          <h3>Address Information</h3>

          <div className="profile-field full-field">
            <label>Street Address</label>
            <textarea
              type="text"
              name="address"
              placeholder="Enter your complete address"
              value={data.address}
              onChange={handleChange}
            />
          </div>

          <div className="profile-row">

            <div className="profile-field">
              <label>PIN Code</label>
              <Input
                type="text"
                name="pinCode"
                placeholder=""
                value={data.pinCode}
                onChange={handleChange}
              />
            </div>

            <div className="profile-field">
              <label>City</label>
              <Input
                type="text"
                name="city"
                placeholder="Ranchi"
                value={data.city}
                onChange={handleChange}
              />
            </div>

          </div>

          <div className="profile-row">

            <div className="profile-field">
              <label>Country</label>
              <Input
                type="text"
                name="country"
                placeholder="India"
                value={data.country}
                onChange={handleChange}
              />
            </div>

            <div className="profile-field">
              <label>GitHub Profile</label>
              <Input
                type="text"
                name="github"
                placeholder="https://github.com/username"
                value={data.github}
                onChange={handleChange}
              />
            </div>

          </div>
          
           <div className="profile-buttons">

           {success && (
            <div className="profile-success-message">
             {success}
          </div>
         )}

           <Button
            text="Cancel changes"
            type="button"
            onclick={handleCancel}
          />

          <Button
           text="Save changes"
            type="submit"
          />

         </div>
         
        </form>

      </div>

    </main>
  );
}

export default ProfileMain;
