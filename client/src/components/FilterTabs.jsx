import {useTasks} from '../context/TaskContext.jsx';
import React from 'react';
export default function FilterTabs(){const {filter:activeFilter,setFilter:onFilterChange}=useTasks();return <nav aria-label="Task filters">{[['all','All'],['pending','Pending'],['in-progress','In-Progress'],['completed','Completed']].map(([value,label])=><button key={value} type="button" aria-pressed={activeFilter===value} onClick={()=>onFilterChange(value)}>{label}</button>)}</nav>;}
