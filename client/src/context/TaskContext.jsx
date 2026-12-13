import React,{createContext,useContext,useState} from 'react';
import useLocalStorage from '../hooks/useLocalStorage.js';
const TaskContext=createContext(null);
export function TaskProvider({children}){
 const [tasks,setTasks,storageError]=useLocalStorage('studyai-react-tasks',[]);
 const [filter,setFilter]=useState('all'),[search,setSearch]=useState(''),[editing,setEditing]=useState(null);
 const addTask=data=>setTasks(old=>[...old,{...data,id:crypto.randomUUID(),createdAt:new Date().toISOString()}]);
 const updateTask=(id,data)=>setTasks(old=>old.map(t=>t.id===id?{...t,...data,id}:t));
 const deleteTask=id=>{setTasks(old=>old.filter(t=>t.id!==id));setEditing(old=>old===id?null:old)};
 const visible=tasks.filter(t=>filter==='all'||t.status===filter).filter(t=>`${t.title} ${t.subject}`.toLowerCase().includes(search.trim().toLowerCase()));
 return <TaskContext.Provider value={{tasks,addTask,updateTask,deleteTask,filter,setFilter,search,setSearch,editing,setEditing,visible,storageError}}>{children}</TaskContext.Provider>;
}
export const useTasks=()=>useContext(TaskContext);
