import type { MoodProfile, Restaurant } from '@/types/restaurant';
export function rankPlaces(places:Restaurant[], mood:MoodProfile, center:{lat:number;lon:number}, _query:string){
 const radians=(x:number)=>x*Math.PI/180;
 return places.map(p=>{
  const dLat=radians(p.lat-center.lat),dLon=radians(p.lon-center.lon);const a=Math.sin(dLat/2)**2+Math.cos(radians(center.lat))*Math.cos(radians(p.lat))*Math.sin(dLon/2)**2;
  const distance=6371*2*Math.atan2(Math.sqrt(a),Math.sqrt(1-a));
  const hay=(p.name+' '+p.cuisine+' '+p.tags.join(' ')).toLowerCase();
  const moodHits=[...mood.keywords,...mood.dishes,...mood.cuisines.filter(c=>c!=='Any cuisine').map(c=>c.toLowerCase())].filter(k=>hay.includes(k.toLowerCase())).length;
  const parts:[number,number][]=[[Math.min(1,moodHits/3),.44],[Math.max(0,1-distance/18),.20],[p.isOpen===true?1:p.isOpen===false?.15:.55,.12],[p.price===null?.55:(mood.price.includes(p.price)?1:.15),.10]];
  // Missing ratings never receive an invented default score.
  if(p.rating!==null)parts.push([Math.max(0,Math.min(1,p.rating/5)),.10]);
  if(p.reviews!==null)parts.push([Math.min(1,Math.log10(p.reviews+1)/3),.04]);
  const totalWeight=parts.reduce((sum,x)=>sum+x[1],0);const score=Math.round(parts.reduce((sum,x)=>sum+x[0]*x[1],0)/totalWeight*100);
  return {...p,distance,score,why:''};
 }).sort((a,b)=>b.score-a.score);
}
