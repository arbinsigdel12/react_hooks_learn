import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "./authContext";
import { useNavigate } from "react-router-dom";

const LoginPage: React.FC = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const auth = useContext(AuthContext);
  useEffect(() => {
    if (auth?.isLoggedIn) {
      navigate("/home");
    }
  }, [auth?.isLoggedIn, navigate]);
  if (!auth) return null;

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value);
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    auth.setUserdetail({ name, email });
    auth.setIsLoggedIn(true);
    setName("");
    setEmail("");
  };

  return (
    <div className="login">
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter your name"
          style={{ padding: "20px", display: "block", marginBottom: "10px" }}
          value={name}
          onChange={handleNameChange}
          required
        />
        <input
          type="email"
          placeholder="Enter your email"
          style={{ padding: "20px", display: "block", marginBottom: "10px" }}
          value={email}
          onChange={handleEmailChange}
          required
        />
        <button
          type="submit"
          style={{
            padding: "10px 20px",
            marginTop: "10px",
            backgroundColor: "indigo",
          }}
        >
          Save
        </button>
      </form>
    </div>
  );
};

export default LoginPage;
