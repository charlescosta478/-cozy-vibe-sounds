(() => {
  const SAVE_KEY = 'cozy_digivibe_save_v1';
  const STAGES = {
    egg: { name: 'Digitama', stage: 'Ovo', nextAge: 25, color: '#f8fafc' },
    botamon: { name: 'Botamon', stage: 'Bebê I', nextAge: 180, color: '#1e293b' },
    koromon: { name: 'Koromon', stage: 'Bebê II', nextAge: 480, color: '#f472b6' },
    agumon: { name: 'Agumon', stage: 'Novato', nextAge: 1200, color: '#fb923c' },
    greymon: { name: 'Greymon', stage: 'Campeão', nextAge: 2800, color: '#f97316' },
    tyrannomon: { name: 'Tyrannomon', stage: 'Campeão', nextAge: 2800, color: '#ef4444' },
    numemon: { name: 'Numemon', stage: 'Campeão', nextAge: 2800, color: '#84cc16' },
    metalgreymon: { name: 'MetalGreymon', stage: 'Perfeito', nextAge: 999999, color: '#ea580c' }
  };
  const defSt = () => ({ species: 'egg', ageSec: 0, hunger: 80, energy: 90, weight: 5, hp: 100, mp: 80, atk: 12, def: 10, spd: 10, int: 10, poops: 0, careMistakes: 0, sleeping: false, lcdMode: true, lastTick: Date.now() });
  let st = defSt();
  try { const r = localStorage.getItem(SAVE_KEY); if (r) st = { ...defSt(), ...JSON.parse(r) }; } catch (e) {}
  const saveGame = () => { st.lastTick = Date.now(); try { localStorage.setItem(SAVE_KEY, JSON.stringify(st)); } catch (e) {} };

  const btn = document.createElement('button');
  btn.className = 'vpet-corner-btn'; btn.innerHTML = '🥚 V-Pet';
  document.body.appendChild(btn);

  const modal = document.createElement('div');
  modal.className = 'track-modal'; modal.id = 'vpetModal';
  modal.innerHTML = `<div class="modal-header"><span id="vpHeaderTitle">🥚 Digitama</span><div class="vp-top-actions"><button class="vp-mini-pill" id="vpThemeToggle">📟 LCD</button><button class="vp-mini-pill" id="vpSaveCodeBtn" title="Save">💾</button><button class="close-modal" id="closeVpetBtn">✕</button></div></div><div class="vp-screen-wrap"><canvas id="vpetCanvas" width="160" height="96"></canvas></div><div class="vp-bars"><div class="vp-bar-box">🍖 Fome: <b id="vpHungerTxt">80%</b><div class="vp-bar-fill" id="vpHungerBar" style="width:80%"></div></div><div class="vp-bar-box">⚡ Energia: <b id="vpEnergyTxt">90%</b><div class="vp-bar-fill" id="vpEnergyBar" style="width:90%;background:#facc15"></div></div></div><div class="vp-actions"><button class="vp-btn" id="vpFeedBtn"><span>🍖</span><span>Carne</span></button><button class="vp-btn" id="vpTrainToggleBtn"><span>🏋️</span><span>Treinar</span></button><button class="vp-btn" id="vpCleanBtn"><span>🧹</span><span>Limpar</span></button><button class="vp-btn" id="vpSleepBtn"><span>💤</span><span>Dormir</span></button></div><div class="vp-subpanel" id="vpTrainPanel"><div class="vp-train-grid"><button class="vp-btn" data-tr="atk"><span>🥊</span><span>Ataque/HP</span></button><button class="vp-btn" data-tr="spd"><span>🏃</span><span>Velocidade</span></button><button class="vp-btn" data-tr="int"><span>💡</span><span>Intelecto</span></button></div></div><div class="vp-subpanel open"><div class="vp-stats-grid" id="vpStatsGrid"></div></div>`;
  document.body.appendChild(modal);
  const canvas = document.getElementById('vpetCanvas'), ctx = canvas.getContext('2d');
  let anim = null, petX = 68, petDir = 1, frame = 0;
  const triggerAnim = (type, dur = 80) => { anim = { type, t: 0, dur }; };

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

  function drawPet(x, y, bounce) {
    const dark = st.lcdMode ? '#0f380f' : '#1e293b', bodyCol = st.lcdMode ? '#306230' : (STAGES[st.species]?.color || '#fb923c'), eyeCol = st.lcdMode ? '#9bbc0f' : '#ffffff';
    if (st.species === 'egg') {
      const tilt = Math.sin(frame * 0.25) * 2;
      ctx.fillStyle = dark; ctx.fillRect(x + 4 + tilt, y + 2, 16, 20);
      ctx.fillStyle = st.lcdMode ? '#8bac0f' : '#f8fafc'; ctx.fillRect(x + 6 + tilt, y + 4, 12, 16);
      ctx.fillStyle = bodyCol; ctx.fillRect(x + 8 + tilt, y + 8, 3, 3); ctx.fillRect(x + 13 + tilt, y + 13, 3, 3);
      return;
    }
    const by = y + bounce; ctx.fillStyle = dark;
    if (st.species === 'botamon' || st.species === 'koromon') {
      ctx.fillRect(x + 3, by + 6, 18, 14);
      if (st.species === 'koromon') { ctx.fillRect(x + 4, by, 4, 7); ctx.fillRect(x + 16, by, 4, 7); }
      ctx.fillStyle = bodyCol; ctx.fillRect(x + 5, by + 8, 14, 10);
      ctx.fillStyle = eyeCol; ctx.fillRect(x + 7, by + 11, 3, 3); ctx.fillRect(x + 14, by + 11, 3, 3);
    } else if (st.species === 'numemon') {
      ctx.fillStyle = bodyCol; ctx.fillRect(x + 3, by + 8, 18, 12); ctx.fillRect(x + 5, by + 2, 3, 7); ctx.fillRect(x + 15, by + 2, 3, 7);
      ctx.fillStyle = eyeCol; ctx.fillRect(x + 5, by + 2, 3, 3); ctx.fillRect(x + 15, by + 2, 3, 3);
    } else {
      const big = st.species !== 'agumon', w = big ? 24 : 18, h = big ? 22 : 18;
      ctx.fillStyle = bodyCol; ctx.fillRect(x + 2, by + (24 - h), w, h); ctx.fillRect(x + (petDir > 0 ? w - 2 : -4), by + (24 - h) + 2, 8, 8);
      if (st.species === 'greymon' || st.species === 'metalgreymon') { ctx.fillStyle = dark; ctx.fillRect(x + 4, by - 2, 14, 6); }
      ctx.fillStyle = eyeCol; ctx.fillRect(x + (petDir > 0 ? w : 0), by + (24 - h) + 4, 3, 3);
      ctx.fillStyle = dark; ctx.fillRect(x + 5, by + 22, 4, 3); ctx.fillRect(x + 13, by + 22, 4, 3);
    }
  }

  function renderLoop() {
    if (!modal.classList.contains('open')) return;
    frame++;
    ctx.fillStyle = st.sleeping ? (st.lcdMode ? '#306230' : '#0f172a') : (st.lcdMode ? '#9bbc0f' : '#bae6fd'); ctx.fillRect(0, 0, 160, 96);
    ctx.fillStyle = st.lcdMode ? '#8bac0f' : '#4ade80'; ctx.fillRect(0, 74, 160, 22);
    if (!st.sleeping && !anim && st.species !== 'egg' && frame % 4 === 0) { petX += petDir * 1.5; if (petX > 115) petDir = -1; if (petX < 18) petDir = 1; }
    const bounce = st.sleeping ? 0 : (Math.floor(frame / 10) % 2) * 2, ink = st.lcdMode ? '#0f380f' : '#1e293b';
    if (anim) {
      anim.t++;
      if (anim.type === 'eat') { ctx.fillStyle = st.lcdMode ? '#0f380f' : '#dc2626'; if (anim.t < 60) ctx.fillRect(74, Math.min(54, 10 + anim.t * 2), 12, 8); drawPet(50, 50, (anim.t % 8 < 4) ? -3 : 0); }
      else if (anim.type.startsWith('train_')) {
        const sw = Math.sin(anim.t * 0.4) * 5; ctx.fillStyle = ink;
        if (anim.type === 'train_atk') { ctx.fillRect(116 + sw, 28, 14, 34); drawPet(84 + Math.abs(sw), 50, -2); }
        else if (anim.type === 'train_spd') { ctx.fillRect(46, 70, 68, 4); drawPet(68, 48, (anim.t % 4 < 2) ? -4 : 0); }
        else { ctx.fillRect(108, 34, 24, 20); if (anim.t % 12 < 6) { ctx.fillStyle = '#facc15'; ctx.fillRect(74, 32, 8, 8); } drawPet(66, 50, 0); }
      } else if (anim.type === 'clean') { drawPet(petX, 50, 0); ctx.fillStyle = st.lcdMode ? '#0f380f' : '#38bdf8'; ctx.fillRect(160 - (anim.t / anim.dur) * 180, 18, 10, 58); }
      else if (anim.type === 'evolve') { if (anim.t % 6 < 3) { ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, 160, 96); } drawPet(68, 46, -4); }
      if (anim.t >= anim.dur) anim = null;
    } else {
      drawPet(petX, 50, bounce); ctx.fillStyle = st.lcdMode ? '#0f380f' : '#78350f';
      for (let i = 0; i < st.poops; i++) { const px = 136 - i * 14; ctx.fillRect(px, 66, 10, 6); ctx.fillRect(px + 2, 62, 6, 4); }
      if (st.sleeping) { ctx.fillStyle = '#f8fafc'; ctx.font = 'bold 10px monospace'; ctx.fillText('Zzz', petX + 20, 38 - (frame % 20)); }
    }
    requestAnimationFrame(renderLoop);
  }

  btn.onclick = () => { modal.classList.add('open'); updateUI(); requestAnimationFrame(renderLoop); };
  document.getElementById('closeVpetBtn').onclick = () => modal.classList.remove('open');
  document.getElementById('vpThemeToggle').onclick = () => { st.lcdMode = !st.lcdMode; saveGame(); updateUI(); };
  document.getElementById('vpFeedBtn').onclick = () => { if (st.species === 'egg' || st.sleeping) return; st.hunger = Math.min(100, st.hunger + 22); st.weight = Math.min(99, st.weight + 2); st.hp += 5; triggerAnim('eat', 75); saveGame(); updateUI(); };
  document.getElementById('vpTrainToggleBtn').onclick = () => { if (st.species !== 'egg' && !st.sleeping) document.getElementById('vpTrainPanel').classList.toggle('open'); };
  document.querySelectorAll('#vpTrainPanel .vp-btn').forEach(tb => {
    tb.onclick = () => {
      if (st.energy < 12) return;
      const k = tb.dataset.tr; st.energy = Math.max(0, st.energy - 14); st.hunger = Math.max(0, st.hunger - 8); st.weight = Math.max(5, st.weight - 1);
      if (k === 'atk') { st.atk += 3; st.hp += 15; } else if (k === 'spd') { st.spd += 3; st.def += 2; } else { st.int += 3; st.mp += 12; }
      triggerAnim('train_' + k, 80); checkEvolution(); saveGame(); updateUI();
    };
  });
  document.getElementById('vpCleanBtn').onclick = () => { st.poops = 0; triggerAnim('clean', 55); saveGame(); updateUI(); };
  document.getElementById('vpSleepBtn').onclick = () => { if (st.species !== 'egg') { st.sleeping = !st.sleeping; saveGame(); updateUI(); } };
  document.getElementById('vpSaveCodeBtn').onclick = () => {
    const code = btoa(JSON.stringify(st)), inp = prompt('Copie seu Save ou cole outro código:', code);
    if (inp && inp !== code) { try { st = { ...defSt(), ...JSON.parse(atob(inp.trim())) }; saveGame(); updateUI(); } catch (e) { alert('Código inválido.'); } }
  };
})();
