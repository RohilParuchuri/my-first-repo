import type { MoodProfile, Restaurant } from '@/types/restaurant';
export function rankPlaces(places:Restaurant[], mood:MoodProfile, center:{lat:number;lon:number}, query:string){
 const radians=(x:number)=>x*Math.PI/180;
 return places.map(p=>{
  const dLat=radians(p.lat-center.lat),dLon=radians(p.lon-center.lon); const a=Math.sin(dLat/2)**2+Math.cos(radians(center.lat))*Math.cos(radians(p.lat))*Math.sin(dLon/2)**2;
  const distance=6371*2*Math.atan2(Math.sqrt(a),Math.sqrt(1-a));
  const hay=(p.name+' '+p.cuisine+' '+p.tags.join(' ')).toLowerCase();
  const moodHits=[...mood.keywords,...mood.dishes,...mood.cuisines.filter(c=>c!=='Any cuisine').map(c=>c.toLowerCase())].filter(k=>hay.includes(k.toLowerCase())).length;
  const moodScore=Math.min(1,moodHits/3); const ratingScore=(p.rating??3.8)/5; const reviewScore=Math.min(1,Math.log10((p.reviews??10)+1)/3); const distanceScore=Math.max(0,1-distance/18); const openScore=p.isOpen===true?1:p.isOpen===false?0.15:.55; const priceScore=p.price===null?.55:(mood.price.includes(p.price)?1:.15);
  const score=Math.round((moodScore*.38+ratingScore*.20+reviewScore*.10+distanceScore*.13+openScore*.09+priceScore*.10)*100);
  return {...p,distance,score,why:''};
 }).sort((a,b)=>b.score-a.score).map(p=>({...p,why: ''}));
}
