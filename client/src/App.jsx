import React from 'react';
import {BrowserRouter,Routes,Route,Link} from 'react-router-dom';
import {AuthProvider} from './context/AuthContext.jsx';
import {TaskProvider} from './context/TaskContext.jsx';
import Header from './components/Header.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import Home from './pages/Home.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Dashboard from './pages/Dashboard.jsx';
import TaskDetail from './pages/TaskDetail.jsx';
import './App.css';
export default function App(){return <BrowserRouter><AuthProvider><TaskProvider><Header/><main><Routes><Route path="/" element={<Home/>}/><Route path="/login" element={<Login/>}/><Route path="/register" element={<Register/>}/><Route element={<ProtectedRoute/>}><Route path="/dashboard" element={<Dashboard/>}/><Route path="/tasks/:id" element={<TaskDetail/>}/></Route><Route path="*" element={<section>Page not found. <Link to="/">Home</Link></section>}/></Routes></main><footer>StudyAI · Day 9</footer></TaskProvider></AuthProvider></BrowserRouter>}
