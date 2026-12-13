import React from 'react';
import {useTasks} from '../context/TaskContext.jsx';
import {useAuth} from '../context/AuthContext.jsx';
import AddTaskForm from '../components/AddTaskForm.jsx';
import EditTaskForm from '../components/EditTaskForm.jsx';
import SearchBar from '../components/SearchBar.jsx';
import FilterTabs from '../components/FilterTabs.jsx';
import TaskList from '../components/TaskList.jsx';
export default function Dashboard(){const {user}=useAuth();const {tasks,editing,storageError}=useTasks();const current=tasks.find(t=>t.id===editing);const count=s=>tasks.filter(t=>t.status===s).length;return <><h2>Welcome, {user.name}</h2>{storageError&&<p role="alert">{storageError}</p>}<section className="stats">{[['Total',tasks.length],['Pending',count('pending')],['In-Progress',count('in-progress')],['Completed',count('completed')]].map(([label,n])=><div key={label}>{label}<strong>{n}</strong></div>)}</section><section>{current?<EditTaskForm key={current.id} task={current}/>:<AddTaskForm/>}</section><section><h2>My Tasks</h2><SearchBar/><FilterTabs/><TaskList/></section></>}
