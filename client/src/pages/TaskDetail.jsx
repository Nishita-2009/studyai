import React from 'react';
import {Link,useParams,useNavigate} from 'react-router-dom';
import {useTasks} from '../context/TaskContext.jsx';
import LoadingSpinner from '../components/LoadingSpinner.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';
import {TaskForm} from '../components/AddTaskForm.jsx';
export default function TaskDetail(){const {id}=useParams();const {tasks,updateTask,deleteTask,loading,error,retry,mutationError}=useTasks();const navigate=useNavigate();const task=tasks.find(t=>t.id===id);if(loading)return <LoadingSpinner/>;if(error)return <ErrorMessage message={error} onRetry={retry}/>;return <section><Link to="/dashboard">Back to dashboard</Link>{mutationError&&<ErrorMessage message={mutationError}/>} {task?<><h2>{task.title}</h2><p>{task.subject} · {task.priority} · {task.status}</p><TaskForm key={id} initial={task} label="Save Changes" onSave={async data=>{const ok=await updateTask(id,data);if(ok)navigate('/dashboard');return ok}} onCancel={()=>navigate('/dashboard')}/><button className="delete" onClick={async()=>{if(await deleteTask(id))navigate('/dashboard')}}>Delete task</button></>:<p>Task not found.</p>}</section>}
