const BASE=process.env.NEXT_PUBLIC_API_URL||'http://localhost:8000';
export function token(){if(typeof window==='undefined')return '';return localStorage.getItem('reunite_token')||''}
export async function api<T=any>(path:string,options:RequestInit={}):Promise<T>{
 const headers=new Headers(options.headers);headers.set('Content-Type','application/json');if(token())headers.set('Authorization',`Bearer ${token()}`);
 const res=await fetch(`${BASE}${path}`,{...options,headers});const data=await res.json().catch(()=>({}));
 if(!res.ok)throw new Error(data.detail||'Request failed');return data as T;
}
