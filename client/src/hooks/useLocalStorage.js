import {useState,useEffect} from 'react';
export default function useLocalStorage(key,initial){
 const [value,setValue]=useState(()=>{try{const raw=localStorage.getItem(key);return raw===null?initial:JSON.parse(raw)}catch{return initial}});
 const [error,setError]=useState('');
 useEffect(()=>{try{localStorage.setItem(key,JSON.stringify(value));setError('')}catch{setError('Could not save local data.')}},[key,value]);
 return [value,setValue,error];
}
