import React from 'react';
import {TaskForm} from './AddTaskForm.jsx';
import {useTasks} from '../context/TaskContext.jsx';
export default function EditTaskForm({task}){const {updateTask,setEditing}=useTasks();return <TaskForm initial={task} label="Save Changes" onSave={data=>{updateTask(task.id,data);setEditing(null)}} onCancel={()=>setEditing(null)}/>;}
