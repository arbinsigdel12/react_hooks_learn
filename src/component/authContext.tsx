import React, { createContext, useState } from "react";

interface UserDetail {
  name: string;
  email: string;
}

interface AuthContextType {
  userdetail: UserDetail;
  isLoggedIn: boolean;
  setUserdetail: (userdetail: UserDetail) => void;
  setIsLoggedIn: (isLoggedIn: boolean) => void;
}

// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [userdetail, setUserdetail] = useState<UserDetail>({
    name: "",
    email: "",
  });
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <AuthContext.Provider
      value={{ userdetail, isLoggedIn, setUserdetail, setIsLoggedIn }}
    >
      {children}
    </AuthContext.Provider>
  );
};
