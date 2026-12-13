import React,{useState,useEffect} from 'react';
export default function SearchBar({onSearch}){const [query,setQuery]=useState('');useEffect(()=>{const timer=setTimeout(()=>onSearch(query),300);return ()=>clearTimeout(timer);},[query,onSearch]);return <input type="search" aria-label="Search tasks" placeholder="Search tasks or subjects..." value={query} onChange={e=>setQuery(e.target.value)}/>;}
