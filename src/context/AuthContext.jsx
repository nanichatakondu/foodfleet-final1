import { createContext, useContext, useState } from "react";
import AuthService from "../services/AuthService";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

const [user, setUser] = useState(AuthService.getCurrentUser());

const isLoggedIn = !!user;

const logout = () => {
AuthService.logout();
setUser(null);
};

return (

<AuthContext.Provider
value={{
user,
setUser,
isLoggedIn,
logout
}}
>
{children}
</AuthContext.Provider>

);

};

export const useAuth = () => useContext(AuthContext);