import React from 'react';
import EmptyState from './EmptyState.jsx';
import TaskCard from './TaskCard.jsx';
import {useTasks} from '../context/TaskContext.jsx';
export default function TaskList(){const {visible}=useTasks();return visible.length?<div>{visible.map(task=><TaskCard key={task.id} task={task}/>)}</div>:<EmptyState message="No matching tasks."/>}
