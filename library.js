/* =========================================================================
   Wordcut Studio: built-in Jack library
   Original characters and background scenes, drawn here as SVG so the app
   ships no third-party artwork. Each character sits on a transparent
   background (600×720, shoulders touching the bottom edge); each scene is a
   1920×1080 backdrop. The app rasterizes them to PNG when you add one.
   ========================================================================= */
(function () {
  const INK = '#151515';
  const SKIN = '#f3efe8', NPC = '#b8bcc2', RED = '#f0a19a';
  const svg = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${body}</svg>`;
  const st = (w = 5) => `stroke="${INK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;

  /* ---------- Characters ---------- */
  const HEAD = 'M178 300 C170 175 250 108 322 110 C412 113 458 192 452 292 C449 362 432 420 397 456 C366 487 331 497 301 495 C254 492 214 466 194 426 C181 397 180 346 178 300 Z';
  const EARS = `<path d="M182 288 C158 282 148 302 154 326 C160 348 176 356 188 350" fill="${'{SKIN}'}" ${st()}/><path d="M448 282 C472 276 482 298 476 322 C470 344 454 352 442 346" fill="${'{SKIN}'}" ${st()}/>`;
  const shirt = (fill, extra = '') => `<path d="M112 722 C116 612 172 560 252 538 L350 538 C430 560 486 612 490 722 Z" fill="${fill}" ${st()}/>${extra}`;
  const neck = skin => `<path d="M256 470 L252 548 C280 566 322 566 350 548 L346 470 Z" fill="${skin}" ${st()}/>`;
  const NOSE = `<path d="M312 292 C306 318 300 336 292 352 C300 360 314 360 322 352" fill="none" ${st(4.5)}/>`;

  // Build a character: skin color, shirt, face features, and optional layers behind / on top of the head.
  function jack({ skin = SKIN, shirtFill = '#ffffff', shirtExtra = '', face = '', behind = '', top = '', blush = false }) {
    const ears = EARS.split("{SKIN}").join(skin);
    const cheeks = blush ? `<ellipse cx="238" cy="372" rx="26" ry="14" fill="#f2a3a3" opacity="0.7"/><ellipse cx="384" cy="368" rx="26" ry="14" fill="#f2a3a3" opacity="0.7"/>` : '';
    return svg(600, 720, `${behind}${shirt(shirtFill, shirtExtra)}${neck(skin)}${ears}<path d="${HEAD}" fill="${skin}" ${st()}/>${cheeks}${face}${top}`);
  }

  // Face parts
  const sadBrows = `<path d="M222 240 C240 230 258 226 276 218" fill="none" ${st(5)}/><path d="M340 216 C358 224 376 230 394 240" fill="none" ${st(5)}/>`;
  const flatBrows = `<path d="M222 236 C244 230 262 230 280 232" fill="none" ${st(5)}/><path d="M336 232 C354 230 372 230 394 236" fill="none" ${st(5)}/>`;
  const highBrows = `<path d="M220 222 C238 204 262 198 282 204" fill="none" ${st(5)}/><path d="M334 204 C354 198 378 204 396 222" fill="none" ${st(5)}/>`;
  const angryBrows = `<path d="M220 228 L284 254" fill="none" ${st(7)}/><path d="M396 228 L332 254" fill="none" ${st(7)}/>`;
  const tiredEyes = `<path d="M232 272 C246 264 264 264 278 272" fill="none" ${st(4.5)}/><path d="M236 278 C248 288 266 288 276 278" fill="none" ${st(3)}/><circle cx="257" cy="280" r="5" fill="${INK}"/>
    <path d="M338 272 C352 264 370 264 384 272" fill="none" ${st(4.5)}/><path d="M340 278 C352 288 370 288 380 278" fill="none" ${st(3)}/><circle cx="361" cy="280" r="5" fill="${INK}"/>
    <path d="M236 298 C250 306 266 306 278 298" fill="none" stroke="#8a8378" stroke-width="3" stroke-linecap="round"/><path d="M340 298 C354 306 370 306 382 298" fill="none" stroke="#8a8378" stroke-width="3" stroke-linecap="round"/>`;
  const openEyes = `<ellipse cx="256" cy="276" rx="20" ry="13" fill="#fff" ${st(4)}/><circle cx="258" cy="277" r="6" fill="${INK}"/>
    <ellipse cx="362" cy="276" rx="20" ry="13" fill="#fff" ${st(4)}/><circle cx="364" cy="277" r="6" fill="${INK}"/>`;
  const wideEyes = `<circle cx="254" cy="274" r="24" fill="#fff" ${st(4)}/><circle cx="254" cy="276" r="4" fill="${INK}"/>
    <circle cx="364" cy="274" r="24" fill="#fff" ${st(4)}/><circle cx="364" cy="276" r="4" fill="${INK}"/>`;
  const happyEyes = `<path d="M232 280 C242 262 266 262 278 280" fill="none" ${st(5)}/><path d="M338 280 C348 262 372 262 384 280" fill="none" ${st(5)}/>`;
  const smugEyes = `<path d="M230 274 L282 270" fill="none" ${st(5)}/><path d="M236 276 C246 290 270 290 278 274" fill="#fff" ${st(4)}/><circle cx="272" cy="279" r="5" fill="${INK}"/>
    <path d="M336 270 L388 274" fill="none" ${st(5)}/><path d="M340 274 C350 290 374 290 382 276" fill="#fff" ${st(4)}/><circle cx="376" cy="279" r="5" fill="${INK}"/>`;
  const dotEyes = `<circle cx="256" cy="276" r="7" fill="${INK}"/><circle cx="362" cy="276" r="7" fill="${INK}"/>`;
  const tears = `<path d="M246 300 C238 322 236 340 244 352 C252 340 252 322 246 300 Z" fill="#7cc4f4" stroke="#3a86c0" stroke-width="3"/><path d="M372 300 C364 330 362 360 372 380 C382 360 380 330 372 300 Z" fill="#7cc4f4" stroke="#3a86c0" stroke-width="3"/>`;
  const frown = `<path d="M262 412 C284 398 318 396 346 410" fill="none" ${st(5)}/>`;
  const flatMouth = `<path d="M266 406 L340 404" fill="none" ${st(5)}/>`;
  const smile = `<path d="M240 386 C270 430 336 432 372 384" fill="#fff" ${st(5)}/><path d="M244 392 C300 404 330 402 368 390" fill="none" ${st(3)}/>`;
  const grin = `<path d="M256 398 C284 418 324 418 352 396" fill="none" ${st(5)}/>`;
  const smirk = `<path d="M268 410 C298 414 326 406 352 388" fill="none" ${st(5)}/>`;
  const yell = `<path d="M252 382 C262 366 346 364 356 382 C364 420 340 458 304 458 C268 458 244 420 252 382 Z" fill="#5a1717" ${st(5)}/><path d="M258 384 C290 378 322 378 352 384 L350 396 C320 392 290 392 260 396 Z" fill="#fff"/><path d="M276 444 C292 432 316 432 332 444 C322 454 286 454 276 444 Z" fill="#e06a6a"/>`;
  const gasp = `<ellipse cx="304" cy="410" rx="34" ry="42" fill="#5a1717" ${st(5)}/><path d="M282 436 C294 428 314 428 326 436 C318 448 290 448 282 436 Z" fill="#e06a6a"/>`;
  const stubble = (() => { let d = ''; const pts = [[236,420],[252,440],[272,456],[296,462],[320,460],[344,452],[364,436],[378,416],[226,398],[388,396],[262,428],[288,446],[316,446],[340,434],[300,474]]; for (const [x, y] of pts) d += `<circle cx="${x}" cy="${y}" r="2.6" fill="#555"/>`; return d; })();
  const veins = `<path d="M394 182 L410 196 L398 204 L414 214" fill="none" stroke="#c0392b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
  const sweat = `<path d="M430 220 C420 244 420 260 430 268 C440 260 440 244 430 220 Z" fill="#7cc4f4" stroke="#3a86c0" stroke-width="3"/>`;

  // Hats, hair and props
  const beanie = `<path d="M170 262 C166 150 246 92 318 92 C404 94 466 160 460 262 Z" fill="#1d1d1f" ${st()}/><path d="M162 246 C250 226 380 224 466 246 L466 284 C380 262 250 262 162 284 Z" fill="#2b2b2e" ${st()}/>`;
  const hood = `<path d="M126 470 C110 330 160 150 312 140 C470 150 510 330 488 470 L470 600 L140 600 Z" fill="#232326" ${st()}/>`;
  const hoodie = fill => `<path d="M236 540 C258 590 342 590 368 540" fill="none" ${st(4)}/><path d="M276 580 L268 650 M330 580 L338 650" fill="none" ${st(4)}/>`;
  const sunglasses = `<path d="M218 262 L292 262 C294 292 278 304 256 304 C230 304 218 290 218 262 Z" fill="#111"/><path d="M324 262 L398 262 C398 290 386 304 362 304 C338 304 324 292 324 262 Z" fill="#111"/><path d="M190 262 L426 262" fill="none" ${st(6)}/><path d="M236 270 L254 270" stroke="#555" stroke-width="4" stroke-linecap="round"/><path d="M342 270 L360 270" stroke="#555" stroke-width="4" stroke-linecap="round"/>`;
  const greyHair = `<path d="M180 300 C176 236 190 200 214 180 C204 230 206 270 214 304 Z" fill="#c9c9c9" ${st(4)}/><path d="M450 296 C454 232 440 196 414 176 C426 226 424 266 416 300 Z" fill="#c9c9c9" ${st(4)}/>`;
  const mustache = `<path d="M262 380 C280 366 296 370 306 380 C316 370 334 366 350 380 C336 392 316 390 306 384 C296 390 276 392 262 380 Z" fill="#9a9a9a" ${st(4)}/>`;
  const polo = `<path d="M262 540 L300 584 L340 540" fill="none" ${st(4)}/><circle cx="300" cy="604" r="4" fill="${INK}"/><circle cx="300" cy="628" r="4" fill="${INK}"/>`;
  const cap = `<path d="M176 250 C170 150 246 98 318 98 C404 100 460 160 456 250 C380 232 250 232 176 250 Z" fill="#d6453a" ${st()}/><path d="M318 100 L318 236" fill="none" stroke="#b8352b" stroke-width="4"/><path d="M170 252 C240 226 392 226 462 252 C470 270 450 278 430 272 C380 256 252 256 206 272 C184 278 162 270 170 252 Z" fill="#b8352b" ${st(4)}/><circle cx="318" cy="98" r="9" fill="#b8352b" ${st(3)}/>`;
  const headphones = `<path d="M170 300 C150 140 470 140 458 300" fill="none" stroke="${INK}" stroke-width="16" stroke-linecap="round"/><rect x="146" y="272" width="40" height="78" rx="14" fill="#3a3a40" ${st(4)}/><rect x="440" y="268" width="40" height="78" rx="14" fill="#3a3a40" ${st(4)}/>`;
  const glasses = `<circle cx="254" cy="276" r="32" fill="none" ${st(5)}/><circle cx="364" cy="276" r="32" fill="none" ${st(5)}/><path d="M286 274 L332 274 M222 270 L184 260 M396 270 L440 258" fill="none" ${st(5)}/>`;
  const beard = `<path d="M200 380 C206 450 250 500 302 502 C356 500 400 452 404 378 C384 420 360 440 334 440 C318 432 288 432 270 440 C244 440 220 420 200 380 Z" fill="#8a6a44" ${st(4)}/>`;
  const longHair = `<path d="M150 330 C120 160 230 70 320 74 C430 78 500 170 470 340 C468 470 500 560 520 640 L90 640 C112 560 150 470 150 330 Z" fill="#f2cf63" ${st()}/>`;
  const bangs = `<path d="M180 270 C180 160 250 108 322 110 C410 112 456 180 452 262 C420 210 380 186 330 178 C300 200 260 220 210 226 C196 240 186 256 180 270 Z" fill="#f2cf63" ${st()}/>`;
  const lashes = `<path d="M232 268 L224 258 M244 264 L240 252 M372 264 L376 252 M384 268 L392 258" fill="none" ${st(4)}/>`;
  const lips = `<path d="M276 404 C290 396 318 396 332 404 C318 416 290 416 276 404 Z" fill="#e2747c" ${st(4)}/>`;
  const necklace = `<path d="M252 560 C280 590 322 590 350 560" fill="none" stroke="#c9a227" stroke-width="5"/><circle cx="301" cy="590" r="8" fill="#c9a227" ${st(3)}/>`;
  const suitShirt = `<path d="M250 540 L300 640 L350 540" fill="#fff" ${st(4)}/><path d="M290 560 L310 560 L318 640 L300 668 L282 640 Z" fill="#b8302a" ${st(4)}/><path d="M250 540 L214 600 L262 610 Z M350 540 L386 600 L338 610 Z" fill="#2b2f3a" ${st(4)}/>`;

  const characters = [
    { id: 'jack', name: 'Jack', face: sadBrows + tiredEyes + NOSE + frown },
    { id: 'sad-jack', name: 'Sad Jack', shirtFill: '#9aa3ad', face: sadBrows + tiredEyes + tears + NOSE + `<path d="M258 420 C282 400 320 398 348 418" fill="none" ${st(5)}/>` },
    { id: 'happy-jack', name: 'Happy Jack', shirtFill: '#7ccf8a', blush: true, face: highBrows + happyEyes + NOSE + smile },
    { id: 'angry-jack', name: 'Angry Jack', skin: RED, shirtFill: '#d9534f', face: angryBrows + openEyes + NOSE + yell + veins },
    { id: 'shocked-jack', name: 'Shocked Jack', shirtFill: '#e8e3d6', face: highBrows + wideEyes + glasses + NOSE + beard + gasp + sweat },
    { id: 'smug-jack', name: 'Smug Jack', shirtFill: '#c8a979', face: flatBrows + smugEyes + NOSE + smirk },
    { id: 'doomer-jack', name: 'Doomer Jack', shirtFill: '#232326', shirtExtra: hoodie(), behind: hood, top: beanie, face: tiredEyes + NOSE + flatMouth + stubble },
    { id: 'boomer-jack', name: 'Boomer Jack', shirtFill: '#2f5b9a', shirtExtra: polo, top: greyHair + sunglasses, face: NOSE + mustache + grin },
    { id: 'zoomer-jack', name: 'Zoomer Jack', shirtFill: '#f08a3c', shirtExtra: hoodie(), top: cap + headphones, face: flatBrows + openEyes + NOSE + smirk },
    { id: 'npc-jack', name: 'NPC Jack', skin: NPC, shirtFill: '#9097a0', face: `<path d="M228 236 L282 236 M336 236 L390 236" ${st(5)}/>` + dotEyes + `<path d="M312 292 L296 350 L322 350" fill="none" ${st(4.5)}/>` + flatMouth },
    { id: 'boss-jack', name: 'Boss Jack', shirtFill: '#2b2f3a', shirtExtra: suitShirt, top: greyHair, face: angryBrows + openEyes + NOSE + frown },
    { id: 'jill', name: 'Jill', shirtFill: '#f29bb8', shirtExtra: necklace, behind: longHair, top: bangs, blush: true, face: openEyes + lashes + NOSE + lips },
  ].map(c => ({ id: c.id, name: c.name, svg: jack(c) }));

  /* ---------- Scenes ---------- */
  const S = (w = 4) => `stroke="#1a1a1a" stroke-width="${w}" stroke-linejoin="round"`;
  const W = 1920, H = 1080;
  const scene = body => svg(W, H, body);
  const rect = (x, y, w, h, fill, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${extra}/>`;
  const glow = (id, color) => `<radialGradient id="${id}"><stop offset="0" stop-color="${color}" stop-opacity="0.75"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient>`;
  const repeat = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');

  const bedroom = scene(`<defs>${glow('mon', '#8fd0ff')}${glow('lamp', '#ffd27a')}</defs>
    ${rect(0, 0, W, 760, '#34405e')}${rect(0, 760, W, 320, '#4b3a2a')}
    ${repeat(12, i => `<path d="M0 ${790 + i * 26} L${W} ${790 + i * 26}" stroke="#3e2f22" stroke-width="3"/>`)}
    ${rect(0, 740, W, 24, '#2a3247', S())}
    <rect x="160" y="150" width="440" height="360" fill="#0e1530" ${S(8)}/>${repeat(18, i => `<circle cx="${190 + (i * 97) % 390}" cy="${180 + (i * 61) % 300}" r="${2 + i % 3}" fill="#fff"/>`)}
    <circle cx="500" cy="230" r="44" fill="#f4f0d0"/><circle cx="520" cy="218" r="40" fill="#0e1530"/>
    <path d="M380 150 L380 510 M160 330 L600 330" stroke="#1a1a1a" stroke-width="8"/>
    <rect x="130" y="130" width="60" height="420" fill="#5c3b5f" ${S()}/><rect x="570" y="130" width="60" height="420" fill="#5c3b5f" ${S()}/>
    <rect x="820" y="200" width="200" height="270" fill="#c9554e" ${S()}/><circle cx="920" cy="300" r="56" fill="#f2c94c" ${S()}/><path d="M850 440 L990 440" stroke="#1a1a1a" stroke-width="6"/>
    <path d="M60 880 L60 700 C60 670 80 650 110 650 L240 650 C260 650 270 670 270 700 L270 760 L760 760 L760 880 Z" fill="#6c4b3a" ${S()}/>
    <path d="M80 760 L780 760 L780 860 L80 860 Z" fill="#e8e2d6" ${S()}/><path d="M80 740 C200 700 420 700 520 740 L520 770 L80 770 Z" fill="#3c6aa8" ${S()}/>
    <ellipse cx="180" cy="720" rx="90" ry="40" fill="#f6f2ea" ${S()}/>
    <ellipse cx="1480" cy="420" rx="420" ry="300" fill="url(#mon)"/>
    <rect x="1180" y="620" width="620" height="34" fill="#7a5638" ${S()}/><rect x="1210" y="654" width="28" height="300" fill="#5d4029" ${S()}/><rect x="1740" y="654" width="28" height="300" fill="#5d4029" ${S()}/>
    <rect x="1300" y="330" width="380" height="250" rx="10" fill="#1d1f26" ${S()}/><rect x="1322" y="352" width="336" height="206" fill="#9fd8ff"/>
    <rect x="1340" y="372" width="180" height="16" fill="#e8f6ff"/><rect x="1340" y="400" width="250" height="12" fill="#cbeaff"/><rect x="1340" y="422" width="210" height="12" fill="#cbeaff"/>
    <rect x="1468" y="580" width="44" height="40" fill="#2a2c33" ${S()}/><rect x="1420" y="606" width="140" height="14" fill="#2a2c33" ${S()}/>
    <rect x="1330" y="600" width="90" height="16" rx="4" fill="#ddd" ${S(3)}/>
    <path d="M1540 720 L1640 720 L1660 900 L1520 900 Z" fill="#2f2f36" ${S()}/><rect x="1530" y="560" width="120" height="170" rx="16" fill="#3a3a44" ${S()}/>
    <circle cx="1240" cy="560" r="160" fill="url(#lamp)"/><path d="M1240 610 L1240 520 L1200 520 L1220 470 L1260 470 L1280 520 L1240 520" fill="#ffcf6e" ${S()}/>`);

  const office = scene(`<defs>${glow('scr', '#bfe3ff')}</defs>
    ${rect(0, 0, W, 700, '#d9d3c3')}${rect(0, 700, W, 380, '#6d7682')}
    ${repeat(30, i => `<path d="M${i * 70} 700 L${i * 70 - 200} 1080" stroke="#646c77" stroke-width="2"/>`)}
    ${rect(0, 0, W, 60, '#ece8de')}${repeat(3, i => `<rect x="${280 + i * 560}" y="16" width="300" height="26" rx="4" fill="#fffef4" ${S(3)}/>`)}
    <rect x="1240" y="120" width="520" height="380" fill="#a9d2f2" ${S(8)}/>${repeat(13, i => `<path d="M1244 ${146 + i * 26} L1756 ${146 + i * 26}" stroke="#e6e6e0" stroke-width="12"/>`)}
    <circle cx="960" cy="200" r="62" fill="#fff" ${S(6)}/><path d="M960 200 L960 160 M960 200 L990 214" stroke="#1a1a1a" stroke-width="6" stroke-linecap="round"/>
    <rect x="80" y="380" width="760" height="460" fill="#8d97a5" ${S()}/>${repeat(10, i => `<path d="M${120 + i * 70} 400 L${120 + i * 70} 820" stroke="#7f8996" stroke-width="3"/>`)}
    <rect x="72" y="370" width="776" height="22" fill="#5f6873" ${S(3)}/>
    <rect x="200" y="440" width="140" height="100" fill="#fff4a3" ${S(3)}/><rect x="380" y="470" width="120" height="90" fill="#ffd1dc" ${S(3)}/>
    <rect x="980" y="660" width="860" height="36" fill="#c8b89a" ${S()}/><rect x="1000" y="696" width="30" height="300" fill="#8f8270" ${S()}/><rect x="1790" y="696" width="30" height="300" fill="#8f8270" ${S()}/>
    <ellipse cx="1300" cy="500" rx="300" ry="200" fill="url(#scr)"/>
    <rect x="1130" y="400" width="330" height="230" rx="8" fill="#26282f" ${S()}/><rect x="1150" y="420" width="290" height="190" fill="#e9f4ff"/>
    ${repeat(5, i => `<rect x="1170" y="${440 + i * 30}" width="${250 - (i % 3) * 40}" height="14" fill="#b9d3ea"/>`)}
    <rect x="1270" y="630" width="50" height="30" fill="#26282f" ${S()}/>
    <rect x="1560" y="560" width="110" height="100" fill="#fff" ${S()}/><path d="M1670 585 C1700 585 1700 635 1670 635" fill="none" stroke="#1a1a1a" stroke-width="6"/>
    <path d="M1610 540 C1600 520 1620 510 1610 490 M1630 540 C1620 520 1640 510 1630 490" fill="none" stroke="#9aa" stroke-width="4"/>
    <rect x="300" y="860" width="40" height="160" fill="#2f2f36" ${S()}/><path d="M230 1020 L410 1020" stroke="#1a1a1a" stroke-width="12" stroke-linecap="round"/>
    <path d="M110 640 C120 560 210 560 220 640 Z" fill="#4f8a4a" ${S()}/><rect x="130" y="630" width="70" height="80" fill="#a86b3c" ${S()}/>`);

  const warehouse = scene(`<defs>${glow('lamp', '#fff2c4')}</defs>
    ${rect(0, 0, W, 720, '#7a8089')}${repeat(64, i => `<path d="M${i * 30} 0 L${i * 30} 720" stroke="#6c727a" stroke-width="6"/>`)}
    ${rect(0, 720, W, 360, '#9b9a94')}${rect(0, 880, W, 16, '#e8c33c')}
    ${rect(0, 0, W, 90, '#4d525a')}${repeat(9, i => `<path d="M${i * 240} 0 L${i * 240 + 120} 90 L${i * 240 + 240} 0" fill="none" stroke="#3b3f45" stroke-width="10"/>`)}
    ${repeat(4, i => `<path d="M${240 + i * 480} 90 L${240 + i * 480} 150" stroke="#222" stroke-width="5"/><path d="M${190 + i * 480} 180 L${290 + i * 480} 180 L${270 + i * 480} 150 L${210 + i * 480} 150 Z" fill="#3f454c" ${S(3)}/><ellipse cx="${240 + i * 480}" cy="330" rx="210" ry="220" fill="url(#lamp)"/>`)}
    ${repeat(2, r => {
      const x0 = r ? 1180 : 80;
      return `<rect x="${x0}" y="260" width="22" height="560" fill="#2f63b0" ${S()}/><rect x="${x0 + 640}" y="260" width="22" height="560" fill="#2f63b0" ${S()}/>`
        + repeat(3, s => `<rect x="${x0}" y="${380 + s * 180}" width="662" height="20" fill="#e2702a" ${S()}/>`)
        + repeat(3, s => repeat(4, b => `<rect x="${x0 + 40 + b * 150 + (s % 2) * 20}" y="${290 + s * 180}" width="${110 - (b % 2) * 20}" height="${90 - (b % 2) * 20 + (s % 2) * 10}" fill="#c49a6c" ${S(3)}/><path d="M${x0 + 60 + b * 150 + (s % 2) * 20} ${310 + s * 180} l40 0" stroke="#8b6a45" stroke-width="5"/>`));
    })}
    <rect x="870" y="380" width="180" height="440" fill="#5f646c" ${S()}/><rect x="886" y="396" width="148" height="408" fill="#4a4f56"/>${repeat(12, i => `<path d="M886 ${420 + i * 32} L1034 ${420 + i * 32}" stroke="#3b3f45" stroke-width="5"/>`)}
    <path d="M700 1000 L760 860 L860 860 L860 1000 Z" fill="#e8c33c" ${S()}/><rect x="660" y="980" width="230" height="40" fill="#2b2b2b" ${S()}/>
    <path d="M1500 960 L1580 960 L1540 880 Z" fill="#f28c28" ${S()}/><rect x="1500" y="958" width="80" height="12" fill="#f28c28" ${S(3)}/>`);

  const kitchen = scene(`
    ${rect(0, 0, W, 1080, '#efe6d4')}${repeat(16, c => repeat(5, r => `<rect x="${c * 120}" y="${420 + r * 60}" width="120" height="60" fill="${(c + r) % 2 ? '#dfeef0' : '#f6fbfb'}" stroke="#c9d6d8" stroke-width="2"/>`))}
    <rect x="0" y="80" width="1340" height="260" fill="#8e5e3c" ${S()}/>${repeat(5, i => `<rect x="${30 + i * 262}" y="104" width="230" height="212" fill="#a8734d" ${S(3)}/><circle cx="${230 + i * 262}" cy="290" r="8" fill="#e5c88f" ${S(2)}/>`)}
    <rect x="700" y="420" width="420" height="210" fill="#8fd0ff" ${S(8)}/><path d="M910 420 L910 630" stroke="#1a1a1a" stroke-width="8"/>
    <path d="M760 470 C780 450 820 450 840 470" fill="none" stroke="#fff" stroke-width="6"/>
    <rect x="0" y="700" width="1400" height="40" fill="#d8d2c5" ${S()}/><rect x="0" y="740" width="1400" height="340" fill="#8e5e3c" ${S()}/>
    ${repeat(5, i => `<rect x="${30 + i * 270}" y="770" width="240" height="280" fill="#a8734d" ${S(3)}/><rect x="${130 + i * 270}" y="800" width="40" height="10" rx="5" fill="#e5c88f"/>`)}
    <rect x="300" y="650" width="260" height="56" rx="10" fill="#cfd4d8" ${S()}/><rect x="320" y="630" width="20" height="30" fill="#9aa" ${S(3)}/>
    <rect x="1000" y="610" width="70" height="90" rx="8" fill="#d9534f" ${S()}/>
    <rect x="1480" y="200" width="380" height="880" rx="18" fill="#e4e7ea" ${S()}/><path d="M1480 520 L1860 520" stroke="#1a1a1a" stroke-width="4"/>
    <rect x="1510" y="380" width="16" height="110" rx="8" fill="#9aa1a8" ${S(3)}/><rect x="1510" y="560" width="16" height="150" rx="8" fill="#9aa1a8" ${S(3)}/>
    <rect x="1600" y="260" width="80" height="80" fill="#f7d354" ${S(3)}/>`);

  const street = scene(`<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1026"/><stop offset="1" stop-color="#3b2a52"/></linearGradient>${glow('sl', '#ffcc66')}</defs>
    ${rect(0, 0, W, H, 'url(#sky)')}${repeat(30, i => `<circle cx="${(i * 137) % W}" cy="${(i * 53) % 360}" r="${1.5 + i % 2}" fill="#fff" opacity="0.8"/>`)}
    ${[[0, 300, 260], [240, 200, 200], [420, 380, 300], [700, 260, 220], [900, 160, 280], [1160, 330, 240], [1380, 220, 260], [1620, 300, 300]].map(([x, y, w]) =>
      `<rect x="${x}" y="${y}" width="${w}" height="${800 - y}" fill="#1c1f2e" ${S(3)}/>` + repeat(Math.floor((800 - y - 40) / 70), r => repeat(Math.floor((w - 30) / 60), c => `<rect x="${x + 24 + c * 60}" y="${y + 30 + r * 70}" width="30" height="40" fill="${(r * 7 + c * 3 + x) % 5 < 2 ? '#ffd76a' : '#2a2f44'}"/>`))).join('')}
    ${rect(0, 800, W, 80, '#55565c', S())}${rect(0, 880, W, 200, '#2c2d31')}
    ${repeat(8, i => `<rect x="${i * 260 + 40}" y="975" width="140" height="14" fill="#e8d36a"/>`)}
    ${repeat(3, i => `<ellipse cx="${300 + i * 660}" cy="260" rx="200" ry="200" fill="url(#sl)"/><rect x="${294 + i * 660}" y="240" width="14" height="570" fill="#2a2a2e" ${S(3)}/><path d="M${300 + i * 660} 248 L${360 + i * 660} 248" stroke="#2a2a2e" stroke-width="12"/><rect x="${340 + i * 660}" y="240" width="50" height="22" fill="#ffdf8a" ${S(3)}/><ellipse cx="${300 + i * 660}" cy="830" rx="140" ry="24" fill="#ffcc66" opacity="0.18"/>`)}`);

  const park = scene(`<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7cc4f4"/><stop offset="1" stop-color="#cfeefe"/></linearGradient></defs>
    ${rect(0, 0, W, H, 'url(#sk)')}<circle cx="1640" cy="170" r="80" fill="#fff3a8"/>
    ${[[220, 160], [760, 110], [1240, 200]].map(([x, y]) => `<g fill="#fff"><ellipse cx="${x}" cy="${y}" rx="110" ry="40"/><ellipse cx="${x + 70}" cy="${y - 26}" rx="70" ry="44"/><ellipse cx="${x - 60}" cy="${y - 14}" rx="60" ry="34"/></g>`).join('')}
    <path d="M0 620 C300 560 600 600 960 590 C1300 580 1600 560 1920 610 L1920 1080 L0 1080 Z" fill="#6fbf5c" ${S()}/>
    <path d="M0 700 C400 680 700 720 1100 700 C1400 690 1700 700 1920 720 L1920 1080 L0 1080 Z" fill="#5aa94b"/>
    <path d="M760 1080 C820 900 900 760 980 650 L1040 650 C1060 760 1120 900 1260 1080 Z" fill="#d9c69a" ${S()}/>
    <rect x="300" y="300" width="60" height="420" fill="#7a5132" ${S()}/>
    <circle cx="330" cy="280" r="150" fill="#3f8f3a" ${S()}/><circle cx="230" cy="340" r="100" fill="#4ea047" ${S()}/><circle cx="440" cy="330" r="110" fill="#4ea047" ${S()}/>
    <rect x="1340" y="700" width="380" height="26" fill="#9a6b3f" ${S()}/><rect x="1340" y="640" width="380" height="22" fill="#9a6b3f" ${S()}/><rect x="1340" y="600" width="380" height="22" fill="#9a6b3f" ${S()}/>
    <rect x="1370" y="726" width="20" height="90" fill="#333" ${S(3)}/><rect x="1670" y="726" width="20" height="90" fill="#333" ${S(3)}/>
    ${repeat(14, i => `<path d="M${60 + i * 140} ${900 + (i % 3) * 40} l8 -24 l8 24" fill="none" stroke="#3f8f3a" stroke-width="4"/>`)}`);

  const basement = scene(`<defs><radialGradient id="bulb" cx="0.5" cy="0.28" r="0.75"><stop offset="0" stop-color="#ffe7a0" stop-opacity="0.55"/><stop offset="0.5" stop-color="#ffcf6e" stop-opacity="0.12"/><stop offset="1" stop-color="#000" stop-opacity="0.55"/></radialGradient></defs>
    ${rect(0, 0, W, 780, '#5d6066')}${repeat(14, r => repeat(9, c => `<rect x="${c * 240 - (r % 2) * 120}" y="${r * 56}" width="240" height="56" fill="none" stroke="#4b4e53" stroke-width="5"/>`))}
    ${rect(0, 780, W, 300, '#3f4044')}
    <path d="M0 120 L1920 120" stroke="#8a6a4a" stroke-width="26"/><path d="M0 170 L1920 170" stroke="#9aa0a6" stroke-width="14"/><path d="M1500 120 L1500 780" stroke="#8a6a4a" stroke-width="22"/>
    <rect x="200" y="300" width="300" height="160" fill="#2a2a2e" ${S()}/><rect x="214" y="314" width="272" height="132" fill="#4b5d6e"/><path d="M214 314 L486 446" stroke="#5f7486" stroke-width="10"/>
    <path d="M120 960 L780 960 L760 890 L140 890 Z" fill="#c9c2b3" ${S()}/><path d="M150 900 C260 870 420 870 520 896 L520 930 L150 930 Z" fill="#7b6f5e" ${S()}/>
    <rect x="1100" y="640" width="540" height="30" fill="#6f5a44" ${S()}/><rect x="1120" y="670" width="24" height="260" fill="#56462f" ${S()}/><rect x="1600" y="670" width="24" height="260" fill="#56462f" ${S()}/>
    <rect x="1220" y="430" width="320" height="200" rx="8" fill="#1d1f26" ${S()}/><rect x="1238" y="448" width="284" height="164" fill="#7fe0a0"/>
    ${repeat(6, i => `<rect x="1254" y="${464 + i * 24}" width="${200 - (i % 3) * 50}" height="10" fill="#1d5c34"/>`)}
    <path d="M960 0 L960 260" stroke="#222" stroke-width="5"/><circle cx="960" cy="290" r="34" fill="#fff1b8" ${S(3)}/>
    ${rect(0, 0, W, H, 'url(#bulb)')}`);

  const voidScene = scene(`<defs><radialGradient id="v" cx="0.5" cy="0.45" r="0.7"><stop offset="0" stop-color="#2a2a33"/><stop offset="1" stop-color="#050507"/></radialGradient></defs>${rect(0, 0, W, H, 'url(#v)')}`);

  const scenes = [
    { id: 'bedroom', name: 'Bedroom at night', svg: bedroom },
    { id: 'office', name: 'Office', svg: office },
    { id: 'warehouse', name: 'Warehouse', svg: warehouse },
    { id: 'kitchen', name: 'Kitchen', svg: kitchen },
    { id: 'street', name: 'Street at night', svg: street },
    { id: 'park', name: 'Park', svg: park },
    { id: 'basement', name: 'Basement', svg: basement },
    { id: 'void', name: 'Dark void', svg: voidScene },
  ];

  // Image files in assets/jacks/, shown first in the Library: { src: 'file.png', name, kind: 'char' | 'scene' }.
  const files = [];

  window.JACK_LIB = { characters, scenes, files };
})();
