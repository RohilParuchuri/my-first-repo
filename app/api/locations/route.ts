import { NextRequest, NextResponse } from 'next/server';
export const runtime='nodejs';
export async function GET(req:NextRequest){
 const q=req.nextUrl.searchParams.get('q')?.trim(); if(!q||q.length<2) return NextResponse.json([]);
 try{ const res=await fetch(`https://nominatim.openstreetmap.org/search?format=jsonv2&addressdetails=1&limit=6&q=${encodeURIComponent(q)}`,{headers:{'User-Agent':`Savor/1.0 (${process.env.SAVOR_CONTACT_EMAIL||'restaurant-discovery-app'})`},next:{revalidate:3600}}); if(!res.ok) throw new Error('Location lookup unavailable'); const data=await res.json(); return NextResponse.json(data.map((p:any)=>({display_name:p.display_name,lat:Number(p.lat),lon:Number(p.lon),boundingbox:p.boundingbox,type:p.type})),{headers:{'Cache-Control':'public, s-maxage=3600, stale-while-revalidate=86400'}}); }
 catch{return NextResponse.json({error:'Location search is temporarily unavailable.'},{status:503});}
}
