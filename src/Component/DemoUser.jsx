// import "../CSS/DemoUser.css";

// function DemoUser() {
//   return (
//     <div className="demo-user">

//       <h3 className="demo-initial">DU</h3>

//       <div className="demo-details">
//         <p className="demo-name">Demo User</p>
//         <p className="demo-email">demo@webteach.practice</p>
//       </div>

//     </div>
//   );
// }

// export default DemoUser;

import "../CSS/DemoUser.css";

function DemoUser() {

  const user = JSON.parse(localStorage.getItem("user")) || {};

  const firstName = user.firstName || "";
  const lastName = user.lastName || "";

  const fullName = `${firstName} ${lastName}`.trim() || "Demo User";

  const initials = (
    firstName.charAt(0) + lastName.charAt(0)
  ).toUpperCase() || "DU";

  const email = user.email || "demo@webteach.practice";

  return (
    <div className="demo-user">

      <h3 className="demo-initial">{initials}</h3>

      <div className="demo-details">
        <p className="demo-name">{fullName}</p>
        <p className="demo-email">{email}</p>
      </div>

    </div>
  );
}

export default DemoUser;
