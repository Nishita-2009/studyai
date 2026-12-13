import React from 'react';
import {TaskForm} from './AddTaskForm.jsx';
import {useTasks} from '../context/TaskContext.jsx';
export default function EditTaskForm({task}){const {updateTask,setEditing}=useTasks();return <TaskForm initial={task} label="Save Changes" onSave={async data=>{const ok=await updateTask(task.id,data);if(ok)setEditing(null);return ok}} onCancel={()=>setEditing(null)}/>;}
