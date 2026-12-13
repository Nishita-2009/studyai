import React from 'react';
import {NavLink,useNavigate} from 'react-router-dom';
import {useAuth} from '../context/AuthContext.jsx';
export default function Header(){const {user,logout}=useAuth();const navigate=useNavigate();return <header><h1>StudyAI</h1><p>Student Productivity Platform</p><nav aria-label="Main navigation"><NavLink to="/" end>Home</NavLink><NavLink to="/dashboard">Dashboard</NavLink>{user?<><span>{user.name}</span><button onClick={()=>{logout();navigate('/login')}}>Logout</button></>:<><NavLink to="/login">Login</NavLink><NavLink to="/register">Register</NavLink></>}</nav></header>}
