/* Kyu Gatha: free mythology prompts, awaaz ke tags aur 12 art styles */
(function () {
'use strict';
var $ = function (id) { return document.getElementById(id); };
if (!$('p-script')) return;
var store = {
  get: function (k, d) { try { var v = localStorage.getItem('kg_' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
  set: function (k, v) { try { localStorage.setItem('kg_' + k, JSON.stringify(v)); } catch (e) {} }
};
var esc = function (s) { return s.replace(/[&<>]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]; }); };

var SCRIPT_T = `Mujhe ek short vertical reel ka Hinglish voiceover script chahiye (Hindi, English letters mein).

Topic: {{TOPIC}}
Length: 60 se 75 second bolne layak (lagbhag 150 se 180 shabd).

Niyam:
1. Pehle 3 second mein ek zordaar hook ho jo scroll rok de.
2. Shuru mein ek sawaal uthao, aur uska jawab end ke paas do.
3. End mein share ya comment karne ki ek sachchi wajah do.
4. Chhote vaakya likho, jo bolne mein aasan hon.
5. Jo baat lok-manyata hai, wahan "maana jaata hai" ya "kehte hain" likho.
6. End mein batao ki ye katha kis granth ya source se hai, aur agar iske alag roop hain to wo bhi batao.

Script ke baad usi script ka doosra version do jisme ElevenLabs ke emotion tags lage hon, jaise [excited], [whisper], [serious], [short pause]. Har zaroori line par tag lagao aur bhaavnaon par poora zor do.`;

var MASTER_T = `Maine ek voiceover MP3 attach ki hai aur neeche uska script diya hai. Is awaaz par ek poori animated vertical reel banao aur mujhe MP4 file do.

SCRIPT (bina tags wala):
{{SCRIPT}}

STYLE:
{{STYLE}}

VIDEO:
- Size 1080x1920 (9:16), 30 fps, H.264 video aur AAC audio.
- Lambai awaaz jitni, end mein 1.5 second ka end card.

TIMING:
- Tum audio sun nahi sakte, isliye awaaz ke beech ke pause dhoondo aur script ki lines ko un pause se milao.
- Har scene pause par badle. Captions usi line ke saath aayein jo boli ja rahi hai.
- End mein batao ki timing kahan andaze se lagayi hai.

DRAWING:
- Saari tasveerein code se khud banao (SVG), koi photo ya internet ki image nahi.
- Kirdaar apne khud ke design ke hon. Kisi doosre creator, film ya TV show ke kirdaar copy mat karo.
- Ek kirdaar poori reel mein ek jaisa dikhe.

CAPTIONS:
- Hinglish mein, bade aur mote akshar, kaali outline ke saath, phone par aasani se padhne layak.
- Zaroori shabdon par caption bada aur peela ho.
- Bracket wale tags jaise [whisper] caption mein kabhi mat dikhana.

AUDIO:
- Awaaz ke neeche halka sangeet khud code se banao (koi copyrighted gaana nahi).
- Scene badalne aur zaroori palon par chhote sound effects.
- Jab awaaz chale, sangeet kaafi dheema ho jaye, taaki awaaz saaf sunai de.

WATERMARK:
- Upar daayein kone mein har frame par "{{HANDLE}}".

KAAM KA TAREEKA:
1. Pehle scene list banao (time, kya dikhega, caption).
2. Phir 6 preview frames dikhao aur unme jo galat lage khud theek karo.
3. Phir poori reel render karke MP4 do.
4. End mein batao: kaun si cheez tumhe pakki nahi lagi.`;

var STYLES = [
  { name: "Pattachitra", from: "Odisha", code: `ART STYLE (Odisha ki Pattachitra kala se prerit):
- Moti kaali outline, sapaat rang, side-profile chehre, badi badaam jaisi aankhein.
- Rang: gehra laal #B3261E, haldi peela #F2C744, neel #1F3A93, hara #2E7D4F, cream #F4E9D0.
- Kapdon aur background mein bindiyon aur phool-patti ke design.
- Chaaron taraf ek sajawati border jo har scene mein same rahe.
ANIMATION:
- Halka zoom, kirdaar dheere slide hokar aayein, phool aur bindiyan halki chamkein.` },
  { name: "Kathputli", from: "Rajasthan", code: `ART STYLE (Rajasthani kathputli se prerit):
- Har kirdaar lakdi ki gudiya jaisa: gol jodon wale haath-pair, bada sir, badi kaajal wali aankhein.
- Har kirdaar ke sir aur dono haathon se upar tak patle safed dhaage jaate dikhein.
- Kapde: chamkile laal, peele aur hare ghaghre aur angrakha, sunehri gota-patti ki kinari.
- Background: kathputli ka chhota manch, laal-peele parde, neeche lakdi ki patti, upar laltein ki garam roshni.
ANIMATION:
- Kirdaar thode jhatke ke saath, dhaagon se khinch kar chalein aur naachein.
- Sir aur haath alag-alag hilein; har scene parda khulne se shuru ho.` },
  { name: "Kahani kitaab", from: "1970s ki comic", code: `ART STYLE (purani Indian comic kitaab se prerit, kirdaar apne design ke):
- Saaf kaali ink outline, halki cross-hatching shading.
- Feeke rang: mitti laal #B5523B, sarson peela #D9A93F, neela #3D6E9E, peela-sa kaagaz #F1E3C2.
- Halftone bindiyon ki texture aur purane kaagaz jaisa rang, kinaron par halka bhoora daag.
- Har scene comic panel jaisa, mote kaale frame ke saath; caption peeli patti mein.
ANIMATION:
- Panel se panel par cut, page palatne jaisa transition, dheema zoom.` },
  { name: "Watercolor", from: "Naram, halke rang", code: `ART STYLE (naram pastel watercolor):
- Koi moti outline nahi.
- Rang: gulaabi #F4B6C2, lavender #C9B6E4, mint #BDE3D0, aasmani #B8D8F0, cream #FFF4E0.
- Watercolor ki halki dhulaai, kinaron par rang ka halka phailna, kaagaz ki grain texture.
- Gol, pyaare chehre, chhoti aankhein; baadal, phool aur chidiya.
ANIMATION:
- Dheemi fade, rang phailne jaisa transition, kirdaar halke se tairte hue.` },
  { name: "Madhubani", from: "Bihar", code: `ART STYLE (Bihar ki Madhubani kala se prerit):
- Double outline wali rekhaayein, har khaali jagah patterns se bhari ho.
- Badi machhli jaisi aankhein, side-profile chehre.
- Rang: laal, peela, hara, neela, gulaabi, kaali outline.
- Border mein machhli, mor, kamal aur bel-boote.
ANIMATION:
- Patterns ek-ek karke bharte hue dikhein, kirdaar dheere pop hon.` },
  { name: "Warli", from: "Maharashtra", code: `ART STYLE (Maharashtra ki Warli kala se prerit):
- Mitti jaisa laal-bhura background #8B4A2B, sirf safed rang ki aakritiyan.
- Insaan aur jaanwar tikon, gol aur lakeer se bane hon.
- Gol ghere mein naachte log, ped, suraj aur pahad.
- Chehre par koi detail nahi, sab saada aur jyamitiya.
ANIMATION:
- Aakritiyan safed chaak se banti hui dikhein, ghere wala naach dheere ghoome.` },
  { name: "Kalighat", from: "Bengal", code: `ART STYLE (Bengal ki Kalighat kala se prerit):
- Bade, gol, mulayam aakar; moti behti hui brush jaisi outline.
- Halka cream background, kam cheezein, kirdaar bada aur beech mein.
- Rang: neela, peela, laal, kaala, halki shading ke saath.
- Lambi aankhein aur bhaav bhare chehre.
ANIMATION:
- Brush stroke banne jaisa reveal, kirdaar par dheema zoom.` },
  { name: "Gond", from: "Madhya Pradesh", code: `ART STYLE (Madhya Pradesh ki Gond kala se prerit):
- Har aakar ke andar bindiyon aur chhoti lakeeron ka bharav.
- Jaanwar, ped aur pakshi bade aur rangeen.
- Chatak rang: peela, narangi, hara, neela, kaale background par.
- Ped ki shaakhaayein jaanwaron ke seengon jaisi phaili hon.
ANIMATION:
- Bindiyan ek-ek karke chamkein, patte aur pankh halke hilein.` },
  { name: "Pahari", from: "Himachal", code: `ART STYLE (Himachal ki Pahari aur Kangra miniature painting se prerit):
- Bahut baarik, naram outline.
- Komal hare pahad, kele aur aam ke ped, nadi, raat mein chaand.
- Rang: hara #6E8B3D, gehra neela #2B3A67, gulaabi #E7A2A6, sunehri #D4AF37, safed.
- Side-profile chehre, lambi aankhein, naazuk kapde.
- Chaaron taraf patli laal aur sunehri border, jaise miniature painting.
ANIMATION:
- Bahut dheemi pan, patte aur kapde halke hilein, door pahadon par dhund.` },
  { name: "Tanjore", from: "Tamil Nadu", code: `ART STYLE (Tamil Nadu ki Tanjore painting se prerit):
- Gol, bhare hue chehre; kirdaar beech mein bada, gehre laal ya hare background par.
- Gehne, mukut aur kapdon par sunehra rang aur laal-hare nag jade hon, ubhre hue lagein.
- Upar mehraab aur sunehre khambhe; chaaron taraf sunehra frame.
ANIMATION:
- Sone par chamak ki lakeer guzre, nag timtimayein, bahut dheema zoom.` },
  { name: "Chhaya kathputli", from: "Andhra Pradesh", code: `ART STYLE (Andhra ki chamde wali chhaya kathputli se prerit):
- Kirdaar rangeen chamde ki kathputli jaise: paardarshi laal, peele, hare rang, andar chhote chhedon ke design.
- Peeche safed parda, neeche se diye ki garam roshni, kinaron par andhera.
- Haath-pair jodon se jude, neeche se lakdi ki patli chhadiyan.
ANIMATION:
- Roshni ki halki jhilmil, kirdaar parde ke paas-door hon to parchhai badi-chhoti ho, jodon par jhatke wali harkat.` },
  { name: "Andheri roshni", from: "Andhera mahal, sunehri roshni", code: `ART STYLE (andhera, pauranik mahal jaisa maahaul):
- Background gehra neela-kaala #0B0D1A se neeche halka bhoora #2A1F16.
- Sunehri patli lakeeron se mahal ke khambhe aur mehraab, halke se dikhein.
- Upar se latakte diye aur taare, beech mein sunehri roshni ki kirnein, dhund ki parten.
- Kirdaar saaf outline mein, peeche halka sunehra glow.
ANIMATION:
- Diye jhilmilayein, dhund dheere bahe, sunehre kan upar uthein, glow saans ki tarah ghate-badhe.` }
];

var TAGS = [['excited', 'josh'], ['whispers', 'dheemi, raaz wali'], ['serious', 'gambhir'], ['calm', 'shaant'], ['curious', 'sawaal wala'], ['warmly', 'pyaar se'], ['nervous', 'ghabrahat'], ['sad', 'udaas'], ['slowly', 'dheere'], ['short pause', 'chhota ruk'], ['long pause', 'lamba ruk'], ['laughs', 'hansi']];

/* ---------- har style ka chhota chitra (SVG) ---------- */
function ring(n, r, f, o) { var s = ''; for (var i = 0; i < n; i++) { var a = i / n * Math.PI * 2 + (o || 0); s += f((50 + r * Math.cos(a)).toFixed(1), (50 + r * Math.sin(a)).toFixed(1), (a * 57.2958).toFixed(1), i); } return s; }
function dot(r, c) { return function (x, y, a, i) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (c.push ? c[i % c.length] : c) + '"/>'; }; }
function turn(n, d, o, at) { var s = ''; for (var i = 0; i < n; i++) s += '<path d="' + d + '" transform="rotate(' + (i * 360 / n + (o || 0)) + ' 50 50)" ' + at + '/>'; return s; }
var bg = function (c) { return '<rect width="100" height="100" fill="' + c + '"/>'; };
var ART = {
  'Pattachitra': bg('#a9231b') + ring(38, 45.5, dot(1.5, '#f7ead0')) + '<circle cx="50" cy="50" r="41.5" fill="none" stroke="#f2c230" stroke-width="1.6"/>' + ring(30, 37.5, dot(1.1, '#f7ead0')) +
    turn(10, 'M50 50C40 41 41 27 50 17C59 27 60 41 50 50Z', 0, 'fill="#f7ead0" stroke="#1a1208" stroke-width="1.2"') + turn(10, 'M50 50C43 43 44 34 50 27C56 34 57 43 50 50Z', 18, 'fill="#f2c230" stroke="#1a1208" stroke-width="1.1"') +
    turn(8, 'M50 50C45 46 46 40 50 35C54 40 55 46 50 50Z', 0, 'fill="#1f3a93" stroke="#1a1208" stroke-width="1"') + '<circle cx="50" cy="50" r="6" fill="#1e7a4b" stroke="#1a1208" stroke-width="1.2"/>' + ring(6, 3.4, dot(.8, '#f7ead0')),
  'Kathputli': bg('#f0b429') + turn(14, 'M50 50L45 -12L55 -12Z', 0, 'fill="#f8d272"') + '<path d="M37 0L36 34M50 0V22M63 0L64 34M20 0L27 84M80 0L73 84" stroke="#5b2a0a" stroke-width=".8" fill="none"/>' +
    '<path d="M22 100C24 84 36 75 50 75C64 75 76 84 78 100Z" fill="#b51f2e" stroke="#4a1208" stroke-width="1.4"/><path d="M42 75L50 100L58 75Z" fill="#1f7a4b"/><path d="M28 88Q50 78 72 88" stroke="#ffd24a" stroke-width="2.4" fill="none" stroke-dasharray="3 2"/>' +
    '<ellipse cx="50" cy="57" rx="17" ry="19" fill="#e39d5c" stroke="#4a1208" stroke-width="1.4"/><path d="M31 48C24 27 38 17 52 19C70 18 78 32 69 48C58 40 42 40 31 48Z" fill="#c8102e" stroke="#4a1208" stroke-width="1.4"/><path d="M35 40C44 30 58 29 67 38M40 27C48 23 58 24 66 30" stroke="#ffd24a" stroke-width="2" fill="none"/><path d="M58 21C60 10 68 8 71 12C71 18 66 23 60 24Z" fill="#1f7a4b"/>' +
    '<ellipse cx="42.5" cy="54" rx="5" ry="3.6" fill="#fff" stroke="#1a1208" stroke-width="1.2"/><ellipse cx="57.5" cy="54" rx="5" ry="3.6" fill="#fff" stroke="#1a1208" stroke-width="1.2"/><circle cx="43" cy="54" r="2.1"/><circle cx="57" cy="54" r="2.1"/><path d="M36 48Q42 45 47 48M53 48Q58 45 64 48" stroke="#1a1208" stroke-width="1.8" fill="none"/>' +
    '<path d="M32 62C38 58 46 63 50 65C54 63 62 58 68 62C66 69 56 70 50 67C44 70 34 69 32 62Z" fill="#1a1208"/><path d="M50 42V47" stroke="#c8102e" stroke-width="2"/><circle cx="32" cy="61" r="2.6" fill="#ffd24a"/><circle cx="68" cy="61" r="2.6" fill="#ffd24a"/>',
  'Kahani kitaab': (function () { var s = bg('#f3c64e'); for (var y = 0; y < 13; y++) for (var x = 0; x < 13; x++) s += '<circle cx="' + (x * 8.4 + (y % 2) * 4.2) + '" cy="' + (y * 8.2) + '" r="' + (.8 + 2.4 * (x / 13)).toFixed(1) + '" fill="#e58b2a"/>'; var p = ''; for (var i = 0; i < 28; i++) { var a = i / 28 * 6.2832, r = i % 2 ? 29 : 42 + (i % 4) * 1.6; p += (i ? 'L' : 'M') + (50 + r * Math.cos(a)).toFixed(1) + ' ' + (50 + r * Math.sin(a)).toFixed(1); } return s + '<path d="' + p + 'Z" fill="#c8281e" stroke="#1a1208" stroke-width="2.4" stroke-linejoin="round"/><circle cx="50" cy="50" r="22" fill="#fff3d0" stroke="#1a1208" stroke-width="2"/><text x="50" y="64" text-anchor="middle" font-family="Khand" font-weight="700" font-size="42" fill="#c8281e" stroke="#1a1208" stroke-width="1.6" paint-order="stroke">?!</text>'; })(),
  'Watercolor': '<filter id="wc" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency=".045" numOctaves="3" seed="4"/><feDisplacementMap in="SourceGraphic" scale="9"/><feGaussianBlur stdDeviation=".7"/></filter>' + bg('#fdf4ec') + '<g filter="url(#wc)"><rect x="-10" y="-10" width="120" height="70" fill="#cfe4f3"/><circle cx="66" cy="34" r="15" fill="#f7a98f" opacity=".9"/><circle cx="66" cy="34" r="22" fill="#f9cbb6" opacity=".5"/><path d="M-10 66C14 40 30 44 48 60C62 44 86 40 112 60V112H-10Z" fill="#c3b0e2" opacity=".85"/><path d="M-10 76C18 58 40 66 58 74C76 64 92 66 112 74V112H-10Z" fill="#9fcfb2" opacity=".9"/><path d="M-10 90C20 82 60 90 112 84V112H-10Z" fill="#f4b6c2" opacity=".85"/></g><path d="M24 30q4-4 7 0q4-4 7 0M36 20q3-3 5 0q3-3 5 0" stroke="#5b5478" stroke-width="1.3" fill="none"/>',
  'Madhubani': bg('#fff0cc') + '<circle cx="50" cy="50" r="46" fill="none" stroke="#1a1208" stroke-width="1.2"/>' + ring(32, 43, function (x, y, a) { return '<path d="M0 -3L2.600 2.400H-2.600Z" fill="#d4243a" transform="translate(' + x + ' ' + y + ') rotate(' + (+a + 90) + ')"/>'; }) + '<circle cx="50" cy="50" r="39.5" fill="none" stroke="#1a1208" stroke-width="1"/>' +
    '<path d="M40 33C46 20 58 20 63 36M40 67C46 80 58 80 63 64" fill="#1f8a4c" stroke="#1a1208" stroke-width="1.3"/><path d="M71 50L88 33C84 44 84 56 88 67Z" fill="#f0b429" stroke="#1a1208" stroke-width="1.4"/><path d="M76 50L85 40M76 50L85 60M77 50H84" stroke="#1a1208" stroke-width=".9"/><path d="M14 50C26 26 58 27 73 50C58 73 26 74 14 50Z" fill="#d4243a" stroke="#1a1208" stroke-width="1.7"/><path d="M14 50C20 38 27 33 33 32C39 42 39 58 33 68C27 67 20 62 14 50Z" fill="#f0b429" stroke="#1a1208" stroke-width="1.3"/>' +
    [[41, 40], [41, 48], [41, 56], [48, 36], [48, 44], [48, 52], [48, 60], [55, 40], [55, 48], [55, 56], [62, 45], [62, 52]].map(function (p) { return '<path d="M' + (p[0] - 3) + ' ' + p[1] + 'a3.400 3.600 0 0 0 0 7" fill="none" stroke="#fff0cc" stroke-width="1.3"/>'; }).join('') + '<circle cx="25" cy="47" r="4.2" fill="#fff" stroke="#1a1208" stroke-width="1.2"/><circle cx="25" cy="47" r="1.9"/><path d="M17 54q5 3 9 0" stroke="#1a1208" stroke-width="1.2" fill="none"/>',
  'Warli': bg('#7d3f22') + '<g fill="none" stroke="#fff" stroke-width="1.2"><circle cx="50" cy="50" r="5"/>' + turn(12, 'M50 42.500V38.500', 0, '') + '<path d="M50 50m-1 0a1 1 0 1 1 2 1a2.600 2.600 0 1 1-4-2" /></g>' + ring(9, 31, function (x, y, a) { return '<g transform="translate(' + x + ' ' + y + ') rotate(' + (+a + 90) + ')" fill="#fff"><circle cy="-11" r="2.5"/><path d="M-5 -8H5L0 0ZM0 -.500L5 7.500H-5Z"/><path d="M-5 -8L-10.500 -2M5 -8L10.500 -2M-2.500 7L-4.500 13H-7M2.500 7L4.500 13H7" stroke="#fff" stroke-width="1.150" fill="none"/></g>'; }) + ring(40, 47.500, dot(.8, '#fff')),
  'Kalighat': bg('#efe0bf') + '<path d="M20 42C16 22 24 13 29 12C35 20 41 23 50 23C59 23 65 20 71 12C76 13 84 22 80 42C86 66 70 86 50 86C30 86 14 66 20 42Z" fill="#e7a02f" stroke="#1a1208" stroke-width="2.6"/><g fill="none" stroke="#6b2f08" stroke-width="3.4" stroke-linecap="round"><path d="M50 27V37M41 29Q43 35 42 39M59 29Q57 35 58 39M24 56Q30 58 34 57M76 56Q70 58 66 57M25 64Q31 64 35 62M75 64Q69 64 65 62"/></g>' +
    '<path d="M27 47C31 39 41 39 45 48C40 54 31 54 27 47ZM55 48C59 39 69 39 73 47C69 54 60 54 55 48Z" fill="#fff" stroke="#1a1208" stroke-width="2"/><circle cx="37" cy="47.5" r="4"/><circle cx="63" cy="47.5" r="4"/><path d="M46 57H54L50 62Z" fill="#c8102e" stroke="#1a1208" stroke-width="1.4"/><path d="M22 71C36 61 62 61 74 70L86 62V80L74 72C62 81 36 81 22 71Z" fill="#8fb0bf" stroke="#1a1208" stroke-width="2"/><circle cx="31" cy="69.5" r="1.7"/><path d="M42 66q3 5 0 10M50 65q3 6 0 12M58 66q3 5 0 10" stroke="#1a1208" stroke-width="1.2" fill="none"/>',
  'Gond': bg('#141210') + ring(34, 46, dot(1.300, ['#f2b632', '#e0661b', '#2e9b5a'])) + '<g fill="none" stroke-linecap="round" stroke="#f2b632"><path d="M70 33C70 24 66 18 60 14M68 25C64 25 60 23 57 20M75 32C78 23 83 19 88 18M78 25C82 26 86 25 88 27" stroke-width="2.2"/></g>' + [[60, 13], [56, 19], [64, 17], [88, 17], [89, 27], [83, 20], [52, 22]].map(function (p) { return '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="2.6" ry="1.7" fill="#2e9b5a"/>'; }).join('') +
    '<path d="M36 62L33 84M43 65V85M58 64V85M65 60L68 84" stroke="#e0661b" stroke-width="4.6" stroke-linecap="round"/><path d="M24 53C24 42 38 40 52 42C60 43 64 40 67 34L72 31L82 36C82 40 77 41 74 42C72 50 72 66 52 67C36 68 24 64 24 53Z" fill="#e0661b"/><path d="M24 52C20 50 18 46 19 42" stroke="#e0661b" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="74" cy="36" r="1.5" fill="#141210"/>' +
    '<g fill="none" stroke="#ffe08a" stroke-width="1.5" stroke-dasharray="1.600 2.6" stroke-linecap="round"><path d="M28 53C30 46 42 45 52 46.500C62 48 68 44 70 38"/><path d="M28 57C36 52 54 52 70 48"/><path d="M31 61.500C40 57.500 56 58 69 54"/><path d="M36 84L38 64M44 84V66M58 84V66M66 82L64 62"/></g>',
  'Pahari': bg('#22316b') + ring(20, 38, dot(.7, '#f3e2b0'), .3) + '<circle cx="70" cy="24" r="9" fill="#f3e2b0"/><circle cx="66.5" cy="22" r="8.2" fill="#22316b"/><path d="M-4 62C12 38 26 40 38 54C50 34 70 36 80 52C88 44 96 46 104 54V104H-4Z" fill="#4c7a4a"/><path d="M-4 74C16 58 34 62 48 72C64 58 86 60 104 70V104H-4Z" fill="#7ba24f"/>' +
    [[10, 58], [20, 50], [30, 54], [48, 50], [58, 45], [70, 46], [84, 54], [92, 58], [12, 72], [24, 68], [84, 68], [94, 72]].map(function (p) { return '<path d="M' + p[0] + ' ' + p[1] + 'v6" stroke="#3b2a18" stroke-width="1"/><circle cx="' + p[0] + '" cy="' + (p[1] - 1) + '" r="3.8" fill="#24502f"/><circle cx="' + (p[0] - 1) + '" cy="' + (p[1] - 2) + '" r="1.3" fill="#6fa04b"/>'; }).join('') +
    '<path d="M40 82V64H62V82ZM38 64H64L62 60H40Z" fill="#fff8ea" stroke="#8a5a3a" stroke-width=".9"/><path d="M44 60C44 52 58 52 58 60Z" fill="#e58a8f" stroke="#8a5a3a" stroke-width=".9"/><path d="M51 52V47" stroke="#d4af37" stroke-width="1.6"/><path d="M46 82V73C46 68 56 68 56 73V82Z" fill="#7a2a3a"/><path d="M-4 90C20 82 40 92 60 87C80 82 92 88 104 86V104H-4Z" fill="#bcd6ea"/><path d="M8 95h16M38 94h20M72 93h16" stroke="#fff" stroke-width="1"/>',
  'Tanjore': '<radialGradient id="tj"><stop offset="0" stop-color="#ffe9a0"/><stop offset=".55" stop-color="#b9331f"/><stop offset="1" stop-color="#5e0f13"/></radialGradient>' + bg('#6f1216') + '<rect x="26" y="20" width="48" height="74" fill="url(#tj)"/><path d="M14 96V46C14 22 30 9 50 9C70 9 86 22 86 46V96H74V50C74 33 64 22 50 22C36 22 26 33 26 50V96Z" fill="#d9ab2c" stroke="#8a6512" stroke-width="1.4"/>' +
    (function () { var s = ''; for (var i = 0; i < 15; i++) { var a = Math.PI * (1 + i / 14), x = 50 + 30 * Math.cos(a), y = 47 + 31 * Math.sin(a); s += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="2.1" fill="' + ['#c8102e', '#1f7a4b', '#fff6df'][i % 3] + '" stroke="#8a6512" stroke-width=".6"/>'; } for (i = 0; i < 6; i++) s += '<circle cx="20" cy="' + (56 + i * 7) + '" r="1.9" fill="' + ['#1f7a4b', '#c8102e'][i % 2] + '"/><circle cx="80" cy="' + (56 + i * 7) + '" r="1.9" fill="' + ['#1f7a4b', '#c8102e'][i % 2] + '"/>'; return s; })() +
    '<path d="M50 36C55 43 54 49 50 51C46 49 45 43 50 36Z" fill="#fff3b8" stroke="#ff9d12" stroke-width="1.4"/><path d="M34 52C36 60 44 62 50 62C56 62 64 60 66 52Z" fill="#e9bb3a" stroke="#8a6512" stroke-width="1.3"/><path d="M47 62H53L55 82H45ZM38 84H62L66 91H34Z" fill="#e9bb3a" stroke="#8a6512" stroke-width="1.3"/><circle cx="50" cy="71" r="3.2" fill="#c8102e"/>',
  'Chhaya kathputli': '<radialGradient id="ck"><stop offset="0" stop-color="#fff0bd"/><stop offset="1" stop-color="#de8426"/></radialGradient><rect width="100" height="100" fill="url(#ck)"/>' + (function () { var s = ''; for (var a = -96; a <= 96; a += 24) s += '<g transform="rotate(' + a + ' 50 74)"><path d="M50 74C43 54 42 28 50 14C58 28 57 54 50 74Z" fill="#1c0f08"/><circle cx="50" cy="26" r="4" fill="#e23420"/><circle cx="50" cy="26" r="1.7" fill="#ffd24a"/><circle cx="50" cy="36" r="1.5" fill="#ffd24a"/><circle cx="50" cy="42" r="1.2" fill="#5fc58a"/><circle cx="50" cy="47.5" r="1" fill="#ffd24a"/></g>'; return s; })() +
    '<path d="M40 92C36 76 40 66 47 60C45 52 46 44 52 43C57 43 58 47 56.500 50L63 53L56 55C56 63 64 74 59 92Z" fill="#1c0f08" stroke="#de8426" stroke-width="1"/><circle cx="52.5" cy="48" r="1.4" fill="#ffd24a"/><path d="M50 43L46 35M52 43V34M54 43L58 36" stroke="#1c0f08" stroke-width="1.2"/><circle cx="46" cy="34.5" r="1.5"/><circle cx="52" cy="33" r="1.5"/><circle cx="58.5" cy="35" r="1.5"/><circle cx="49" cy="68" r="1.3" fill="#ffd24a"/><circle cx="50" cy="74" r="1.6" fill="#e23420"/><circle cx="50" cy="81" r="1.3" fill="#ffd24a"/><path d="M50 90V100" stroke="#1c0f08" stroke-width="2"/>',
  'Andheri roshni': '<linearGradient id="an" x2="0" y2="1"><stop offset="0" stop-color="#fff0b5"/><stop offset="1" stop-color="#ff9a1f"/></linearGradient><radialGradient id="ag"><stop offset="0" stop-color="#ffb84a" stop-opacity=".75"/><stop offset="1" stop-color="#ffb84a" stop-opacity="0"/></radialGradient>' + bg('#0b0e22') + '<circle cx="50" cy="52" r="48" fill="url(#ag)"/><path d="M0 0H100V100H0Z M33 74V42C33 27 41 18 50 18C59 18 67 27 67 42V74Z" fill="#141733" fill-rule="evenodd"/><path d="M33 74V42C33 27 41 18 50 18C59 18 67 27 67 42V74Z" fill="url(#an)"/><path d="M33 74H67L94 100H6Z" fill="#ffb13a" opacity=".38"/>' +
    '<path d="M27 78V40C27 22 38 12 50 12C62 12 73 22 73 40V78" fill="none" stroke="#2b2f5e" stroke-width="3"/><path d="M14 20V84M20 20V84M80 20V84M86 20V84" stroke="#232755" stroke-width="3.4"/><path d="M42 74C42 60 45 52 50 50C55 52 58 60 58 74Z" fill="#120a06"/><circle cx="50" cy="46" r="5" fill="#120a06"/><path d="M38 90C40 95 60 95 62 90Z" fill="#120a06"/><path d="M50 78C53 83 52 87 50 88C48 87 47 83 50 78Z" fill="#fff3b8"/>'
};

var st = { topic: store.get('topic', ''), handle: store.get('handle', ''), scr: store.get('scr', ''), style: store.get('style', -1) };
if (!STYLES[st.style]) st.style = -1;

function renderScript() {
  var t = st.topic.trim(), p = SCRIPT_T.split('{{TOPIC}}');
  $('p-script').innerHTML = esc(p[0]) + '<mark class="' + (t ? 'set' : '') + '">' + esc(t || '[APNA SAWAAL, jaise "Hanuman ji ka rang narangi kyun hai?"]') + '</mark>' + esc(p[1]);
}
$('topic').value = st.topic;
$('topic').addEventListener('input', function (e) { st.topic = e.target.value; store.set('topic', st.topic); renderScript(); });

function renderMaster() {
  var h = st.handle.trim(), s = st.scr.trim(), y = STYLES[st.style];
  var map = {
    SCRIPT: s ? [s, 1] : ['[YAHAN APNA SCRIPT PASTE KAREIN]', 0],
    STYLE: y ? [y.code, 1] : ['[NEECHE 12 STYLES MEIN SE EK CHUNEIN, CODE YAHAN AA JAYEGA]', 0],
    HANDLE: h ? [h.charAt(0) === '@' ? h : '@' + h, 1] : ['[@APNA_HANDLE]', 0]
  };
  $('p-master').innerHTML = esc(MASTER_T).replace(/\{\{(SCRIPT|STYLE|HANDLE)\}\}/g, function (_, k) { return '<mark class="' + (map[k][1] ? 'set' : '') + '">' + esc(map[k][0]) + '</mark>'; });
  $('mstatus').textContent = y ? y.name : 'Master prompt';
  document.querySelectorAll('.st').forEach(function (c, i) { c.setAttribute('aria-pressed', String(i === st.style)); });
  $('stp').hidden = !y; if (y) { $('stn').textContent = y.name + ' ka code'; $('p-style').textContent = y.code; }
}
$('handle').value = st.handle; $('scr').value = st.scr;
$('handle').addEventListener('input', function (e) { st.handle = e.target.value; store.set('handle', st.handle); renderMaster(); });
$('scr').addEventListener('input', function (e) { st.scr = e.target.value; store.set('scr', st.scr); renderMaster(); });

STYLES.forEach(function (s, i) {
  var b = document.createElement('button'); b.type = 'button'; b.className = 'st';
  b.innerHTML = '<i aria-hidden="true"><svg viewBox="0 0 100 100">' + (ART[s.name] || '') + '</svg></i><b>' + esc(s.name) + '</b><span>' + esc(s.from) + '</span>';
  b.addEventListener('click', function () {
    var was = st.style === i; st.style = was ? -1 : i; store.set('style', st.style); renderMaster();
    if (!was) window.kgToast(s.name + ' master prompt mein lag gaya.');
  });
  $('grid').appendChild(b);
});

var lab = $('labtext');
TAGS.forEach(function (t) {
  var li = document.createElement('li'), b = document.createElement('button'); b.type = 'button';
  b.innerHTML = '<b>[' + t[0] + ']</b> ' + t[1];
  b.addEventListener('click', function () {
    var ins = '[' + t[0] + '] ', a = lab.selectionStart, z = lab.selectionEnd;
    lab.value = lab.value.slice(0, a) + ins + lab.value.slice(z); lab.focus({ preventScroll: true }); lab.setSelectionRange(a + ins.length, a + ins.length);
  });
  li.appendChild(b); $('tags').appendChild(li);
});
renderScript(); renderMaster();
})();
