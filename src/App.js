// import logo from './logo.svg';
// import './App.css';

// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>
//     </div>
//   );
// }

// export default App;
// import Overview from "./Pages/Overview";
// import Landing from "./Pages/Landing";
// import Signin from "./Pages/Signin";
// import Signup from "./Pages/Signup";
// import ProfileSetting from "./Pages/ProfileSetting";
// import Security from "./Pages/Security";
// import Notification from "./Pages/Notification";
// import HelpSupport from "./Pages/Help&support";

// function App() {
//   return (
//     <div>
//       <Landing />
//            <Signin /> 
//            <Signup/> 
//            <Overview/> 
//            <ProfileSetting/> 
//            <Security/> 
//            <Notification/> 
//            <HelpSupport/> 
//     </div>
//   );
// }

// export default App;
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Landing from "./Pages/Landing";
import Signin from "./Pages/Signin";
import Signup from "./Pages/Signup";
import Overview from "./Pages/Overview";
import ProfileSetting from "./Pages/ProfileSetting";
import Security from "./Pages/Security";
import Notification from "./Pages/Notification";
import HelpSupport from "./Pages/Help&support";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/signin" element={<Signin />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/overview" element={<Overview />} />
        <Route path="/profile-setting" element={<ProfileSetting />} />
        <Route path="/security" element={<Security />} />
        <Route path="/notification" element={<Notification />} />
        <Route path="/help-support" element={<HelpSupport />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;