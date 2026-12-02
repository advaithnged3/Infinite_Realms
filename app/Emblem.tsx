import React from "react";
import type {HeroCharacter} from "./character-pool";
const shapes:Record<string,React.ReactNode>={
ironman:<><path d="M50 30 100 17 150 30 159 78 140 143 100 174 60 143 41 78Z"/><path d="m65 65 23 9-6 19-22-6m75-22-23 9 6 19 22-6M100 89v35"/></>,
spider:<><path d="M100 25c-19 20-33 42-33 66 0 28 15 51 33 51s33-23 33-51c0-24-14-46-33-66Z"/><path d="M100 30v115M77 54 48 39m75 15 29-15M67 91 31 85m102 6 36-6M77 126l-25 26m71-26 25 26M83 69 100 83l17-14M80 107l20 14 20-14"/></>,
shield:<><path d="M100 18 159 42v48c0 42-26 70-59 91-33-21-59-49-59-91V42Z"/><path d="M100 37v122M49 83h102M65 50l70 94M135 50 65 144"/></>,
hammer:<><path d="M52 29h96v38H52zM75 67h50l-9 89h-32Z"/><path d="M38 45h124M100 156v17"/></>,
fist:<><path d="M48 150 40 122 43 99q3-13 16-12l4-36q2-13 15-12 12 1 12 14l-1 22 5-40q2-13 15-12 12 1 12 14l-1 37 7-29q3-12 15-9 11 3 8 15l-5 31 8-17q5-11 16-6 10 5 5 17l-15 36 3 33-18 16H72Z"/><path d="m60 90 1 30m28-42-1 30m27-28-5 28m24-7-8 25"/></>,
panther:<><path d="M34 48 52 25 76 40 100 27 124 40 148 25 166 48 153 120 100 170 47 120Z"/><path d="m49 73 31 9-12 18-24-8m107-19-31 9 12 18 24-8M100 69v56m-17 18 17-7 17 7"/></>,
claws:<><path d="M42 157 62 40l20 6-9 115M85 159 99 25l21 2-7 132M127 157l14-117 20 6-8 115"/></>,
storm:<><path d="m110 18-43 69h31l-8 95 44-113h-31Z"/><path d="M37 55q22-22 43 0m40 0q22-22 43 0"/></>,
chaos:<><path d="M100 18c11 26 40 31 50 55 14 34-16 77-50 109-34-32-64-75-50-109 10-24 39-29 50-55Z"/><path d="M52 96q25-25 48 0t48 0M64 124q18-18 36 0t36 0"/></>,
eye:<><path d="M20 100Q100 20 180 100q-80 80-160 0Z"/><circle cx="100" cy="100" r="28"/><circle cx="100" cy="100" r="9"/></>,
devil:<><path d="M42 52 28 19l42 24 30-12 30 12 42-24-14 33 3 65-31 51-30 12-30-12-31-51Z"/><path d="m60 93 27 8-10 14-20-5m83-17-27 8 10 14 20-5M85 142l15-8 15 8"/></>,
deadpool:<><circle cx="100" cy="100" r="70"/><path d="M100 30v140M42 65q30 4 43 35-13 31-43 35m116-70q-30 4-43 35 13 31 43 35"/><ellipse cx="66" cy="94" rx="19" ry="28"/><ellipse cx="134" cy="94" rx="19" ry="28"/></>,
star:<><path d="m100 14 20 58 62 1-49 37 18 61-51-36-51 36 18-61-49-37 62-1Z"/></>,
crescent:<><path d="M134 22C67 26 43 74 60 119c17 46 68 67 111 39-52 4-91-42-79-91 6-21 20-36 42-45Z"/></>,
flame:<><path d="M104 14c7 38-19 45-11 76 6 17 18 20 21 38 16-13 21-35 13-54 38 28 45 70 20 97-27 31-79 25-100-8-22-34-3-74 22-101 0 28 10 38 20 43 2-37 5-62 15-91Z"/></>,
widow:<><circle cx="100" cy="100" r="61"/><path d="M53 57q-35 15-25 57 9 31 39 30m80-87q35 15 25 57-9 31-39 30M67 78q33 22 0 44m66-44q-33 22 0 44"/></>,
arrow:<><path d="M100 18v150M72 48l28-30 28 30M60 81l40 40 40-40M83 139l17 29 17-29"/></>,
horn:<><path d="M50 35 28 12l5 58q2 26 23 38l-9 46 53 28 53-28-9-46q21-12 23-38l5-58-22 23-25-9-25 14-25-14Z"/><path d="M50 40q-1 36 27 51m73-51q1 36-27 51"/></>,
skull:<><path d="M100 20c-43 0-72 30-72 69 0 27 14 43 34 54v29h76v-29c20-11 34-27 34-54 0-39-29-69-72-69Z"/><circle cx="72" cy="91" r="16"/><circle cx="128" cy="91" r="16"/><path d="m88 127 12-18 12 18m-29 22v22m17-22v22m17-22v22"/></>,
doom:<><path d="M100 20 157 43l-7 69-20 42-30 25-30-25-20-42-7-69Z"/><path d="m57 78 33 10-8 19-29-7m90-22-33 10 8 19 29-7M100 100v34m-20 9 20-7 20 7M82 157l-5 11m23-10v15m23-15 5 11"/></>,
magnet:<><path d="M48 35v63a52 52 0 0 0 104 0V35h-33v63a19 19 0 0 1-38 0V35Z"/><path d="M48 58h33m38 0h33M42 21h45v30H42zm71 0h45v30h-45z"/></>,
goblin:<><path d="m34 47 30-25 36 16 36-16 30 25-16 82-50 47-50-47Z"/><path d="m52 77 33 9-12 16-26-7m101-18-33 9 12 16 26-7M85 130l15 12 15-12"/></>,
venom:<><path d="M100 20c-45 0-70 33-70 75 0 42 29 78 70 88 41-10 70-46 70-88 0-42-25-75-70-75Z"/><path d="m43 76 42 15-15 24-35-13m122-26-42 15 15 24 35-13M65 134q35 31 70 0"/></>,
carnage:<><path d="M100 18 155 50l-13 78-42 54-42-54-13-78Z"/><path d="m50 60 46 27-30 14 39 23-27 30m72-94-46 27 30 14-39 23 27 30M100 22v42"/></>,
ultron:<><path d="M100 18 155 47v72l-55 63-55-63V47Z"/><path d="m55 76 34 12-9 16-30-7m95-21-34 12 9 16 30-7M83 134h34M100 46v23"/></>,
crown:<><path d="m30 55 25 26 24-45 21 40 21-40 24 45 25-26-15 101H45Z"/><path d="M47 174h106"/></>,
mystique:<><path d="M100 19c-40 27-53 62-43 98 8 29 25 50 43 65 18-15 35-36 43-65 10-36-3-71-43-98Z"/><path d="m55 80 25 14-12 17-20-10m97-21-25 14 12 17 20-10"/></>,
phoenix:<><path d="M100 15 120 66 172 39 144 91 184 119 124 123 100 184 76 123 16 119 56 91 28 39 80 66Z"/><path d="M100 49v99"/></>,
cosmic:<><circle cx="100" cy="100" r="70"/><path d="m100 24 15 58 58 18-58 18-15 58-15-58-58-18 58-18Z"/></>,
galactus:<><path d="M100 18 128 40 157 47 149 78 163 111 133 130 120 165 100 150 80 165 67 130 37 111 51 78 43 47 72 40Z"/><path d="M63 68h74M70 89h60M80 111h40"/></>,
bat:<><path d="M8 72 43 91 36 52 77 78 100 37 123 78 164 52 157 91 192 72 179 126 150 147 129 131 100 161 71 131 50 147 21 126Z"/></>,
superman:<><path d="M100 20 172 52 158 120 100 174 42 120 28 52Z"/><path d="m54 61 46 16 46-16-10 47-36 35-36-35Z"/></>,
wonder:<><path d="m100 18 20 39 42-4-25 34 16 43-53-20-53 20 16-43-25-34 42 4Z"/><path d="M45 148q55 35 110 0"/></>,
flash:<><path d="m114 13-67 91h42l-8 83 72-108h-43Z"/><path d="M31 65h25m88 70h25"/></>,
lantern:<><path d="M100 25 151 54v92l-51 29-51-29V54Z"/><path d="M74 67h52M67 93h66M79 144v-31q21-21 42 0v31M100 93v34"/></>,
trident:<><path d="M100 170V46M70 20v47q0 28 30 28t30-28V20M100 95 40 49M100 95l60-46"/></>,
cyborg:<><path d="M100 20 157 49v67l-57 64-57-64V49Z"/><path d="M53 79h94M100 50v99m-27-44h54"/></>,
greenarrow:<><path d="M100 20v150m-35-116 35-34 35 34M51 85l49 42 49-42M76 151l24 19 24-19"/></>,
nightwing:<><path d="M16 67q42-24 84 17 42-41 84-17l-26 34-58-8-58 8Z"/><path d="M100 85v70"/></>,
batgirl:<><path d="M9 73 42 91 36 52 77 78 100 37 123 78 164 52 158 91 191 73 178 126 150 147 129 131 100 160 71 131 50 147 22 126Z"/><circle cx="100" cy="100" r="12"/></>,
robin:<><path d="M100 19 120 70l55-2-42 37 15 54-48-32-48 32 15-54-42-37 55 2Z"/></>,
harley:<><path d="M100 23 153 55 153 145 100 177 47 145 47 55Z"/><path d="m47 55 53 45 53-45M47 145l53-45 53 45"/></>,
joker:<><path d="M42 28q20 15 58 0 38 15 58 0l-12 63q-4 43-46 77-42-34-46-77Z"/><path d="m63 75 25 8-12 15m61-23-25 8 12 15M70 130q30 25 60 0"/></>,
lex:<><path d="M100 20 155 48v74l-55 55-55-55V48Z"/><path d="M70 75h60M70 100h60M70 125h60"/></>,
omega:<><path d="M100 25c-40 0-68 29-68 68 0 45 31 82 68 82s68-37 68-82c0-39-28-68-68-68Z"/><path d="M55 117h90M65 143q35-30 70 0M100 36v46"/></>,
deathstroke:<><path d="M100 18 155 45v77l-55 60-55-60V45Z"/><path d="M100 19v162M50 65l50 26 50-26"/></>,
reverseflash:<><path d="m112 13-68 92h43l-8 82 76-110h-46Z"/><path d="M22 60h28m100 80h28"/></>,
blackadam:<><path d="M100 22 120 68l50 3-38 34 12 53-44-29-44 29 12-53-38-34 50-3Z"/><path d="M100 71v57"/></>,
shazam:<><path d="M100 19 155 47v77l-55 57-55-57V47Z"/><path d="m108 48-38 60h27l-5 43 39-61h-27Z"/></>,
magic:<><path d="M100 20 117 75l55 25-55 25-17 55-17-55-55-25 55-25Z"/><circle cx="100" cy="100" r="22"/></>,
constantine:<><path d="M100 20 157 48v75l-57 52-57-52V48Z"/><path d="M70 75h60M100 75v70M78 115h44"/></>,
martian:<><path d="M100 20 145 46l-9 80-36 48-36-48-9-80Z"/><path d="M57 80h86M75 112l25 16 25-16"/></>,
raven:<><path d="M100 15 150 45l-10 85-40 45-40-45-10-85Z"/><circle cx="100" cy="99" r="23"/></>,
starfire:<><path d="m100 18 17 53 57 1-46 34 17 56-45-34-45 34 17-56-46-34 57-1Z"/><circle cx="100" cy="102" r="13"/></>,
scarab:<><path d="M100 22 145 51l15 59-60 65-60-65 15-59Z"/><path d="M100 25v146M45 76l55 24 55-24M48 131l52-31 52 31"/></>,
cat:<><path d="M31 70 37 18l38 34 25-12 25 12 38-34 6 52-15 59-54 38-54-38Z"/><path d="m54 88 32 10-9 16-27-8m96-18-32 10 9 16 27-8"/></>,
bane:<><path d="M100 20 154 46v70l-54 64-54-64V46Z"/><path d="M61 82h78M61 103h78M70 125h60M100 46v108"/></>,
brainiac:<><path d="M100 20 157 48v75l-57 55-57-55V48Z"/><path d="M65 70h70M65 95h70M65 120h70M100 48v104"/></>
};
const officialLogos:Record<string,string>={
"batman":"https://commons.wikimedia.org/wiki/Special:FilePath/Batman%20symbol.svg",
"hal-jordan":"https://commons.wikimedia.org/wiki/Special:FilePath/Green%20lantern.svg",
"john-stewart":"https://commons.wikimedia.org/wiki/Special:FilePath/Green%20lantern.svg",
"captain-america":"https://commons.wikimedia.org/wiki/Special:FilePath/Captain%20America%27s%20Shield%20%282010-present%29.svg",
"spider-man":"https://commons.wikimedia.org/wiki/Special:FilePath/Spider-Man-Logo.svg",
"hulk":"https://commons.wikimedia.org/wiki/Special:FilePath/Hulk-logo.svg",
"flash":"https://commons.wikimedia.org/wiki/Special:FilePath/The%20flash%20classic%20logo.png",
"iron-man":"https://commons.wikimedia.org/wiki/Special:FilePath/Iron%20Man%20-%202008%20movie%20logo.svg",
"black-panther":"https://commons.wikimedia.org/wiki/Special:FilePath/Black%20Panther%20Logo%20Black.svg",
"wonder-woman":"https://commons.wikimedia.org/wiki/Special:FilePath/Wonder%20woman%20golden%20logo.png",
"superman":"https://commons.wikimedia.org/wiki/Special:FilePath/Superman%20comics%20logo.png",
"supergirl":"https://commons.wikimedia.org/wiki/Special:FilePath/Superman%20comics%20logo.png",
"captain-marvel":"https://commons.wikimedia.org/wiki/Special:FilePath/Captain%20Marvel%20Logo.svg",
"deadpool":"https://commons.wikimedia.org/wiki/Special:FilePath/Deadpool%20%26%20Wolverine%20Logo%20%28Red%20and%20Yellow%29.svg",
"doctor-strange":"https://commons.wikimedia.org/wiki/Special:FilePath/Doctor-Strange-logo.svg",
"green-arrow":"https://commons.wikimedia.org/wiki/Special:FilePath/Green%20Arrow%20logo.svg",
"aquaman":"https://commons.wikimedia.org/wiki/Special:FilePath/Aquaman%20logo.svg",
"blue-beetle":"https://commons.wikimedia.org/wiki/Special:FilePath/Blue%20Beetle%20%28film%29%20logo.png",
"zatanna":"https://commons.wikimedia.org/wiki/Special:FilePath/ZatannaTitle.png"
};
export function HeroEmblem({character,size=100}:{character:HeroCharacter;size?:number}){
const logo=officialLogos[character.id];
if(logo)return <div className="hero-emblem-wrap" style={{width:size,height:size}}><img src={logo} alt={character.name+" official emblem"} loading="lazy"/></div>;
return <svg className="hero-emblem" width={size} height={size} viewBox="0 0 200 200" role="img" aria-label={character.name+" emblem"} focusable="false">
<defs>
<linearGradient id={"metal-"+character.id} x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#ffffff"/><stop offset="18%" stopColor={character.color}/><stop offset="48%" stopColor="#f7fbff"/><stop offset="72%" stopColor={character.color}/><stop offset="100%" stopColor="#17223d"/></linearGradient>
<radialGradient id={"disc-"+character.id} cx="28%" cy="18%" r="85%"><stop offset="0%" stopColor="#31496e"/><stop offset="54%" stopColor="#0a1730"/><stop offset="100%" stopColor="#020711"/></radialGradient>
<filter id={"depth-"+character.id} x="-30%" y="-30%" width="160%" height="170%"><feGaussianBlur in="SourceAlpha" stdDeviation="3" result="blur"/><feOffset in="blur" dx="0" dy="5" result="offset"/><feComponentTransfer><feFuncA type="linear" slope=".72"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>
</defs>
<circle cx="100" cy="100" r="92" className="emblem-ring"/>
<circle cx="100" cy="100" r="77" fill={"url(#disc-"+character.id+")"} className="emblem-inner"/>
<g transform="translate(0 6)" fill="#020711" stroke="#020711" strokeWidth="9" strokeLinejoin="round" strokeLinecap="round" opacity=".9">{shapes[character.mark]||shapes.star}</g>
<g fill={"url(#metal-"+character.id+")"} stroke="#ffffff" strokeWidth="3.8" strokeLinejoin="round" strokeLinecap="round" className="emblem-symbol" filter={"url(#depth-"+character.id+")"}>{shapes[character.mark]||shapes.star}</g>
<path d="M35 66 Q100 24 165 66" fill="none" stroke="rgba(255,255,255,.5)" strokeWidth="4" strokeLinecap="round" opacity=".55"/>
<circle cx="100" cy="100" r="91" fill="none" stroke={character.color} strokeWidth="3"/>
<circle cx="100" cy="100" r="86" fill="none" stroke="rgba(255,255,255,.24)" strokeWidth="1"/>
</svg>}
