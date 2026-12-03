(() => {
  const SAVE_KEY = 'cozy_digivibe_save_v1';
  const STAGES = {
    egg: { name: 'Digitama', stage: 'Ovo', nextAge: 25, body: '#f8fafc', sub: '#38bdf8' },
    botamon: { name: 'Botamon', stage: 'Bebê I', nextAge: 180, body: '#1e293b', sub: '#facc15' },
    koromon: { name: 'Koromon', stage: 'Bebê II', nextAge: 480, body: '#f472b6', sub: '#be185d' },
    agumon: { name: 'Agumon', stage: 'Novato', nextAge: 1200, body: '#fb923c', sub: '#22c55e' },
    greymon: { name: 'Greymon', stage: 'Campeão', nextAge: 2800, body: '#f97316', sub: '#78350f' },
    tyrannomon: { name: 'Tyrannomon', stage: 'Campeão', nextAge: 2800, body: '#ef4444', sub: '#fde047' },
    numemon: { name: 'Numemon', stage: 'Campeão', nextAge: 2800, body: '#84cc16', sub: '#f472b6' },
    metalgreymon: { name: 'MetalGreymon', stage: 'Perfeito', nextAge: 999999, body: '#ea580c', sub: '#64748b' }
  };
  const SPRITES = {
    egg: [
      ["......KKKK......",".....KBBBBK.....","....KBBSSBBK....","...KBBBBBBBBK...","...KBBSSBBBBK...","..KBBBBBBBBBBK..","..KBBBBBBSSBBK..","..KBBSSBBBBBBK..","..KBBBBBBBBBBK..","..KBBBBSSBBBBK..","...KBBBBBBBBK...","....KBBBBBBK....",".....KKKKKK....."],
      [".....KKKK.......","....KBBBBK......","...KBBSSBBK.....","..KBBBBBBBBK....","..KBBSSBBBBK....",".KBBBBBBBBBBK...",".KBBBBBBSSBBK...",".KBBSSBBBBBBK...",".KBBBBBBBBBBK...",".KBBBBSSBBBBK...","..KBBBBBBBBK....","...KBBBBBBK.....","....KKKKKK......"]
    ],
    botamon: [
      ["................","....KK....KK....","...KBBKKKKBBK...","..KBBBBBBBBBBK..",".KBBBBBBBBBBBBK.",".KBBBBBBBBBBBBK.","KBBBBWWKKWWBBBBK","KBBBBWSKKWSBBBBK","KBBBBBBBBBBBBBBK",".KBBBBBBBBBBBBK.","..KBBBBBBBBBBK..","...KKKKKKKKKK..."],
      ["................","................","....KK....KK....","...KBBKKKKBBK...","..KBBBBBBBBBBK..",".KBBBBBBBBBBBBK.","KBBBBWWKKWWBBBBK","KBBBBWSKKWSBBBBK","KBBBBBBBBBBBBBBK","KBBBBBBBBBBBBBBK",".KBBBBBBBBBBBBK.","..KKKKKKKKKKKK.."]
    ],
    koromon: [
      ["..KK........KK..",".KBBK......KBBK.",".KBBBK....KBBBK.","..KBBKKKKKKBBK..","..KBBBBBBBBBBK..",".KBBBBBBBBBBBBK.",".KBBBKKBBBBKKBK.",".KBBBKWBBBBKWBK.",".KBBBBBBBBBBBBK.","..KBBBKKKKBBBK..","...KBBBBBBBBK...","....KKKKKKKK...."],
      ["................",".KK..........KK.","KBBK........KBBK","KBBBK......KBBBK",".KBBBKKKKKKBBBK.",".KBBBBBBBBBBBBK.","KBBBBKKBBBBKKBBK","KBBBBKWBBBBKWBBK","KBBBBBBBBBBBBBBK",".KBBBBKKKKBBBBK.","..KBBBBBBBBBBK..","...KKKKKKKKKK..."]
    ],
    agumon: [
      ["......KKKKKK....",".....KBBBBBBK...","....KBBBBKWBBK..","....KBBBBKKBBBK.","....KBBBBBBBBBK.","....KBBBBKKKKK..","..KKKBBBBK......",".KBBBBBBBBKK....","KBBBBBBBBBBWK...",".KKKBBBBBBK.....","...KBBBBBBK.....","...KBBKKBBK.....","..KWWK..KWWK...."],
      ["................","......KKKKKK....",".....KBBBBBBK...","....KBBBBKWBBK..","....KBBBBKKBBBK.","....KBBBBBBBBBK.","....KBBBBKKKKK..",".KKKKBBBBK......","KBBBBBBBBBBWK...",".KKKBBBBBBK.....","...KBBBBBBK.....","..KBBK..KBBK....",".KWWK....KWWK..."]
    ]
  };
  SPRITES.greymon = [
    ["....KK....KK....","...KSSK..KSSK...","...KSSSSSSSSK...","..KSSSSSSSSKWK..","..KSSSSSSSKKKK..","...KBBBBBBBBK...",".KKKBBBBBBBBKK..","KBBBBBBBBBBBBWK.","KBBBBSSBBBBBBK..",".KKKBBBBBBBBK...","...KBBBBBBBBK...","..KBBBK..KBBBK..",".KWWWK....KWWWK."],
    ["................","....KK....KK....","...KSSK..KSSK...","...KSSSSSSSSK...","..KSSSSSSSSKWK..","..KSSSSSSSKKKK..",".KKKBBBBBBBBK...","KBBBBBBBBBBBBWK.","KBBBBSSBBBBBBK..",".KKKBBBBBBBBK...","...KBBBBBBBBK...","...KBBBK.KBBBK..","..KWWWK...KWWWK."]
  ];
  SPRITES.tyrannomon = [
    ["...KK.KKKKKK....","..KSSKBBBBBBK...","...KKBBBBKWBBK..","..KSSKBBBBKKBBK.","...KKBBBBBBBBBK.","..KSSKBBBKKKKK..",".KKKBBBBBBBBKK..","KBBBBBBBBBBBBWK.",".KKKBBBBSSBBK...","...KBBBBSSBBK...","...KBBBBBBBBK...","..KBBBK..KBBBK..",".KWWWK....KWWWK."],
    ["................","...KK.KKKKKK....","..KSSKBBBBBBK...","...KKBBBBKWBBK..","..KSSKBBBBKKBBK.","...KKBBBBBBBBBK.",".KKKKBBBBKKKKK..","KBBBBBBBBBBBBWK.",".KKKBBBBSSBBK...","...KBBBBSSBBK...","...KBBBBBBBBK...","...KBBBK.KBBBK..","..KWWWK...KWWWK."]
  ];
  SPRITES.numemon = [
    ["...KK......KK...","..KWWK....KWWK..","..KWKK....KWKK..","...KK......KK...","...KBBBBBBBBK...","..KBBBBBBBBBBK..",".KBBBBBBBBBBBBK.",".KBBBBKKKKBBBBK.","KBBBBBBBBBBBBBBK","KBBBBBBBBBBBBBBK",".KKKKKKKKKKKKKK."],
    ["................","..KK........KK..",".KWWK......KWWK.",".KWKK......KWKK.","..KK........KK..","..KBBBBBBBBBBK..",".KBBBBBBBBBBBBK.","KBBBBBBBBBBBBBBK","KBBBBBKKKKBBBBBK","KBBBBBBBBBBBBBBK",".KKKKKKKKKKKKKK."]
  ];
  SPRITES.metalgreymon = [
    ["..KK.KK....KK...",".KWWKSSK..KSSK..",".KWWKSSSSSSSSK..","..KKSSSSSSSSKWK.","..KSSSSSSSSKKKK.",".KKKKBBBBBBBBK..","KSSSSBBBBBBBBWK.","KSSSSBBSSBBBBK..",".KKKKBBBBBBBBK..","...KBBBBBBBBK...","..KBBBK..KBBBK..",".KWWWK....KWWWK."],
    ["................","..KK.KK....KK...",".KWWKSSK..KSSK..",".KWWKSSSSSSSSK..","..KKSSSSSSSSKWK.",".KKKKBBBBBBBBK..","KSSSSBBBBBBBBWK.","KSSSSBBSSBBBBK..",".KKKKBBBBBBBBK..","...KBBBBBBBBK...","...KBBBK.KBBBK..","..KWWWK...KWWWK."]
  ];
  const PROPS = {
    meat: ["....KKK...","...KWWWK..","..KRRRRWK.",".KRRRRRRK.","KRRRRRRRRK","KRRRRRRRRK",".KRRRRRRK.","..KKKKKK.."],
    poop: ["....KK....","...KBBK...","..KBBBBK..",".KBBBBBBK.","KBBBBBBBBK",".KKKKKKKK."],
    fire: ["..KK..","KRRRRK","RRWWRR","KRRRRK","..KK.."]
  };
  const defSt = () => ({ species: 'egg', ageSec: 0, hunger: 80, energy: 90, weight: 5, hp: 100, mp: 80, atk: 12, def: 10, spd: 10, int: 10, poops: 0, careMistakes: 0, sleeping: false, lcdMode: false, lastTick: Date.now() });
  let st = defSt();
  try { const r = localStorage.getItem(SAVE_KEY); if (r) st = { ...defSt(), ...JSON.parse(r) }; } catch (e) {}
  const saveGame = () => { st.lastTick = Date.now(); try { localStorage.setItem(SAVE_KEY, JSON.stringify(st)); } catch (e) {} };

  const btn = document.createElement('button');
  btn.className = 'vpet-corner-btn'; btn.innerHTML = '🥚 V-Pet';
  document.body.appendChild(btn);

  const modal = document.createElement('div');
  modal.className = 'track-modal'; modal.id = 'vpetModal';
  modal.innerHTML = `<div class="modal-header"><span id="vpHeaderTitle">🥚 Digitama</span><div class="vp-top-actions"><button class="vp-mini-pill" id="vpSfxBtn" title="Som V-Pet">🔊</button><button class="vp-mini-pill" id="vpThemeToggle">🎨 Cor</button><button class="vp-mini-pill" id="vpSaveCodeBtn" title="Save">💾</button><button class="close-modal" id="closeVpetBtn">✕</button></div></div><div class="vp-screen-wrap"><canvas id="vpetCanvas" width="240" height="135"></canvas></div><div class="vp-bars"><div class="vp-bar-box">🍖 Fome: <b id="vpHungerTxt">80%</b><div class="vp-bar-fill" id="vpHungerBar" style="width:80%"></div></div><div class="vp-bar-box">⚡ Energia: <b id="vpEnergyTxt">90%</b><div class="vp-bar-fill" id="vpEnergyBar" style="width:90%;background:#facc15"></div></div></div><div class="vp-actions"><button class="vp-btn" id="vpFeedBtn"><span>🍖</span><span>Carne</span></button><button class="vp-btn" id="vpTrainToggleBtn"><span>🏋️</span><span>Treinar</span></button><button class="vp-btn" id="vpCleanBtn"><span>🧹</span><span>Limpar</span></button><button class="vp-btn" id="vpSleepBtn"><span>💤</span><span>Dormir</span></button></div><div class="vp-subpanel" id="vpTrainPanel"><div class="vp-train-grid"><button class="vp-btn" data-tr="atk"><span>🥊</span><span>Ataque/HP</span></button><button class="vp-btn" data-tr="spd"><span>🏃</span><span>Velocidade</span></button><button class="vp-btn" data-tr="int"><span>💡</span><span>Intelecto</span></button></div></div><div class="vp-subpanel open"><div class="vp-stats-grid" id="vpStatsGrid"></div></div>`;
  document.body.appendChild(modal);

  const canvas = document.getElementById('vpetCanvas'), ctx = canvas.getContext('2d');
  let anim = null, petX = 96, petDir = 1, frame = 0;
  let vpSound = true, _ac = null;
  function vpBeep(kind) {
    if (!vpSound || !modal.classList.contains('open')) return;
    try {
      _ac = _ac || new (window.AudioContext || window.webkitAudioContext)();
      if (_ac.state === 'suspended') _ac.resume();
      const seqs = {
        click:, eat:, clean:,
        train:, evolve: [523, 659, 784, 659, 784, 1046]
      };
      const notes = seqs[kind] || seqs.click;
      notes.forEach((freq, i) => {
        const osc = _ac.createOscillator(), g = _ac.createGain();
        osc.type = 'square'; osc.frequency.value = freq;
        g.gain.setValueAtTime(0.045, _ac.currentTime + i * 0.08);
        g.gain.exponentialRampToValueAtTime(0.001, _ac.currentTime + i * 0.08 + 0.07);
        osc.connect(g); g.connect(_ac.destination);
        osc.start(_ac.currentTime + i * 0.08);
        osc.stop(_ac.currentTime + i * 0.08 + 0.075);
      });
    } catch (e) {}
  }
  const triggerAnim = (type, dur = 85) => { anim = { type, t: 0, dur }; vpBeep(type.startsWith('train') ? 'train' : type); };

  function drawGrid(grid, x, y, sc, flip, pal) {
    for (let r = 0; r < grid.length; r++) {
      const row = grid.at(r);
      for (let col = 0; col < row.length; col++) {
        const ch = row.charAt(flip ? row.length - 1 - col : col);
        if (ch === '.') continue;
        ctx.fillStyle = pal[ch] || '#0f172a';
        ctx.fillRect(Math.round(x + col * sc), Math.round(y + r * sc), sc, sc);
      }
    }
  }

  function getPal(sp) {
    if (st.lcdMode) return { K: '#0f380f', B: '#306230', S: '#0f380f', W: '#9bbc0f', R: '#0f380f' };
    const info = STAGES[sp] || STAGES.agumon;
    return { K: '#0f172a', B: info.body, S: info.sub, W: '#ffffff', R: '#ef4444' };
  }

  function checkEvolution() {
    const info = STAGES[st.species];
    if (!info || st.ageSec < info.nextAge) return;
    let next = null;
    if (st.species === 'egg') next = 'botamon';
    else if (st.species === 'botamon') next = 'koromon';
    else if (st.species === 'koromon') next = 'agumon';
    else if (st.species === 'agumon') next = st.careMistakes >= 3 ? 'numemon' : (st.atk >= 28 && st.weight >= 20 ? 'greymon' : 'tyrannomon');
    else if ((st.species === 'greymon' || st.species === 'tyrannomon') && st.atk >= 55 && st.int >= 35 && st.careMistakes <= 1) next = 'metalgreymon';
    if (next) { st.species = next; triggerAnim('evolve', 100); saveGame(); }
  }
  function advanceTime(sec) {
    if (sec <= 0) return;
    st.ageSec += sec;
    if (st.species !== 'egg') {
      if (st.sleeping) { st.energy = Math.min(100, st.energy + sec * 0.25); st.hunger = Math.max(0, st.hunger - sec * 0.03); }
      else {
        st.hunger = Math.max(0, st.hunger - sec * 0.06); st.energy = Math.max(0, st.energy - sec * 0.04);
        if (Math.random() < sec * 0.004 && st.poops < 3) st.poops += 1;
        if (st.hunger === 0 && Math.random() < sec * 0.003) st.careMistakes += 1;
      }
    }
    checkEvolution();
  }
  const off = Math.min(3600, Math.floor((Date.now() - (st.lastTick || Date.now())) / 1000));
  if (off > 5) { advanceTime(off); saveGame(); }
  setInterval(() => { advanceTime(2); if (modal.classList.contains('open')) updateUI(); saveGame(); }, 2000);

  function updateUI() {
    const info = STAGES[st.species] || STAGES.egg;
    document.getElementById('vpHeaderTitle').textContent = `🥚 ${info.name} (${info.stage})`;
    document.getElementById('vpThemeToggle').textContent = st.lcdMode ? '📟 LCD' : '🎨 Cor';
    document.getElementById('vpHungerTxt').textContent = Math.round(st.hunger) + '%';
    document.getElementById('vpHungerBar').style.width = Math.round(st.hunger) + '%';
    document.getElementById('vpEnergyTxt').textContent = Math.round(st.energy) + '%';
    document.getElementById('vpEnergyBar').style.width = Math.round(st.energy) + '%';
    document.getElementById('vpSleepBtn').innerHTML = st.sleeping ? '<span>☀️</span><span>Acordar</span>' : '<span>💤</span><span>Dormir</span>';
    document.getElementById('vpStatsGrid').innerHTML = `<div class="vp-stat-chip">⚖️ Peso: <b>${st.weight}g</b></div><div class="vp-stat-chip">❤️ HP: <b>${st.hp}</b></div><div class="vp-stat-chip">💎 MP: <b>${st.mp}</b></div><div class="vp-stat-chip">⚔️ Atq: <b>${st.atk}</b></div><div class="vp-stat-chip">🛡️ Def: <b>${st.def}</b></div><div class="vp-stat-chip">💨 Vel: <b>${st.spd}</b> | 💡 <b>${st.int}</b></div>`;
  }

  function renderLoop() {
    if (!modal.classList.contains('open')) return;
    frame++;
    const lcd = st.lcdMode;
    ctx.fillStyle = st.sleeping ? (lcd ? '#306230' : '#0f172a') : (lcd ? '#9bbc0f' : '#7dd3fc'); ctx.fillRect(0, 0, 240, 135);
    if (!lcd && !st.sleeping) {
      ctx.fillStyle = 'rgba(255,255,255,0.75)';
      const cx = (frame * 0.25) % 280 - 40;
      ctx.fillRect(cx, 16, 34, 8); ctx.fillRect(cx + 6, 11, 20, 6);
      ctx.fillRect((cx + 130) % 280 - 40, 26, 28, 7);
    }
    ctx.fillStyle = lcd ? '#8bac0f' : '#22c55e'; ctx.fillRect(0, 102, 240, 33);
    ctx.fillStyle = lcd ? '#306230' : '#15803d'; ctx.fillRect(0, 102, 240, 3);

    if (!st.sleeping && !anim && st.species !== 'egg' && frame % 3 === 0) {
      petX += petDir * 1.4;
      if (petX > 175) petDir = -1;
      if (petX < 22) petDir = 1;
    }

    const spList = SPRITES[st.species] || SPRITES.egg;
    const pose = spList.at(Math.floor(frame / 14) % spList.length);
    const pal = getPal(st.species);

    if (anim) {
      anim.t++;
      if (anim.type === 'eat') {
        const my = Math.min(76, 16 + anim.t * 2.5);
        if (anim.t < 65) drawGrid(PROPS.meat, 126, my - (anim.t > 35 ? (anim.t - 35) * 0.2 : 0), 2, false, pal);
        drawGrid(pose, 78, 62 - (anim.t % 10 < 5 ? 4 : 0), 3, false, pal);
        if (anim.t > 55) { ctx.fillStyle = lcd ? '#0f380f' : '#ef4444'; ctx.font = '14px sans-serif'; ctx.fillText('♥', 96, 48 - (anim.t - 55) * 0.5); }
      } else if (anim.type === 'train_atk') {
        const hit = anim.t > 38;
        const sw = hit ? Math.sin((anim.t - 38) * 0.45) * 8 : 0;
        ctx.fillStyle = lcd ? '#0f380f' : '#334155'; ctx.fillRect(172 + sw * 0.4, 24, 2, 24);
        ctx.fillStyle = lcd ? '#306230' : '#dc2626'; ctx.fillRect(162 + sw, 48, 22, 42);
        drawGrid(pose, 56, 62, 3, false, pal);
        if (anim.t >= 18 && anim.t <= 42) drawGrid(PROPS.fire, 104 + ((anim.t - 18) / 24) * 56, 72, 3, false, pal);
      } else if (anim.type === 'train_spd') {
        ctx.fillStyle = lcd ? '#0f380f' : '#334155'; ctx.fillRect(76, 98, 88, 6);
        drawGrid(pose, 98, 58 - (anim.t % 6 < 3 ? 5 : 0), 3, false, pal);
        ctx.fillStyle = lcd ? '#0f380f' : '#ffffff'; ctx.fillRect(78 - (anim.t % 15), 88, 5, 3);
      } else if (anim.type === 'train_int') {
        ctx.fillStyle = lcd ? '#0f380f' : '#1e293b'; ctx.fillRect(156, 44, 42, 30);
        ctx.strokeStyle = '#ffffff'; ctx.strokeRect(160, 48, 34, 22);
        drawGrid(pose, 86, 62, 3, false, pal);
        if (anim.t % 16 < 9) { ctx.font = '15px sans-serif'; ctx.fillText('💡', 102, 46); }
      } else if (anim.type === 'clean') {
        drawGrid(pose, petX, 62, 3, petDir < 0, pal);
        const wx = 240 - (anim.t / anim.dur) * 260;
        ctx.fillStyle = lcd ? '#0f380f' : '#38bdf8'; ctx.fillRect(wx, 20, 12, 84);
      } else if (anim.type === 'evolve') {
        if (anim.t % 6 < 3) { ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, 240, 135); }
        drawGrid(pose, 96, 56, 3.4, false, pal);
      }
      if (anim.t >= anim.dur) anim = null;
    } else {
      ctx.fillStyle = 'rgba(0,0,0,0.18)'; ctx.fillRect(petX + 8, 99, 32, 4);
      drawGrid(pose, petX, 62, 3, petDir < 0, pal);
      for (let i = 0; i < st.poops; i++) drawGrid(PROPS.poop, 208 - i * 22, 86, 2, false, pal);
      if (st.sleeping) { ctx.fillStyle = '#f8fafc'; ctx.font = 'bold 12px monospace'; ctx.fillText('Zzz', petX + 36, 48 - (frame % 22) * 0.6); }
    }
    requestAnimationFrame(renderLoop);
  }

  document.getElementById('vpSfxBtn').onclick = (e) => { vpSound = !vpSound; e.target.textContent = vpSound ? '🔊' : '🔇'; if (vpSound) vpBeep('click'); };
  btn.onclick = () => { vpBeep('click'); modal.classList.add('open'); updateUI(); requestAnimationFrame(renderLoop); };
  document.getElementById('closeVpetBtn').onclick = () => modal.classList.remove('open');
  document.getElementById('vpThemeToggle').onclick = () => { st.lcdMode = !st.lcdMode; saveGame(); updateUI(); };
  document.getElementById('vpFeedBtn').onclick = () => { if (st.species === 'egg' || st.sleeping) return; st.hunger = Math.min(100, st.hunger + 22); st.weight = Math.min(99, st.weight + 2); st.hp += 5; triggerAnim('eat', 85); saveGame(); updateUI(); };
  document.getElementById('vpTrainToggleBtn').onclick = () => { if (st.species !== 'egg' && !st.sleeping) document.getElementById('vpTrainPanel').classList.toggle('open'); };
  document.querySelectorAll('#vpTrainPanel .vp-btn').forEach(tb => {
    tb.onclick = () => {
      if (st.energy < 12) return;
      const k = tb.dataset.tr; st.energy = Math.max(0, st.energy - 14); st.hunger = Math.max(0, st.hunger - 8); st.weight = Math.max(5, st.weight - 1);
      if (k === 'atk') { st.atk += 3; st.hp += 15; } else if (k === 'spd') { st.spd += 3; st.def += 2; } else { st.int += 3; st.mp += 12; }
      triggerAnim('train_' + k, 85); checkEvolution(); saveGame(); updateUI();
    };
  });
  document.getElementById('vpCleanBtn').onclick = () => { st.poops = 0; triggerAnim('clean', 55); saveGame(); updateUI(); };
  document.getElementById('vpSleepBtn').onclick = () => { if (st.species !== 'egg') { st.sleeping = !st.sleeping; saveGame(); updateUI(); } };
  document.getElementById('vpSaveCodeBtn').onclick = () => {
    const code = btoa(JSON.stringify(st)), inp = prompt('Copie seu Save ou cole outro código:', code);
    if (inp && inp !== code) { try { st = { ...defSt(), ...JSON.parse(atob(inp.trim())) }; saveGame(); updateUI(); } catch (e) { alert('Código inválido.'); } }
  };
})();
