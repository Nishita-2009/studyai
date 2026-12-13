import React from 'react';
import TaskCard from './TaskCard.jsx';
export default function TaskList({tasks,...actions}){return tasks.length?<div>{tasks.map(task=><TaskCard key={task.id} task={task} {...actions}/>)}</div>:<p>No matching tasks.</p>}
