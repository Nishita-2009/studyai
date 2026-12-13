import React,{useState,useEffect} from 'react';
import AddTaskForm from './components/AddTaskForm.jsx';
import EditTaskForm from './components/EditTaskForm.jsx';
import SearchBar from './components/SearchBar.jsx';
import FilterTabs from './components/FilterTabs.jsx';
import Header from './components/Header.jsx';
import TaskList from './components/TaskList.jsx';
import './App.css';
const KEY='studyai-react-tasks';
export default function App(){
 const [tasks,setTasks]=useState([]),[loaded,setLoaded]=useState(false),[editing,setEditing]=useState(null),[search,setSearch]=useState(''),[filter,setFilter]=useState('all'),[storageError,setStorageError]=useState('');
 useEffect(()=>{try{const data=JSON.parse(localStorage.getItem(KEY)||'[]');if(Array.isArray(data))setTasks(data);}catch(e){setStorageError('Could not load saved tasks.');}finally{setLoaded(true);}},[]);
 useEffect(()=>{if(loaded){try{localStorage.setItem(KEY,JSON.stringify(tasks));}catch(e){setStorageError('Could not save tasks.');}}},[tasks,loaded]);
 const add=data=>setTasks(old=>[...old,{...data,id:crypto.randomUUID(),createdAt:new Date().toISOString()}]);
 const update=(id,data)=>setTasks(old=>old.map(t=>t.id===id?{...t,...data,id}:t));
 const remove=id=>{setTasks(old=>old.filter(t=>t.id!==id));if(editing===id)setEditing(null);};
 const current=tasks.find(t=>t.id===editing);
 const visible=tasks.filter(t=>filter==='all'||t.status===filter).filter(t=>`${t.title} ${t.subject}`.toLowerCase().includes(search.trim().toLowerCase()));
 const count=status=>tasks.filter(t=>t.status===status).length;
 if(!loaded)return <p>Loading...</p>;
 return <><Header/><main>{storageError&&<p role="alert">{storageError}</p>}<section className="stats">{[['Total',tasks.length],['Pending',count('pending')],['In-Progress',count('in-progress')],['Completed',count('completed')]].map(([label,n])=><div key={label}><span>{label}</span><strong>{n}</strong></div>)}</section><section>{current?<EditTaskForm key={current.id} task={current} onUpdateTask={(id,data)=>{update(id,data);setEditing(null);}} onCancel={()=>setEditing(null)}/>:<AddTaskForm onAddTask={add}/>}</section><section id="tasks"><h2>My Tasks</h2><SearchBar onSearch={setSearch}/><FilterTabs activeFilter={filter} onFilterChange={setFilter}/><TaskList tasks={visible} onEdit={setEditing} onDelete={remove} onStatusChange={(id,status)=>update(id,{status})}/></section></main><footer>StudyAI · Day 7</footer></>;
}
