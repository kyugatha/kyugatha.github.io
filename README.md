# Kyu Gatha website

Asli website: https://kyugatha-github-io.kyugatha.workers.dev (Cloudflare, `main` branch se apne aap banti hai). kyugatha.github.io kholne wale wahin bhej diye jaate hain.

Kyu Gatha ki website. Ye repo jo bhi `main` branch mein hai, wahi website par dikhta hai (badlav aane mein ek do minute lagte hain).

## Payment ke link kahan daalein

File: `assets/site.js`, sabse upar `LINKS`.

```js
var LINKS = {
  facebook:  'https://www.facebook.com/profile.php?id=61596124123358',
  skill3d:   '',   // 3D Horror, 399
  pro:       '',   // Pro, 699
  atoz:      '',   // A to Z, 999
  skill2d:   'files/kyu-gatha-2d-horror.zip',
  skillmyth: 'files/kyu-gatha-mythology.zip'
};
```

Link quotes ke beech daalte hi button apne aap chalu ho jaata hai. Khaali ho to "Launch ki khabar" ya "jald" dikhta hai.

## Kaunsi file kya hai

| Jagah | Kya hai |
|---|---|
| `index.html` | Saare page: Home, Free, Mythology, 2D, Packs (3D), Legal |
| `assets/site.css` | Rang, font, design |
| `assets/site.js` | Page badalna, back, forward, refresh, buttons, LINKS |
| `assets/bg.js` | Peeche ki chalti dhund aur chingaari |
| `assets/touch.js` | Tap effect. Size badalna ho to upar `var Z = .56;` |
| `assets/naya.js` | Laalten wala hero, kahani ki machine, mera referral code |
| `assets/prompts.js` | Free prompts aur 12 styles |
| `assets/img`, `assets/video`, `assets/fonts` | Tasveerein, chhote video, fonts (fonts ka licence: `assets/fonts/OFL.txt`) |
| `files/` | Free skills ki ZIP |

## Account aur login

`server/worker.js` login, orders aur account ka server hai. Database (`kyugatha-khaate`) Cloudflare D1 mein apne aap banta hai. Google login ke liye `wrangler.jsonc` mein `GOOGLE_CLIENT_ID` daalein. Us ke baad kyugatha@gmail.com se login karne par account page mein "Dukaan" khulti hai, jahan se orders ka haal badalta hai.

## Dhyan rakhein

- **Paid ZIP is repo mein kabhi na daalein.** Ye repo sabke liye khula hai, koi bhi file free mein utaar sakta hai. Paid files sirf payment wali jagah par rakhein.
- Referral code kitna kam karega: `assets/site.js` mein `REF_OFF`. Daam badlein to `RATE` aur `index.html` dono mein badlein.
- Naya domain lein to use `assets/site.js` ke `ASLI` mein jodna zaroori hai, warna website purane pate par bhej degi.
- 28 December 2026 se pehle wali website `purana-28-dec` branch mein hai.
- Purani website `old-design` branch mein surakshit hai.
- GitHub Pages online dukaan chalane ke liye nahi hai. Bechna shuru karne se pehle site ko Cloudflare Pages jaisi jagah par le jaayein.
