import React,{createContext,useContext} from 'react';
import useLocalStorage from '../hooks/useLocalStorage.js';
const AuthContext=createContext(null);
export function AuthProvider({children}){
 const [user,setUser]=useLocalStorage('studyai-demo-user',null);
 const login=(email,name)=>setUser({email:email.trim().toLowerCase(),name:name?.trim()||email.split('@')[0]});
 const logout=()=>setUser(null);
 return <AuthContext.Provider value={{user,login,logout}}>{children}</AuthContext.Provider>;
}
export const useAuth=()=>useContext(AuthContext);
