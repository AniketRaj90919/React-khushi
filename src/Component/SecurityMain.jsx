// import Input from "../Component/Input";
// import Button from "../Component/Button";

// function SecurityMain() {
//   return (
//     <main className="security-content">

//       <div className="security-box">

//         <h2>Security Settings</h2>

//         <h3>Security Settings</h3>

//         <p className="security-text">
//           Keep your account secure by using a strong password and changing it regularly.
//         </p>

//         <div className="security-row">

//           <div className="security-field">
//             <label>Current Password</label>
//             <Input
//               type="password"
//               placeholder="Enter current password"
//             />
//           </div>

//           <div className="security-field">
//             <label>New Password</label>
//             <Input
//               type="password"
//               placeholder="Minimum 6 characters"
//             />
//           </div>

//         </div>

//         <div className="security-field security-full">
//           <label>Confirm New Password</label>
//           <Input
//             type="password"
//             placeholder="Re-enter new password"
//           />
//         </div>

//         <div className="security-buttons">

//           <Button text="Clear" />

//           <Button text="Update Password" />

//         </div>

//         <hr />

//         <h3>Security Information</h3>

//         <div className="security-info">

//           <div className="security-info-card">
//             <span>▣</span>
//             <h4>Account Created</h4>
//             <p>8/31/2025</p>
//           </div>

//           <div className="security-info-card">
//             <span>▣</span>
//             <h4>Last Updated</h4>
//             <p>Never updated</p>
//           </div>

//           <div className="security-info-card">
//             <span>▣</span>
//             <h4>Session</h4>
//             <p>Current browser session active</p>
//           </div>

//         </div>

//       </div>

//     </main>
//   );
// }

// export default SecurityMain;

import { useState } from "react";
import Input from "../Component/Input";
import Button from "../Component/Button";

function SecurityMain() {

  const [data, setData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: ""
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  // Input change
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

  setSuccess("");
}
  // Password validation
function handleUpdate() {

  const user = JSON.parse(localStorage.getItem("user") || "null");

  // First field validation
  if (!data.currentPassword) {
    setErrors({ currentPassword: "Current password is required" });
    return;
  }

  if (!user || data.currentPassword !== user.password) {
    setErrors({ currentPassword: "Current password is incorrect" });
    return;
  }

  // Second field validation
  if (!data.newPassword) {
    setErrors({ newPassword: "New password is required" });
    return;
  }

  if (data.newPassword.length < 6) {
    setErrors({ newPassword: "Password must be at least 6 characters" });
    return;
  }

  // Third field validation
  if (!data.confirmPassword) {
    setErrors({ confirmPassword: "Please confirm your password" });
    return;
  }

  if (data.newPassword !== data.confirmPassword) {
    setErrors({ confirmPassword: "Passwords do not match" });
    return;
  }

  // Update password
  user.password = data.newPassword;

  localStorage.setItem("user", JSON.stringify(user));

  setErrors({});
  setSuccess("Password updated Successfully!");

  setData({
    currentPassword: "",
    newPassword: "",
    confirmPassword: ""
  });

  setTimeout(() => {
    setSuccess("");
  }, 3000);
}

  // Clear button
  function handleClear() {

    setData({
      currentPassword: "",
      newPassword: "",
      confirmPassword: ""
    });

    setErrors({});
    setSuccess("");
  }

  return (
    <main className="security-content">

      <div className="security-box">

        <h2>Security Settings</h2>

        <h3>Security Settings</h3>

        <p className="security-text">
          Keep your account secure by using a strong password and changing it regularly.
        </p>

        <div className="security-row">

          <div className="security-field">

            <label>Current Password</label>

            <Input
              type="password"
              name="currentPassword"
              placeholder="Enter current password"
              value={data.currentPassword}
              onChange={handleChange}
            />

            <p className="error-text">
              {errors.currentPassword || " "}
            </p>

          </div>

          <div className="security-field">

            <label>New Password</label>

            <Input
              type="password"
              name="newPassword"
              placeholder="Minimum 6 characters"
              value={data.newPassword}
              onChange={handleChange}
            />

            <p className="error-text">
              {errors.newPassword || " "}
            </p>

          </div>

        </div>

        <div className="security-field security-full">

          <label>Confirm New Password</label>

          <Input
            type="password"
            name="confirmPassword"
            placeholder="Re-enter new password"
            value={data.confirmPassword}
            onChange={handleChange}
          />

          <p className="error-text">
            {errors.confirmPassword || " "}
          </p>

        </div>

        <div className="security-buttons">

          <Button text="Clear" onclick={handleClear} />

          <Button text="Update Password" onclick={handleUpdate} />

        </div>

        {success && (
          <div className="success-box">
        {success}
         </div>
        )}

        <hr />

        <h3>Security Information</h3>

        <div className="security-info">

          <div className="security-info-card">
            <span>▣</span>
            <h4>Account Created</h4>
            <p>8/31/2025</p>
          </div>

          <div className="security-info-card">
            <span>▣</span>
            <h4>Last Updated</h4>
            <p>Never updated</p>
          </div>

          <div className="security-info-card">
            <span>▣</span>
            <h4>Session</h4>
            <p>Current browser session active</p>
          </div>

        </div>

      </div>

    </main>
  );
}

export default SecurityMain;
