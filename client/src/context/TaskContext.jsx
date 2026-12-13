import React,{createContext,useContext,useState,useCallback,useMemo} from 'react';
import useFetch from '../hooks/useFetch.js';
import * as service from '../services/taskService.js';
const TaskContext=createContext(null),ActionsContext=createContext(null),EMPTY=[];
export function TaskProvider({children}){
 const {data,setData,loading,error,retry}=useFetch(service.getTasks);const tasks=data||EMPTY;
 const [filter,setFilter]=useState('all'),[search,setSearch]=useState(''),[editing,setEditing]=useState(null),[mutationError,setMutationError]=useState('');
 const run=useCallback(async(fn)=>{setMutationError('');try{setData(await fn());return true}catch(e){setMutationError(e.message||'Could not save task');return false}},[setData]);
 const addTask=useCallback(data=>run(()=>service.addTask(data)),[run]);
 const updateTask=useCallback((id,data)=>run(()=>service.updateTask(id,data)),[run]);
 const deleteTask=useCallback(async id=>{const ok=await run(()=>service.deleteTask(id));if(ok)setEditing(old=>old===id?null:old);return ok},[run]);
 const actions=useMemo(()=>({addTask,updateTask,deleteTask,setEditing}),[addTask,updateTask,deleteTask]);
 const visible=tasks.filter(t=>filter==='all'||t.status===filter).filter(t=>`${t.title} ${t.subject}`.toLowerCase().includes(search.trim().toLowerCase()));
 return <ActionsContext.Provider value={actions}><TaskContext.Provider value={{...actions,tasks,filter,setFilter,search,setSearch,editing,visible,loading,error,retry,mutationError}}>{children}</TaskContext.Provider></ActionsContext.Provider>;
}
export const useTasks=()=>useContext(TaskContext);
export const useTaskActions=()=>useContext(ActionsContext);
