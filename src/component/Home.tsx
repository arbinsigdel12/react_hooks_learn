import React, { useContext } from "react";
import { AuthContext } from "./authContext";

const Userdetails: React.FC = () => {
  const auth = useContext(AuthContext);
  if (!auth) return null;

  const handleLogout = () => {
    auth.setIsLoggedIn(false);
  };

  return (
    <div>
      {auth.isLoggedIn ? (
        <>
          <h1>Hi {auth.userdetail.name}</h1>
          <button
            style={{ padding: "20px", marginTop: "20px" }}
            onClick={handleLogout}
          >
            Log Out
          </button>
        </>
      ) : (
        <h1>Hi Guest</h1>
      )}
    </div>
  );
};

export default Userdetails;
