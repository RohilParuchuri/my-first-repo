import type { Metadata } from 'next';import './globals.css';
export const metadata:Metadata={title:'Savor — Good food for how you feel',description:'Tell Savor your mood. Find real local restaurants that fit the moment.',openGraph:{title:'Savor — Good food for how you feel',description:'Your cravings, understood.'}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
