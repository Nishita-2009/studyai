import React from 'react';
import {Link,useParams,useNavigate} from 'react-router-dom';
import {useTasks} from '../context/TaskContext.jsx';
import {TaskForm} from '../components/AddTaskForm.jsx';
export default function TaskDetail(){const {id}=useParams();const {tasks,updateTask,deleteTask}=useTasks();const navigate=useNavigate();const task=tasks.find(t=>t.id===id);return <section><Link to="/dashboard">Back to dashboard</Link>{task?<><h2>{task.title}</h2><p>{task.subject} · {task.priority} · {task.status}</p><TaskForm key={id} initial={task} label="Save Changes" onSave={data=>{updateTask(id,data);navigate('/dashboard')}} onCancel={()=>navigate('/dashboard')}/><button className="delete" onClick={()=>{deleteTask(id);navigate('/dashboard')}}>Delete task</button></>:<p>Task not found.</p>}</section>}
