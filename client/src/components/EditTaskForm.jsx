import React from 'react';
import {TaskForm} from './AddTaskForm.jsx';
export default function EditTaskForm({task,onUpdateTask,onCancel}){return <TaskForm initial={task} label="Save Changes" onSave={data=>onUpdateTask(task.id,data)} onCancel={onCancel}/>;}
