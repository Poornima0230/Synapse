'use client';
import Link from 'next/link';import {usePathname,useRouter} from 'next/navigation';import {Shield,LayoutDashboard,Users,ClipboardList,ScanLine,GitMerge,History,LogOut} from 'lucide-react';
const links=[['/dashboard','Dashboard',LayoutDashboard],['/people','Registration',Users],['/cases','Cases',ClipboardList],['/volunteer','Volunteer',ScanLine],['/matches','Match review',GitMerge],['/audit','Audit trail',History]];
export default function AppShell({children}:{children:React.ReactNode}){
 const path=usePathname(),router=useRouter();
 function logout(){localStorage.removeItem('reunite_token');localStorage.removeItem('reunite_user');router.push('/login')}
 return <div className="shell"><aside className="sidebar"><div className="brand flex items-center gap-2"><Shield/> REUNITE</div><p className="text-xs text-emerald-100/60 mt-2 mb-9 tracking-widest">SAFE REUNIFICATION</p>{links.map(([href,label,Icon]:any)=><Link key={href} href={href} className={`navlink ${path===href?'active':''}`}><Icon size={18}/>{label}</Link>)}<button onClick={logout} className="navlink mt-10 w-full text-left"><LogOut size={18}/>Sign out</button><div className="absolute bottom-6 text-xs text-emerald-100/50">Field coordination workspace</div></aside><main className="main">{children}</main><nav className="mobilebar">{links.filter(([h])=>['/dashboard','/cases','/volunteer','/people'].includes(h as string)).map(([h,l]:any)=><Link key={h} href={h}>{l}</Link>)}</nav></div>
}
