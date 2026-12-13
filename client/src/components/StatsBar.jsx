import React from 'react';
import {useTasks} from '../context/TaskContext.jsx';
export default function StatsBar(){const {tasks}=useTasks();return <section className="stats">{[['Total',tasks.length],...['pending','in-progress','completed'].map(s=>[s,tasks.filter(t=>t.status===s).length])].map(([label,n])=><div key={label}>{label}<strong>{n}</strong></div>)}</section>}
