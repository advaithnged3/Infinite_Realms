import React from "react";
import type {HeroCharacter} from "./character-pool";
const officialLogos:Record<string,string>={
"batman":"https://commons.wikimedia.org/wiki/Special:FilePath/Batman%20symbol.svg",
"superman":"https://commons.wikimedia.org/wiki/Special:FilePath/Superman%20shield.svg",
"wonder-woman":"https://commons.wikimedia.org/wiki/Special:FilePath/Wonder%20woman%20logo%20and%20emblem.png",
"hal-jordan":"https://commons.wikimedia.org/wiki/Special:FilePath/Green%20lantern.svg",
"john-stewart":"https://commons.wikimedia.org/wiki/Special:FilePath/Green%20lantern.svg",
"captain-america":"https://commons.wikimedia.org/wiki/Special:FilePath/Captain%20America%27s%20shield.svg",
"hulk":"https://commons.wikimedia.org/wiki/Special:FilePath/Hulk-logo.svg",
"spider-man":"https://commons.wikimedia.org/wiki/Special:FilePath/Spider-Man-Logo.svg",
"flash":"https://commons.wikimedia.org/wiki/Special:FilePath/The%20flash%20classic%20logo.png",
"black-panther":"https://commons.wikimedia.org/wiki/Special:FilePath/Black%20Panther%20Logo%20Black.svg",
"doctor-strange":"https://commons.wikimedia.org/wiki/Special:FilePath/Doctor-Strange-logo.svg",
"captain-marvel":"https://commons.wikimedia.org/wiki/Special:FilePath/Captain%20Marvel%20Logo.svg",
"deadpool":"https://commons.wikimedia.org/wiki/Special:FilePath/Deadpool%20%26%20Wolverine%20Logo%20%28Red%20and%20Yellow%29.svg",
"iron-man":"https://commons.wikimedia.org/wiki/Special:FilePath/Iron%20Man%20-%202008%20movie%20logo.svg",
"green-arrow":"https://commons.wikimedia.org/wiki/Special:FilePath/Green%20Arrow%20logo.svg",
"aquaman":"https://commons.wikimedia.org/wiki/Special:FilePath/Aquaman%20logo.svg"
};
const portraitPages:Record<string,string>={
"iron-man":"Iron Man (character)","thor":"Thor (Marvel Comics)","wolverine":"Wolverine (character)","storm":"Storm (Marvel Comics)","scarlet-witch":"Scarlet Witch","doctor-strange":"Doctor Strange","daredevil":"Daredevil (Marvel Comics)","deadpool":"Deadpool","captain-marvel":"Carol Danvers","moon-knight":"Moon Knight","ghost-rider":"Ghost Rider","black-widow":"Black Widow (Natasha Romanova)","hawkeye":"Hawkeye (Clint Barton)","loki":"Loki (Marvel Comics)","thanos":"Thanos","doctor-doom":"Doctor Doom","magneto":"Magneto (Marvel Comics)","green-goblin":"Green Goblin","venom":"Venom (character)","carnage":"Carnage (comics)","ultron":"Ultron","kingpin":"Kingpin (character)","mystique":"Mystique (comics)","phoenix":"Jean Grey","silver-surfer":"Silver Surfer","galactus":"Galactus",
"supergirl":"Supergirl","cyborg":"Cyborg (DC Comics)","green-arrow":"Green Arrow","nightwing":"Nightwing","batgirl":"Batgirl","robin":"Robin (character)","harley-quinn":"Harley Quinn","joker":"Joker (character)","lex-luthor":"Lex Luthor","darkseid":"Darkseid","deathstroke":"Deathstroke","reverse-flash":"Reverse-Flash","black-adam":"Black Adam","shazam":"Shazam (DC Comics)","zatanna":"Zatanna","constantine":"John Constantine","martian-manhunter":"Martian Manhunter","raven":"Raven (DC Comics)","starfire":"Starfire (Teen Titans)","blue-beetle":"Blue Beetle","catwoman":"Catwoman","bane":"Bane (DC Comics)","brainiac":"Brainiac (character)"
};
export function HeroEmblem({character,size=100}:{character:HeroCharacter;size?:number}){
const [portrait,setPortrait]=React.useState<string|null>(null);
const [logoFailed,setLogoFailed]=React.useState(false);
React.useEffect(()=>{let active=true;const title=portraitPages[character.id]||character.name;fetch("https://en.wikipedia.org/api/rest_v1/page/summary/"+encodeURIComponent(title)).then(r=>r.ok?r.json():null).then(data=>{if(active&&data?.thumbnail?.source)setPortrait(data.thumbnail.source)}).catch(()=>{});return()=>{active=false}},[character.id,character.name]);
const logo=officialLogos[character.id];
const src=logo&&!logoFailed?logo:portrait;
return <div className="hero-emblem-wrap" style={{width:size,height:size}} role="img" aria-label={character.name+(logo&&!logoFailed?" official emblem":" portrait")}>
{src?<img className="hero-emblem-image" src={src} alt="" onError={()=>{if(logo&&!logoFailed)setLogoFailed(true);else setPortrait(null)}}/>:<span className="hero-portrait-fallback">{character.name.split(/\s+/).map(x=>x[0]).slice(0,2).join("")}</span>}
</div>;
}
