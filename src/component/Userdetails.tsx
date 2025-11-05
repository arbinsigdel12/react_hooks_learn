import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hook/useAuth";

const Userdetails: React.FC = () => {
  const auth = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!auth?.isLoggedIn) {
      navigate("/login");
    }
  }, [auth?.isLoggedIn, navigate]);

  if (!auth?.isLoggedIn) return null;

  return (
    <div>
      <h1>User Details</h1>
      <p>Name: {auth.userdetail.name}</p>
      <p>Email: {auth.userdetail.email}</p>
    </div>
  );
};

export default Userdetails;
