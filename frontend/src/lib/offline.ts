import {openDB} from 'idb';
const DB='reunite-offline',STORE='outbox';
async function db(){return openDB(DB,1,{upgrade(d){d.createObjectStore(STORE,{keyPath:'client_ref'})}})}
export async function queueReport(report:any){const d=await db();await d.put(STORE,report)}
export async function pendingReports(){const d=await db();return d.getAll(STORE)}
export async function removeQueued(ref:string){const d=await db();await d.delete(STORE,ref)}
