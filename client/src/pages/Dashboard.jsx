import React from 'react';
import {useTasks} from '../context/TaskContext.jsx';
import {useAuth} from '../context/AuthContext.jsx';
import AddTaskForm from '../components/AddTaskForm.jsx';
import EditTaskForm from '../components/EditTaskForm.jsx';
import SearchBar from '../components/SearchBar.jsx';
import FilterTabs from '../components/FilterTabs.jsx';
import TaskList from '../components/TaskList.jsx';
import StatsBar from '../components/StatsBar.jsx';
import LoadingSpinner from '../components/LoadingSpinner.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';
import EmptyState from '../components/EmptyState.jsx';
export default function Dashboard(){const {user}=useAuth();const {tasks,editing,loading,error,retry,mutationError}=useTasks();const current=tasks.find(t=>t.id===editing);return <><h2>Welcome, {user.name}</h2>{loading?<LoadingSpinner/>:error?<ErrorMessage message={error} onRetry={retry}/>:<><StatsBar/>{mutationError&&<ErrorMessage message={mutationError}/>}<section>{current?<EditTaskForm key={current.id} task={current}/>:<AddTaskForm/>}</section><section><h2>My Tasks</h2><SearchBar/><FilterTabs/>{tasks.length?<TaskList/>:<EmptyState/>}</section></>}</>}
