const KEY='studyai-react-tasks';
const wait=()=>new Promise(resolve=>setTimeout(resolve,350));
const sample=[{id:'demo-1',title:'Review React hooks',subject:'Web Development',priority:'high',status:'pending'},{id:'demo-2',title:'Practice JavaScript',subject:'Programming',priority:'medium',status:'in-progress'}];
function read(){const raw=localStorage.getItem(KEY);if(raw===null)return sample;const data=JSON.parse(raw);if(!Array.isArray(data))throw new Error('Invalid task data');return data;}
function write(tasks){localStorage.setItem(KEY,JSON.stringify(tasks));return tasks;}
export async function getTasks(){await wait();if(new URLSearchParams(location.search).get('mockError')==='1')throw new Error('Simulated API failure. Remove mockError=1 to retry.');return read();}
export async function getTask(id){await wait();return read().find(t=>t.id===id)||null;}
export async function addTask(data){await wait();return write([...read(),{...data,id:crypto.randomUUID(),createdAt:new Date().toISOString()}]);}
export async function updateTask(id,data){await wait();return write(read().map(t=>t.id===id?{...t,...data,id}:t));}
export async function deleteTask(id){await wait();return write(read().filter(t=>t.id!==id));}
