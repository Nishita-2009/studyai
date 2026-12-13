import React from 'react';
import {Link} from 'react-router-dom';
import {useAuth} from '../context/AuthContext.jsx';
export default function Home(){const {user}=useAuth();return <section><h2>Welcome to StudyAI</h2><p>Organize subjects, track tasks and manage your study schedule.</p><Link to={user?'/dashboard':'/login'}>Get started</Link></section>}
