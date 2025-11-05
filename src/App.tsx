import "./App.css";
import { Routes, Route, Link } from "react-router-dom";
import { AuthProvider } from "./component/authContext";
import Home from "./component/Home";
import LoginPage from "./component/Loginpage";
import Userdetails from "./component/Userdetails";

function App() {
  return (
    <AuthProvider>
      <nav style={{ marginBottom: "20px" }}>
        <Link to="/" style={{ margin: "0 10px" }}>
          Home
        </Link>
        <Link to="/login" style={{ margin: "0 10px" }}>
          Login
        </Link>
        <Link to="/userdetails" style={{ margin: "0 10px" }}>
          User Details
        </Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/userdetails" element={<Userdetails />} />
      </Routes>
    </AuthProvider>
  );
}

export default App;
