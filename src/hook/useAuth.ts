import { useContext } from "react";
import { AuthContext } from "../component/authContext";

export const useAuth = () => {
  const auth = useContext(AuthContext);

  return auth;
};
