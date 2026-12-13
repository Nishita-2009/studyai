import {Link} from 'react-router-dom';
import {useTaskActions} from '../context/TaskContext.jsx';
import React from 'react';
function TaskCard({task}){const {setEditing:onEdit,deleteTask:onDelete,updateTask}=useTaskActions();const onStatusChange=(id,status)=>updateTask(id,{status});return <article><h3 className={task.status==='completed'?'done':''}>{task.title}</h3><p>{task.subject} · <span className={'priority '+task.priority}>{task.priority}</span></p><p>Status: {task.status}</p><Link to={`/tasks/${task.id}`}>View details</Link>{onStatusChange&&<label>Change status<select value={task.status} onChange={e=>onStatusChange(task.id,e.target.value)}>{['pending','in-progress','completed'].map(status=><option key={status}>{status}</option>)}</select></label>}{onEdit&&<button onClick={()=>onEdit(task.id)}>Edit</button>}{onDelete&&<button className="delete" onClick={()=>onDelete(task.id)}>Delete</button>}</article>}

export default React.memo(TaskCard);
