export type User={id:number;email:string;role:string;name:string};
export type Report={id:number;type:'missing'|'found';name:string;age:number;description:string;clothing:string;area:string;status:string;reporter_id:number;assigned_to:number|null;reported_at:string};
export type Match={id:number;missing_id:number;found_id:number;missing_name:string;found_name:string;score:number;signals:Record<string,number>;status:string;review_note:string};
