import type { MoodProfile, Restaurant } from '@/types/restaurant';
const rules: { words:string[]; tags:string[]; cuisines:string[]; vibes:string[]; dishes:string[]; keywords:string[] }[] = [
 {words:['sad','rainy','stressed','tired','comfort','cozy','homesick','rough day'],tags:['Comfort food','Cozy'],cuisines:['Italian','American','Chinese','Japanese'],vibes:['cozy','comfort','warm'],dishes:['soup','noodles','pasta','mac and cheese','ramen'],keywords:['soup','noodle','pasta','comfort','pizza']},
 {words:['date','romantic','fancy','anniversary','special'],tags:['Date night','A little special'],cuisines:['Italian','French','Japanese','Mediterranean'],vibes:['romantic','upscale','intimate'],dishes:['sushi','steak','small plates'],keywords:['wine','bistro','sushi','steak','fine']},
 {words:['gym','protein','workout','muscle','healthy','light','fresh'],tags:['Fresh & filling','Protein-forward'],cuisines:['Mediterranean','Japanese','Mexican','American'],vibes:['fresh','healthy'],dishes:['grilled chicken','salad','rice bowl','poke'],keywords:['grill','salad','bowl','chicken','poke']},
 {words:['cheap','budget',' broke','affordable','quick'],tags:['Wallet-friendly','Casual'],cuisines:['Mexican','Thai','Indian','Chinese'],vibes:['casual','quick'],dishes:['tacos','noodles','curry'],keywords:['taco','noodle','street','curry']},
 {words:['spicy','heat','hot','bold'],tags:['Bring the heat','Bold flavors'],cuisines:['Thai','Indian','Mexican','Korean','Sichuan'],vibes:['bold','lively'],dishes:['curry','wings','chili','kimchi'],keywords:['spicy','thai','indian','korean','curry']},
 {words:['hungover','brunch','breakfast','morning'],tags:['Brunch mood','Easy comfort'],cuisines:['American','Mexican','Cafe'],vibes:['relaxed','casual'],dishes:['eggs','pancakes','breakfast burrito'],keywords:['breakfast','brunch','diner','cafe']},
 {words:['group','friends','fun','birthday','celebrat'],tags:['Good energy','Group-friendly'],cuisines:['Mexican','Italian','Korean','American'],vibes:['lively','social'],dishes:['pizza','tacos','share plates'],keywords:['pizza','taco','bar','grill']}
];
export function interpretMood(text:string):MoodProfile {
 const lower=text.toLowerCase(); const matched=rules.filter(r=>r.words.some(w=>lower.includes(w)));
 const tags=[...new Set(matched.flatMap(x=>x.tags))];
 const cuisineWords=['Italian','French','Japanese','Mediterranean','Mexican','Thai','Indian','Chinese','Korean','American','Ethiopian','Vietnamese','Greek','Peruvian','Caribbean','Sichuan','Cafe'];
 const explicitCuisines=cuisineWords.filter(c=>lower.includes(c.toLowerCase()));
 const cuisines=[...new Set([...matched.flatMap(x=>x.cuisines),...explicitCuisines])];
 const vibes=[...new Set(matched.flatMap(x=>x.vibes))];
 const dishes=[...new Set(matched.flatMap(x=>x.dishes))];
 const keywords=[...new Set(matched.flatMap(x=>x.keywords))];
 const price=/(cheap|budget|affordable|inexpensive|under \$|low cost)/i.test(text)?[1,2]:/(fancy|upscale|splurge|special|luxury)/i.test(text)?[3,4]:[1,2,3];
 const dietary=['vegan','vegetarian','gluten-free','halal','kosher'].filter(x=>lower.includes(x));
 if(dietary.length)tags.push(...dietary.map(x=>x[0].toUpperCase()+x.slice(1)));
 if(/late|midnight|after hours/.test(lower))tags.push('Late-night friendly');
 if(/noodle|ramen|pho/.test(lower))dishes.push('noodles');
 if(!tags.length) tags.push('Something delicious','Worth the trip');
 if(!cuisines.length) cuisines.push('Any cuisine');
 if(!vibes.length) vibes.push('welcoming');
 return {tags,cuisines,price,vibes,dishes,dietary,openLate:/late|midnight|after hours/i.test(text),keywords};
}
export function explainFit(place:Restaurant,mood:MoodProfile,query:string){
 const terms=[...mood.keywords,...mood.dishes].filter(k=>(place.name+' '+place.cuisine+' '+place.tags.join(' ')).toLowerCase().includes(k));
 if(terms.length) return `A strong match for your ${query.toLowerCase()} mood, with ${terms[0]} on the menu or in its style.`;
 if(mood.vibes.includes('cozy')) return `A welcoming neighborhood option when you want something comforting and low-key.`;
 if(mood.vibes.includes('romantic')) return `A promising setting for a relaxed night out and a little change of pace.`;
 if(mood.vibes.includes('healthy')) return `A fresh option to help make your post-workout meal feel satisfying.`;
 return `A local ${place.cuisine.toLowerCase()} spot worth considering for the mood you're in.`;
}
