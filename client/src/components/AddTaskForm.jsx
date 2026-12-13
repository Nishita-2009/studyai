import {useTasks} from '../context/TaskContext.jsx';
import React, {useState} from 'react';
const defaults = {title:'',subject:'',priority:'medium',status:'pending',dueDate:''};
export function TaskForm({initial=defaults,onSave,onCancel,label='Add Task'}) {
 const [form,setForm]=useState({...defaults,...initial});
 const [errors,setErrors]=useState({});
 function change(e){const {name,value}=e.target;setForm(p=>({...p,[name]:value}));setErrors(p=>({...p,[name]:''}));}
 async function submit(e){e.preventDefault();const next={};if(!form.title.trim())next.title='Title is required';else if(form.title.length>100)next.title='Title cannot exceed 100 characters';if(!form.subject.trim())next.subject='Subject is required';setErrors(next);if(Object.keys(next).length)return;const ok=await onSave({...form,title:form.title.trim(),subject:form.subject.trim()});if(ok!==false&&!onCancel)setForm({...defaults});}
 return <form onSubmit={submit} noValidate><h2>{label}</h2>{['title','subject'].map(name=><label key={name}>{name==='title'?'Task title':'Subject'}<input name={name} value={form[name]} onChange={change} aria-invalid={!!errors[name]}/>{errors[name]&&<small role="alert">{errors[name]}</small>}</label>)}<label>Priority<select name="priority" value={form.priority} onChange={change}>{['low','medium','high'].map(x=><option key={x}>{x}</option>)}</select></label><label>Status<select name="status" value={form.status} onChange={change}>{['pending','in-progress','completed'].map(x=><option key={x}>{x}</option>)}</select></label><label>Due date<input type="date" name="dueDate" value={form.dueDate||''} onChange={change}/></label><button type="submit">{label}</button>{onCancel&&<button type="button" onClick={onCancel}>Cancel</button>}</form>;
}
export default function AddTaskForm(){const {addTask}=useTasks();return <TaskForm onSave={addTask}/>;}
