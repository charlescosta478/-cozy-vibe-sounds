(() => {
  const SAVE_KEY = 'cozy_digivibe_dw1_v2';
  const EGGS = [
    { id: 'egg_green', name: 'Digitama Verde', desc: 'Botamon → Koromon', body: '#4ade80', sub: '#15803d', next: 'botamon' },
    { id: 'egg_blue', name: 'Digitama Azul', desc: 'Punimon → Tsunomon', body: '#38bdf8', sub: '#1d4ed8', next: 'punimon' },
    { id: 'egg_orange', name: 'Digitama Laranja', desc: 'Poyomon → Tokomon', body: '#fb923c', sub: '#c2410c', next: 'poyomon' },
    { id: 'egg_pink', name: 'Digitama Rosa', desc: 'Yuramon → Tanemon', body: '#f472b6', sub: '#be185d', next: 'yuramon' }
  ];
  const DEX = [
    { id:'botamon', n:'Botamon', st:'Bebê I', shape:'blob', b:'#1e293b', s:'#facc15', ev:['koromon'] },
    { id:'punimon', n:'Punimon', st:'Bebê I', shape:'hornblob', b:'#ef4444', s:'#fde047', ev:['tsunomon'] },
    { id:'poyomon', n:'Poyomon', st:'Bebê I', shape:'ghost', b:'#f8fafc', s:'#38bdf8', ev:['tokomon'] },
    { id:'yuramon', n:'Yuramon', st:'Bebê I', shape:'seed', b:'#a855f7', s:'#fde047', ev:['tanemon'] },
    { id:'koromon', n:'Koromon', st:'Bebê II', shape:'ears', b:'#f472b6', s:'#be185d', ev:['agumon','betamon','kunemon'] },
    { id:'tsunomon', n:'Tsunomon', st:'Bebê II', shape:'horn', b:'#fb923c', s:'#9a3412', ev:['gabumon','elecmon','penguinmon'] },
    { id:'tokomon', n:'Tokomon', st:'Bebê II', shape:'ears', b:'#f8fafc', s:'#f43f5e', ev:['patamon','biyomon'] },
    { id:'tanemon', n:'Tanemon', st:'Bebê II', shape:'plant', b:'#4ade80', s:'#15803d', ev:['palmon','betamon'] },
    { id:'agumon', n:'Agumon', st:'Novato', shape:'dino', b:'#fb923c', s:'#22c55e', ev:['greymon','tyrannomon','meramon','centarumon','birdramon','monochromon','numemon'] },
    { id:'betamon', n:'Betamon', st:'Novato', shape:'quad', b:'#22c55e', s:'#f97316', ev:['seadramon','whamon','shellmon','coelamon','numemon'] },
    { id:'gabumon', n:'Gabumon', st:'Novato', shape:'dino', b:'#38bdf8', s:'#facc15', ev:['garurumon','centarumon','ogremon','drimogemon','numemon'] },
    { id:'elecmon', n:'Elecmon', st:'Novato', shape:'quad', b:'#ef4444', s:'#facc15', ev:['leomon','angemon','bakemon','kokatorimon','numemon'] },
    { id:'patamon', n:'Patamon', st:'Novato', shape:'wing', b:'#fb923c', s:'#f8fafc', ev:['angemon','unimon','ogremon','drimogemon','leomon','numemon'] },
    { id:'kunemon', n:'Kunemon', st:'Novato', shape:'bug', b:'#facc15', s:'#3b82f6', ev:['kabuterimon','kuwagamon','veggiemon','bakemon','numemon'] },
    { id:'biyomon', n:'Biyomon', st:'Novato', shape:'bird_rookie', b:'#f472b6', s:'#38bdf8', ev:['birdramon','airdramon','kokatorimon','unimon','kabuterimon','numemon'] },
    { id:'palmon', n:'Palmon', st:'Novato', shape:'plant', b:'#4ade80', s:'#ec4899', ev:['veggiemon','ninjamon','whamon','coelamon','kuwagamon','numemon'] },
    { id:'penguinmon', n:'Penguinmon', st:'Novato', shape:'bird_rookie', b:'#a855f7', s:'#facc15', ev:['whamon','shellmon','garurumon','frigimon','mojyamon','numemon'] },
    { id:'greymon', n:'Greymon', st:'Campeão', shape:'horned_dino', b:'#f97316', s:'#78350f', ev:['metalgreymon','skullgreymon'] },
    { id:'tyrannomon', n:'Tyrannomon', st:'Campeão', shape:'dino', b:'#ef4444', s:'#fde047', ev:['metalgreymon','megadramon'] },
    { id:'devimon', n:'Devimon', st:'Campeão', shape:'devil', b:'#1e293b', s:'#ef4444', ev:['megadramon','skullgreymon'] },
    { id:'meramon', n:'Meramon', st:'Campeão', shape:'human', b:'#f97316', s:'#fef08a', ev:['andromon','metalgreymon'] },
    { id:'airdramon', n:'Airdramon', st:'Campeão', shape:'serpent', b:'#38bdf8', s:'#f8fafc', ev:['megadramon','phoenixmon'] },
    { id:'seadramon', n:'Seadramon', st:'Campeão', shape:'sea_dragon', b:'#0284c7', s:'#facc15', ev:['megaseadramon','megadramon'] },
    { id:'numemon', n:'Numemon', st:'Campeão', shape:'slug', b:'#84cc16', s:'#f472b6', ev:['monzaemon'] },
    { id:'centarumon', n:'Centarumon', st:'Campeão', shape:'quad', b:'#d97706', s:'#fef3c7', ev:['andromon','giromon'] },
    { id:'ogremon', n:'Ogremon', st:'Campeão', shape:'human', b:'#16a34a', s:'#f8fafc', ev:['andromon','giromon'] },
    { id:'bakemon', n:'Bakemon', st:'Campeão', shape:'ghost', b:'#f8fafc', s:'#1e293b', ev:['skullgreymon','giromon'] },
    { id:'shellmon', n:'Shellmon', st:'Campeão', shape:'quad', b:'#f472b6', s:'#38bdf8', ev:['herculeskabuterimon','megaseadramon'] },
    { id:'whamon', n:'Whamon', st:'Campeão', shape:'serpent', b:'#1d4ed8', s:'#bae6fd', ev:['megaseadramon','mamemon'] },
    { id:'frigimon', n:'Frigimon', st:'Campeão', shape:'human', b:'#e0f2fe', s:'#38bdf8', ev:['metalmamemon','mamemon'] },
    { id:'mojyamon', n:'Mojyamon', st:'Campeão', shape:'human', b:'#f8fafc', s:'#94a3b8', ev:['skullgreymon','mamemon'] },
    { id:'birdramon', n:'Birdramon', st:'Campeão', shape:'phoenix', b:'#ef4444', s:'#facc15', ev:['phoenixmon'] },
    { id:'unimon', n:'Unimon', st:'Campeão', shape:'wing', b:'#f8fafc', s:'#fb923c', ev:['giromon','phoenixmon'] },
    { id:'kabuterimon', n:'Kabuterimon', st:'Campeão', shape:'beetle', b:'#2563eb', s:'#94a3b8', ev:['herculeskabuterimon','metalmamemon'] },
    { id:'angemon', n:'Angemon', st:'Campeão', shape:'angel', b:'#f8fafc', s:'#facc15', ev:['andromon','phoenixmon'] },
    { id:'veggiemon', n:'Veggiemon', st:'Campeão', shape:'plant', b:'#eab308', s:'#16a34a', ev:['piximon'] },
    { id:'ninjamon', n:'Ninjamon', st:'Campeão', shape:'human', b:'#dc2626', s:'#1e293b', ev:['piximon','mamemon','metalmamemon'] },
    { id:'coelamon', n:'Coelamon', st:'Campeão', shape:'serpent', b:'#64748b', s:'#38bdf8', ev:['megaseadramon'] },
    { id:'kokatorimon', n:'Kokatorimon', st:'Campeão', shape:'bird_rookie', b:'#f8fafc', s:'#ef4444', ev:['phoenixmon','piximon'] },
    { id:'kuwagamon', n:'Kuwagamon', st:'Campeão', shape:'bug', b:'#dc2626', s:'#f8fafc', ev:['herculeskabuterimon','piximon'] },
    { id:'garurumon', n:'Garurumon', st:'Campeão', shape:'wolf', b:'#f8fafc', s:'#2563eb', ev:['skullgreymon','megaseadramon'] },
    { id:'monochromon', n:'Monochromon', st:'Campeão', shape:'quad', b:'#64748b', s:'#f8fafc', ev:['metalgreymon','metalmamemon'] },
    { id:'leomon', n:'Leomon', st:'Campeão', shape:'human', b:'#f59e0b', s:'#78350f', ev:['andromon','mamemon'] },
    { id:'drimogemon', n:'Drimogemon', st:'Campeão', shape:'quad', b:'#3b82f6', s:'#facc15', ev:['metalgreymon'] },
    { id:'sukamon', n:'Sukamon', st:'Campeão', shape:'slug', b:'#facc15', s:'#f472b6', ev:['etemon'] },
    { id:'nanimon', n:'Nanimon', st:'Campeão', shape:'blob', b:'#fb923c', s:'#1e293b', ev:['digitamamon'] },
    { id:'metalgreymon', n:'MetalGreymon', st:'Perfeito', shape:'metal_dino', b:'#ea580c', s:'#64748b', ev:[] },
    { id:'skullgreymon', n:'SkullGreymon', st:'Perfeito', shape:'skull_dino', b:'#f8fafc', s:'#475569', ev:[] },
    { id:'giromon', n:'Giromon', st:'Perfeito', shape:'sphere_mech', b:'#94a3b8', s:'#ef4444', ev:[] },
    { id:'andromon', n:'Andromon', st:'Perfeito', shape:'cyborg', b:'#94a3b8', s:'#38bdf8', ev:[] },
    { id:'monzaemon', n:'Monzaemon', st:'Perfeito', shape:'bear', b:'#facc15', s:'#ef4444', ev:[] },
    { id:'vademon', n:'Vademon', st:'Perfeito', shape:'ghost', b:'#f472b6', s:'#22c55e', ev:[] },
    { id:'metalmamemon', n:'MetalMamemon', st:'Perfeito', shape:'sphere_mech', b:'#cbd5e1', s:'#ef4444', ev:[] },
    { id:'mamemon', n:'Mamemon', st:'Perfeito', shape:'sphere_mech', b:'#f8fafc', s:'#ef4444', ev:[] },
    { id:'piximon', n:'Piximon', st:'Perfeito', shape:'fairy', b:'#f472b6', s:'#facc15', ev:[] },
    { id:'phoenixmon', n:'Phoenixmon', st:'Perfeito', shape:'phoenix', b:'#facc15', s:'#ef4444', ev:[] },
    { id:'herculeskabuterimon', n:'H-Kabuterimon', st:'Perfeito', shape:'beetle', b:'#facc15', s:'#b45309', ev:[] },
    { id:'megaseadramon', n:'MegaSeadramon', st:'Perfeito', shape:'sea_dragon', b:'#ef4444', s:'#facc15', ev:[] },
    { id:'digitamamon', n:'Digitamamon', st:'Perfeito', shape:'egg_monster', b:'#f8fafc', s:'#22c55e', ev:[] },
    { id:'etemon', n:'Etemon', st:'Perfeito', shape:'bear', b:'#d97706', s:'#1e293b', ev:[] },
    { id:'megadramon', n:'Megadramon', st:'Perfeito', shape:'dragon_mech', b:'#334155', s:'#ef4444', ev:[] },
    { id:'gigadramon', n:'Gigadramon', st:'Perfeito', shape:'dragon_mech', b:'#7e22ce', s:'#94a3b8', ev:[] }
  ];
  const DEX_MAP = Object.fromEntries(DEX.map(d => [d.id, d]));
  const SHAPES = {
    egg: [["....KKKK....","...KBBBBK...","..KBBSSBBK..",".KBBBBBBBBK.",".KBBBBSSBBK.",".KBBSSBBBBK.","..KBBBBBBK..","...KKKKKK..."]],
    blob: [["............","...KKKKKK...","..KBBBBBBK..",".KBBBBBBBBK.","KBBBWWKKWWBK","KBBBWSKKWSBK","KBBBBBBBBBBK",".KKKKKKKKKK."]],
    hornblob: [[".....KK.....","....KSSK....","...KBBBBK...","..KBBBBBBK..",".KBBBBBBBBK.","KBBBWWKKWWBK","KBBBBBBBBBBK",".KKKKKKKKKK."]],
    ears: [["..KK....KK..",".KBBK..KBBK.","..KBBKKBBK..",".KBBBBBBBBK.","KBBKKBBKKBBK","KBBKWBBKWBBK",".KBBBBBBBBK.","..KKKKKKKK.."]],
    horn: [["....KKKK....","...KSSSSK...","..KBBBBBBK..",".KBBBBBBBBK.","KBBKKBBKKBBK","KBBKWBBKWBBK",".KBBBBBBBBK.","..KKKKKKKK.."]],
    ghost: [["...KKKKKK...","..KBBBBBBK..",".KBBBBBBBBK.","KBBBKKBBKKBK","KBBBBBBBBBBK","KBBBBBBBBBBK","KB.KBB.KBB.K","....KK..KK.."]],
    seed: [["...KK..KK...","..KSSKKSSK..","...KBBBBK...","..KBBBBBBK..",".KBBBBBBBBK.","KBBBWWKKWWBK",".KBBBBBBBBK.","..KKKKKKKK.."]],
    plant: [["..KK.KK.KK..",".KSSKSSKSSK.","...KBBBBK...","..KBBBBBBK..",".KBBKWKWBBK.",".KBBBBBBBBK.","..KBBKKBBK..","..KKKKKKKK.."]],
    dino: [["....KKKKK...","...KBBBBBK..","...KBBKWBBK.","...KBBBBBBK.",".KKKBBBBK...","KBBBBBBBBWK.",".KKKBBBBK...","..KWWK.KWWK."]],
    horndino: [["..KK...KK...",".KSSK.KSSK..","..KSSSSSSK..","..KSSSSKWK..",".KKKBBBBK...","KBBBBBBBBWK.",".KKKBBBBK...","..KWWK.KWWK."]],
    quad: [["........KK..","......KKBBK.",".KKKKKBBBBWK","KBBBBBBBBBK.","KBBBBSSBBBK.",".KKKKKKKKK..",".KBBK..KBBK.",".KKKK..KKKK."]],
    wing: [["KK........KK","KWWK.KK.KWWK",".KWWKBBKWWK.","..KBBKWBBK..",".KBBBBBBBBK.","..KBBBBBBK..","..KBBKKBBK..","..KKKKKKK..."]],
    bird: [["....KKKK....","...KBBBBK...","..KBBKWBBKK.",".KKBBBBBBSSK","KWWKBBBBBK..",".KKKBBBBK...","...KBBBBK...","..KSSK.KSSK."]],
    bug: [["..KK....KK..",".KSSK..KSSK.","..KBBBBBBK..",".KBBKWKWBBK.","KKBBBBBBBBKK",".KBBBBBBBBK.",".KKKBBBBKKK.","..KK....KK.."]],
    human: [["....KKKK....","...KBBBBK...","...KBBKWK...",".KKKBBBBKKK.","KSSKBBBBKSSK","..KBBBBBBK..","..KBBKKBBK..",".KWWK..KWWK."]],
    serpent: [[".....KKKK...","....KBBBBK..","....KBBKWK..","...KBBBBK...","..KBBBBK....",".KBBBBK.....","KBBBBBBKK...",".KKKKKKKK..."]],
    slug: [[".KK......KK.","KWWK....KWWK",".KK......KK.","..KBBBBBBK..",".KBBBBBBBBK.","KBBBBBBBBBBK","KBBBBBBBBBBK",".KKKKKKKKKK."]]
  };

  const defSt = () => ({ species: 'egg_green', ageSec: 0, lifeMax: 3600, hunger: 80, energy: 90, happy: 70, weight: 8, hp: 100, mp: 100, atk: 10, def: 10, spd: 10, int: 10, poops: 0, poopTimer: 0, careMistakes: 0, sleeping: false, unlocked: [] });
  let st = defSt();
  try { const r = localStorage.getItem(SAVE_KEY); if (r) st = { ...defSt(), ...JSON.parse(r) }; } catch (e) {}
  const unlock = (id) => { if (DEX_MAP[id] && !st.unlocked.includes(id)) st.unlocked.push(id); };
  unlock(st.species);
  const saveGame = () => { try { localStorage.setItem(SAVE_KEY, JSON.stringify(st)); } catch (e) {} };

  let vpSound = true, _ac = null;
  function vpBeep(kind) {
    if (!vpSound || !modal.classList.contains('open')) return;
    try {
      _ac = _ac || new (window.AudioContext || window.webkitAudioContext)();
      if (_ac.state === 'suspended') _ac.resume();
      const map = { click: "880,1100", eat: "520,660,780", clean: "420,620,880", play: "660,880,1046", train: "440,580,740,980", evolve: "523,659,784,659,784,1046", rebirth: "440,392,349,330" };
      (map[kind] || map.click).split(",").map(Number).forEach((f, i) => {
        const o = _ac.createOscillator(), g = _ac.createGain();
        o.type = 'square'; o.frequency.value = f;
        g.gain.setValueAtTime(0.04, _ac.currentTime + i * 0.08);
        g.gain.exponentialRampToValueAtTime(0.001, _ac.currentTime + i * 0.08 + 0.07);
        o.connect(g); g.connect(_ac.destination);
        o.start(_ac.currentTime + i * 0.08); o.stop(_ac.currentTime + i * 0.08 + 0.075);
      });
    } catch (e) {}
  }

  const btn = document.createElement('button');
  btn.className = 'vpet-corner-btn'; btn.innerHTML = '🥚 V-Pet';
  document.body.appendChild(btn);

  const modal = document.createElement('div');
  modal.className = 'track-modal'; modal.id = 'vpetModal';
  modal.innerHTML = `<div class="modal-header"><span id="vpHeaderTitle">🥚 Digitama</span><div class="vp-top-actions"><button class="vp-mini-pill" id="vpSfxBtn">🔊</button><button class="vp-mini-pill" id="vpChartBtn">📜 Histórico</button><button class="vp-mini-pill" id="vpSaveCodeBtn">💾</button><button class="close-modal" id="closeVpetBtn">✕</button></div></div><div id="vpMainView" style="display:flex;flex-direction:column;gap:7px;"><div class="vp-screen-wrap" style="background:#7dd3fc"><canvas id="vpetCanvas" width="240" height="126"></canvas></div><div id="vpEggChooser" class="vp-subpanel"><b>Escolha sua Digitama inicial:</b><div class="vp-egg-grid" id="vpEggGrid"></div></div><div class="vp-bars" style="grid-template-columns:repeat(4,1fr);gap:4px;"><div class="vp-bar-box">🍖 <b id="vpHungerTxt">80%</b><div class="vp-bar-fill" id="vpHungerBar" style="width:80%"></div></div><div class="vp-bar-box">⚡ <b id="vpEnergyTxt">90%</b><div class="vp-bar-fill" id="vpEnergyBar" style="width:90%;background:#facc15"></div></div><div class="vp-bar-box">😊 <b id="vpHappyTxt">70%</b><div class="vp-bar-fill" id="vpHappyBar" style="width:70%;background:#f472b6"></div></div><div class="vp-bar-box">⏳ <b id="vpLifeTxt">100%</b><div class="vp-bar-fill" id="vpLifeBar" style="width:100%;background:#4ade80"></div></div></div><div class="vp-actions" style="grid-template-columns:repeat(5,1fr);gap:4px;"><button class="vp-btn" id="vpFeedBtn"><span>🍖</span><span>Carne</span></button><button class="vp-btn" id="vpTrainToggleBtn"><span>🏋️</span><span>Treinar</span></button><button class="vp-btn" id="vpPlayBtn"><span>🎾</span><span>Brincar</span></button><button class="vp-btn" id="vpToiletBtn"><span>🚽</span><span>Privada</span></button><button class="vp-btn" id="vpSleepBtn"><span>💤</span><span>Dormir</span></button></div><div class="vp-subpanel" id="vpTrainPanel"><div class="vp-train-grid" style="grid-template-columns:repeat(3,1fr);gap:4px;"><button class="vp-btn" data-tr="hp"><span>❤️</span><span>HP</span></button><button class="vp-btn" data-tr="mp"><span>💎</span><span>MP</span></button><button class="vp-btn" data-tr="atk"><span>⚔️</span><span>Ataque</span></button><button class="vp-btn" data-tr="def"><span>🛡️</span><span>Defesa</span></button><button class="vp-btn" data-tr="spd"><span>💨</span><span>Veloc.</span></button><button class="vp-btn" data-tr="int"><span>💡</span><span>Intelecto</span></button></div></div><div class="vp-subpanel open"><div class="vp-stats-grid" style="grid-template-columns:repeat(4,1fr);gap:4px;" id="vpStatsGrid"></div></div></div><div id="vpChartView" style="display:none;flex-direction:column;gap:8px;"><div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;"><b>📜 Histórico (<span id="vpDexCount">0</span>/62)</b><button class="vp-mini-pill" id="vpBackBtn">← Voltar</button></div><div class="vp-chart-wrap" id="vpChartWrap"></div></div>`;
  document.body.appendChild(modal);
  const vpBackdrop = document.createElement('div');
  vpBackdrop.style.cssText = 'position:fixed;inset:0;z-index:998;background:rgba(0,0,0,0.45);display:none;';
  vpBackdrop.onclick = (e) => e.stopPropagation();
  vpBackdrop.ondblclick = (e) => e.stopPropagation();
  modal.ondblclick = (e) => e.stopPropagation();
  document.body.appendChild(vpBackdrop);

  const canvas = document.getElementById('vpetCanvas'), ctx = canvas.getContext('2d');
  let anim = null, petX = 96, petDir = 1, frame = 0, _hackSeq = [], fullEnergySec = 0, curPhrase = '';
  const bubbleEl = document.createElement('div'); bubbleEl.className = 'vp-bubble'; bubbleEl.style.display = 'none'; document.body.appendChild(bubbleEl);
  const triggerAnim = (type, dur = 75) => { anim = { type, t: 0, dur }; vpBeep(type.startsWith('train') ? 'train' : type); };

  const _pngCache = {}, _pngMiss = {};
  function getPngSprite(spId) {
    if (_pngMiss[spId] || spId.startsWith('egg') || spId === 'choose_egg') return null;
    if (!_pngCache[spId]) {
      const im = new Image();
      im.onerror = () => { _pngMiss[spId] = true; };
      im.src = 'sprites/' + spId + '.png';
      _pngCache[spId] = im;
    }
    const im = _pngCache[spId];
    return (im && im.complete && im.naturalWidth > 0) ? im : null;
  }
  function drawSpecies(tCtx, spId, x, y, sc, flip, locked, poseIdx = 0) {
    const png = getPngSprite(spId);
    if (png) {
      const size = Math.round(sc * 15);
      const bob = (poseIdx % 2) * (sc > 2 ? 2 : 0);
      tCtx.save();
      tCtx.imageSmoothingEnabled = false;
      if (locked) tCtx.filter = 'brightness(0) opacity(0.38)';
      if (flip) {
        tCtx.translate(Math.round(x + size), Math.round(y - size * 0.25 + bob));
        tCtx.scale(-1, 1);
        tCtx.drawImage(png, 0, 0, size, size);
      } else {
        tCtx.drawImage(png, Math.round(x), Math.round(y - size * 0.25 + bob), size, size);
      }
      tCtx.restore();
      return;
    }
    const egg = EGGS.find(e => e.id === spId);
    const info = egg ? { shape: 'egg', b: egg.body, s: egg.sub } : (DEX_MAP[spId] || DEX.at(0));
    const bank = (window.DW1_SPRITES && window.DW1_SPRITES[info.shape]) || SHAPES[info.shape] || SHAPES.blob;
    const grid = bank.at(poseIdx % bank.length);
    const pal = locked ? { K: '#1e293b', B: '#334155', S: '#1e293b', A: '#334155', W: '#334155' } : { K: '#0f172a', B: info.b, S: info.s, A: '#ef4444', W: '#ffffff' };
    for (let r = 0; r < grid.length; r++) {
      const row = grid.at(r);
      for (let c = 0; c < row.length; c++) {
        const ch = row.charAt(flip ? row.length - 1 - c : c);
        if (ch === '.') continue;
        tCtx.fillStyle = pal[ch] || '#0f172a';
        tCtx.fillRect(Math.round(x + c * sc), Math.round(y + r * sc), sc, sc);
      }
    }
  }

  function rebornToEgg() {
    const keepUnlocked = st.unlocked;
    st = defSt(); st.species = 'choose_egg'; st.unlocked = keepUnlocked;
    triggerAnim('rebirth', 70); saveGame();
  }

  function openVpetForEvo() {
    document.body.classList.remove('idle-hide');
    document.getElementById('vpChartView').style.display = 'none';
    document.getElementById('vpMainView').style.display = 'flex';
    const wasClosed = !modal.classList.contains('open');
    vpBackdrop.style.display = 'block'; modal.classList.add('open');
    updateUI();
    if (wasClosed) requestAnimationFrame(renderLoop);
  }
  function checkEvolution() {
    if (st.species === 'choose_egg') return;
    const egg = EGGS.find(e => e.id === st.species);
    if (egg && st.ageSec >= 20) { st.species = egg.next; unlock(st.species); st.lifeMax = 3600; openVpetForEvo(); openVpetForEvo(); triggerAnim('evolve', 100); saveGame(); return; }
    const cur = DEX_MAP[st.species];
    if (!cur || !cur.ev.length) return;
    const reqAge = cur.st === 'Bebê I' ? 150 : (cur.st === 'Bebê II' ? 420 : (cur.st === 'Novato' ? 1100 : 2400));
    if (st.ageSec < reqAge) return;
    let next = cur.ev.at(0);
    if (cur.st === 'Novato') {
      if (st.poops >= 3 && DEX_MAP.sukamon) next = 'sukamon';
      else if (st.careMistakes >= 4 && cur.ev.includes('numemon')) next = 'numemon';
      else { const pool = cur.ev.filter(e => e !== 'numemon'); next = pool.at((st.atk + st.def + st.int + st.spd + st.weight) % pool.length); }
      st.lifeMax += 2400;
    } else if (cur.st === 'Campeão') {
      if (st.atk + st.def + st.int + st.spd < 110 || st.careMistakes > 3) return;
      next = cur.ev.at((st.atk + st.int) % cur.ev.length); st.lifeMax += 3600;
    }
    st.species = next; unlock(next); openVpetForEvo(); triggerAnim('evolve', 100); saveGame();
  }

  setInterval(() => {
    if (document.hidden || st.species === 'choose_egg') return;
    st.ageSec += 2;
    if (!st.species.startsWith('egg_')) {
      if (st.sleeping) { st.energy = Math.min(100, st.energy + 1.2); st.hunger = Math.max(0, st.hunger - 0.12); }
      else {
        st.hunger = Math.max(0, st.hunger - 0.35); st.happy = Math.max(0, st.happy - 0.15);
        if (st.poopTimer > 0) {
          st.poopTimer -= 2;
          if (st.poopTimer <= 0) { st.poops = Math.min(4, st.poops + 1); st.careMistakes += 1; st.happy = Math.max(0, st.happy - 10); }
        } else if (Math.random() < 0.025 && st.poops < 4) st.poopTimer = 120;
        if (st.hunger === 0 && Math.random() < 0.04) st.careMistakes += 1;
      }
      if (!st.sleeping && st.energy >= 98) { fullEnergySec += 2; if (fullEnergySec >= 300) st.happy = Math.max(0, st.happy - 0.35); }
      else { fullEnergySec = 0; }
      curPhrase = '';
      if (!st.sleeping) {
        if (st.poopTimer > 0 || st.poops > 0) curPhrase = '🚽';
        else if (st.hunger < 35) curPhrase = '🍖';
        else if (st.energy < 25) curPhrase = '💤';
        else if (st.happy < 45) curPhrase = '🎾';
        else if (fullEnergySec >= 300) curPhrase = '🥱';
      }
      btn.innerHTML = '🥚 V-Pet';
      bubbleEl.textContent = curPhrase;
      bubbleEl.style.display = curPhrase ? 'block' : 'none';
      if (st.careMistakes >= 8 || st.ageSec >= st.lifeMax) rebornToEgg();
    }
    checkEvolution(); if (modal.classList.contains('open')) updateUI(); saveGame();
  }, 2000);
  function renderChart() {
    document.getElementById('vpDexCount').textContent = st.unlocked.length;
    const wrap = document.getElementById('vpChartWrap'); wrap.innerHTML = '';
    ['Bebê I', 'Bebê II', 'Novato', 'Campeão', 'Perfeito'].forEach(stage => {
      const sec = document.createElement('div'); sec.className = 'vp-chart-sec';
      sec.innerHTML = `<h5>${stage}</h5><div class="vp-chart-grid"></div>`;
      const grid = sec.querySelector('.vp-chart-grid');
      DEX.filter(d => d.st === stage).forEach(d => {
        const has = st.unlocked.includes(d.id);
        const card = document.createElement('div'); card.className = 'vp-dex-card' + (has ? ' unlocked' : '');
        const mini = document.createElement('canvas'); mini.width = 36; mini.height = 28; mini.style.imageRendering = 'pixelated';
        drawSpecies(mini.getContext('2d'), d.id, 6, 3, 2, false, !has);
        const lbl = document.createElement('span'); lbl.textContent = has ? d.n : '???';
        card.append(mini, lbl); grid.appendChild(card);
      });
      wrap.appendChild(sec);
    });
  }

  function updateUI() {
    const egg = EGGS.find(e => e.id === st.species), cur = DEX_MAP[st.species];
    document.getElementById('vpHeaderTitle').textContent = st.species === 'choose_egg' ? '🥚 Escolha uma Digitama' : (egg ? `🥚 ${egg.name} (Ovo)` : `🐾 ${cur.n} (${cur.st})`);
    document.getElementById('vpChartBtn').textContent = `📜 Histórico (${st.unlocked.length}/62)`;
    const chooser = document.getElementById('vpEggChooser');
    if (st.species === 'choose_egg') {
      chooser.classList.add('open'); const eg = document.getElementById('vpEggGrid'); eg.innerHTML = '';
      EGGS.forEach(e => {
        const b = document.createElement('button'); b.className = 'vp-egg-btn';
        b.innerHTML = `<span>🥚 ${e.name}</span><small style="color:#94a3b8">${e.desc}</small>`;
        b.onclick = () => { st.species = e.id; st.ageSec = 0; st.careMistakes = 0; st.poops = 0; st.poopTimer = 0; vpBeep('click'); saveGame(); updateUI(); };
        eg.appendChild(b);
      });
    } else chooser.classList.remove('open');
    const lifePct = Math.max(0, Math.min(100, Math.round(100 - (st.ageSec / st.lifeMax) * 100)));
    document.getElementById('vpHungerTxt').textContent = Math.round(st.hunger) + '%'; document.getElementById('vpHungerBar').style.width = Math.round(st.hunger) + '%';
    document.getElementById('vpEnergyTxt').textContent = Math.round(st.energy) + '%'; document.getElementById('vpEnergyBar').style.width = Math.round(st.energy) + '%';
    document.getElementById('vpHappyTxt').textContent = Math.round(st.happy) + '%'; document.getElementById('vpHappyBar').style.width = Math.round(st.happy) + '%';
    document.getElementById('vpLifeTxt').textContent = lifePct + '%'; document.getElementById('vpLifeBar').style.width = lifePct + '%';
    document.getElementById('vpToiletBtn').innerHTML = st.poops > 0 ? '<span>🧹</span><span>Limpar</span>' : '<span>🚽</span><span>Privada</span>';
    document.getElementById('vpSleepBtn').innerHTML = st.sleeping ? '<span>☀️</span><span>Acordar</span>' : '<span>💤</span><span>Dormir</span>';
    document.getElementById('vpStatsGrid').innerHTML = `<div class="vp-stat-chip">❤️ HP: <b>${st.hp}</b></div><div class="vp-stat-chip">💎 MP: <b>${st.mp}</b></div><div class="vp-stat-chip">⚔️ Atq: <b>${st.atk}</b></div><div class="vp-stat-chip">🛡️ Def: <b>${st.def}</b></div><div class="vp-stat-chip">💨 Vel: <b>${st.spd}</b></div><div class="vp-stat-chip">💡 Int: <b>${st.int}</b></div><div class="vp-stat-chip">⚖️ Peso: <b>${st.weight}g</b></div><div class="vp-stat-chip">⚠️ Erros: <b>${st.careMistakes}</b></div>`;
  }

  function renderLoop() {
    if (!modal.classList.contains('open')) return;
    frame++;
    ctx.fillStyle = st.sleeping ? '#0f172a' : '#7dd3fc'; ctx.fillRect(0, 0, 240, 126);
    if (!st.sleeping) { ctx.fillStyle = 'rgba(255,255,255,0.75)'; const cx = (frame * 0.25) % 280 - 40; ctx.fillRect(cx, 14, 34, 8); ctx.fillRect(cx + 6, 9, 20, 6); }
    ctx.fillStyle = '#22c55e'; ctx.fillRect(0, 96, 240, 30);
    if (!st.sleeping && !anim && !st.species.startsWith('egg') && st.species !== 'choose_egg' && frame % 3 === 0) { petX += petDir * 1.4; if (petX > 175) petDir = -1; if (petX < 22) petDir = 1; }
    const bounce = (st.sleeping || st.species === 'choose_egg') ? 0 : (Math.floor(frame / 14) % 2) * 3;
    if (st.species !== 'choose_egg') {
      if (anim) {
        anim.t++;
        if (anim.type === 'eat') { ctx.fillStyle = '#dc2626'; if (anim.t < 55) ctx.fillRect(128, Math.min(74, 16 + anim.t * 2.5), 14, 9); drawSpecies(ctx, st.species, 82, 64 - (anim.t % 10 < 5 ? 4 : 0), 3, false, false); }
        else if (anim.type === 'play') { ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.arc(135, 74 - Math.abs(Math.sin(anim.t * 0.25)) * 26, 6, 0, Math.PI * 2); ctx.fill(); drawSpecies(ctx, st.species, 80, 64 - (anim.t % 12 < 6 ? 6 : 0), 3, false, false); }
        else if (anim.type.startsWith('train_')) { const sw = Math.sin(anim.t * 0.45) * 7; ctx.fillStyle = '#dc2626'; ctx.fillRect(164 + sw, 44, 20, 42); drawSpecies(ctx, st.species, 64, 64, 3, false, false); }
        else if (anim.type === 'clean') { drawSpecies(ctx, st.species, petX, 64, 3, petDir < 0, false); ctx.fillStyle = '#38bdf8'; ctx.fillRect(240 - (anim.t / anim.dur) * 260, 18, 12, 80); }
        else { if (anim.t % 6 < 3) { ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, 240, 126); } drawSpecies(ctx, st.species, 96, 60, 3.5, false, false); }
        if (anim.t >= anim.dur) anim = null;
      } else {
        const pIdx = Math.floor(frame / 14) % 2; drawSpecies(ctx, st.species, petX, 54 + bounce, 3, petDir < 0, false, pIdx);
        ctx.fillStyle = '#78350f';
        for (let i = 0; i < st.poops; i++) { ctx.fillRect(208 - i * 20, 86, 12, 7); ctx.fillRect(211 - i * 20, 82, 6, 4); }
        if (st.sleeping) { ctx.fillStyle = '#f8fafc'; ctx.font = 'bold 12px monospace'; ctx.fillText('Zzz', petX + 34, 46 - (frame % 22) * 0.6); }
        else if (!st.species.startsWith('egg')) {
          if (curPhrase && frame % 36 < 24) {
            ctx.fillStyle = '#ffffff'; ctx.fillRect(petX + 12, 32, 22, 18);
            ctx.font = '13px sans-serif'; ctx.fillText(curPhrase, petX + 16, 46);
          }
        }
      }
    }
    requestAnimationFrame(renderLoop);
  }

  btn.onclick = () => { vpBackdrop.style.display = 'block'; modal.classList.add('open'); vpBeep('click'); updateUI(); requestAnimationFrame(renderLoop); };
  document.getElementById('closeVpetBtn').onclick = () => modal.classList.remove('open'); vpBackdrop.style.display = 'none';
  document.getElementById('vpSfxBtn').onclick = (e) => { vpSound = !vpSound; e.target.textContent = vpSound ? '🔊' : '🔇'; if (vpSound) vpBeep('click'); };
  document.getElementById('vpChartBtn').onclick = () => { vpBeep('click'); renderChart(); document.getElementById('vpMainView').style.display = 'none'; document.getElementById('vpChartView').style.display = 'flex'; };
  document.getElementById('vpBackBtn').onclick = () => { vpBeep('click'); document.getElementById('vpChartView').style.display = 'none'; document.getElementById('vpMainView').style.display = 'flex'; };
  document.getElementById('vpFeedBtn').onclick = () => { if (st.species.startsWith('egg') || st.species === 'choose_egg' || st.sleeping) return; st.hunger = Math.min(100, st.hunger + 25); st.weight = Math.min(99, st.weight + 1); triggerAnim('eat', 70); saveGame(); updateUI(); };
  document.getElementById('vpPlayBtn').onclick = () => { if (st.species.startsWith('egg') || st.species === 'choose_egg' || st.sleeping) return; st.happy = Math.min(100, st.happy + 18); fullEnergySec = 0; st.weight = Math.max(5, st.weight - 1); triggerAnim('play', 70); saveGame(); updateUI(); };
  document.getElementById('vpTrainToggleBtn').onclick = () => { if (!st.species.startsWith('egg') && st.species !== 'choose_egg' && !st.sleeping) document.getElementById('vpTrainPanel').classList.toggle('open'); };
  document.querySelectorAll('#vpTrainPanel .vp-btn').forEach(tb => {
    tb.onclick = () => {
      const k = tb.dataset.tr; _hackSeq.push(k); if (_hackSeq.length > 5) _hackSeq.shift();
      if (st.sleeping) {
        if (document.getElementById('vpTrainPanel').classList.contains('open')) {
          const seq = _hackSeq.join(',');
          if (seq === 'spd,spd,spd,int,spd') { st.energy = 100; _hackSeq = []; triggerAnim('evolve', 35); saveGame(); updateUI(); }
          else if (seq === 'atk,int,int,int,int') { _hackSeq = []; rebornToEgg(); updateUI(); }
        }
        return;
      }
      if (st.energy < 12) return;
      st.energy = Math.max(0, st.energy - 14); st.weight = Math.max(5, st.weight - 1);
      if (k === 'hp') st.hp += 20; else if (k === 'mp') st.mp += 20; else if (k === 'atk') st.atk += 4; else if (k === 'def') st.def += 4; else if (k === 'spd') st.spd += 4; else st.int += 4;
      triggerAnim('train_' + k, 70); checkEvolution(); saveGame(); updateUI();
    };
  });
  document.getElementById('vpToiletBtn').onclick = () => { st.poops = 0; st.poopTimer = 0; st.happy = Math.min(100, st.happy + 5); triggerAnim('clean', 55); saveGame(); updateUI(); };
  document.getElementById('vpSleepBtn').onclick = () => { if (!st.species.startsWith('egg') && st.species !== 'choose_egg') { st.sleeping = !st.sleeping; saveGame(); updateUI(); } };
  document.getElementById('vpSaveCodeBtn').onclick = () => {
    const code = btoa(JSON.stringify(st)), inp = prompt('Copie seu Save ou cole outro código:', code);
    if (inp && inp !== code) { try { st = { ...defSt(), ...JSON.parse(atob(inp.trim())) }; saveGame(); updateUI(); } catch (e) { alert('Código inválido.'); } }
  };

  new MutationObserver(() => {
    vpBackdrop.style.display = modal.classList.contains('open') ? 'block' : 'none';
  }).observe(modal, { attributes: true, attributeFilter: ['class'] });
  vpBackdrop.style.display = modal.classList.contains('open') ? 'block' : 'none';
})();
