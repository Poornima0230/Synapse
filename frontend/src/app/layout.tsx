import './globals.css';import type {Metadata} from 'next';import {PWARegister} from '@/components/PWARegister';
export const metadata:Metadata={title:'REUNITE | Safe reunification',description:'Missing-person and child reunification coordination',manifest:'/manifest.json'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><PWARegister/>{children}</body></html>}
