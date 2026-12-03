'use client';
import {MapContainer,TileLayer,Marker,Popup,useMap} from 'react-leaflet';
import L from 'leaflet';import 'leaflet/dist/leaflet.css';import {useEffect} from 'react';import type {Restaurant} from '@/types/restaurant';
const pin=L.divIcon({className:'savor-pin-wrap',html:'<span class="savor-pin"></span>',iconSize:[22,22],iconAnchor:[11,11]});
function Recenter({center}:{center:[number,number]}){const map=useMap();useEffect(()=>{map.setView(center,13)},[center,map]);return null;}
export default function MapView({places,center,onSelect}:{places:Restaurant[];center:[number,number];onSelect:(id:string)=>void}){return <div className="map-shell"><MapContainer center={center} zoom={13} scrollWheelZoom className="savor-map"><TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"/><Recenter center={center}/>{places.map(p=><Marker key={p.id} position={[p.lat,p.lon]} icon={pin}><Popup><div className="map-popup"><b>{p.name}</b><span>{p.cuisine}</span><button onClick={()=>onSelect(p.id)}>View restaurant</button></div></Popup></Marker>)}</MapContainer></div>}
