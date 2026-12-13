import React,{createContext,useContext} from 'react';
import useLocalStorage from '../hooks/useLocalStorage.js';
import * as authService from '../services/authService.js';
const AuthContext=createContext(null);
export function AuthProvider({children}){
 const [user,setUser]=useLocalStorage('studyai-demo-user',null);
 const login=(email,name)=>setUser(name?authService.register(email,name):authService.login(email));
 const logout=()=>setUser(authService.logout());
 return <AuthContext.Provider value={{user,login,logout}}>{children}</AuthContext.Provider>;
}
export const useAuth=()=>useContext(AuthContext);
