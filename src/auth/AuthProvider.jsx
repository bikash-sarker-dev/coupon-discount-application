import { createUserWithEmailAndPassword } from "firebase/auth";
import React, { createContext, useState } from "react";
import { auth } from "../firebase/firebase.config";

export const AuthContext = createContext();
const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const registerAccount = (email, password) => {
    return createUserWithEmailAndPassword(auth, email, password);
  };

  let userAuthInfo = {
    user,
    setUser,
    registerAccount,
  };
  return (
    <AuthContext.Provider value={userAuthInfo}>{children}</AuthContext.Provider>
  );
};

export default AuthProvider;
