import React,{useState} from 'react';
import Header from './components/Header.jsx';
import TaskList from './components/TaskList.jsx';
import AddTaskForm from './components/AddTaskForm.jsx';
import './App.css';
export default function App(){const [tasks,setTasks]=useState([]);function addTask(data){setTasks(old=>[...old,{...data,id:crypto.randomUUID(),status:'pending'}]);}return <><Header/><main><section><AddTaskForm onAddTask={addTask}/></section><section id="tasks"><h2>My Tasks ({tasks.length})</h2><TaskList tasks={tasks}/></section></main><footer>StudyAI · Day 6</footer></>}
