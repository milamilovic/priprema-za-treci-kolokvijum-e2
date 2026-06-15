import { createContext, useContext, useState } from "react";

const AuthorizeContext = createContext();

export function useAuthorize() {
  return useContext(AuthorizeContext);
}

export function AuthorizeProvider({ children }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");

  const value = { isLoggedIn, setIsLoggedIn, username, setUsername };

  return (
    <AuthorizeContext.Provider value={value}>
      {children}
    </AuthorizeContext.Provider>
  );
}