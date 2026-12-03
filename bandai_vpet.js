(() => {
  const SAVE_KEY = 'bandai_dm_ver1_save';
  const ROSTER = [
    { id:'botamon', n:'Botamon', st:'Bebê I', minAge: 150 },
    { id:'koromon', n:'Koromon', st:'Bebê II', minAge: 420 },
    { id:'agumon', n:'Agumon', st:'Novato', minAge: 1080 },
    { id:'betamon', n:'Betamon', st:'Novato', minAge: 1080 },
    { id:'greymon', n:'Greymon', st:'Campeão', minAge: 2100 },
    { id:'tyranomon', n:'Tyranomon', st:'Campeão', minAge: 2100 },
    { id:'devimon', n:'Devimon', st:'Campeão', minAge: 2100 },
    { id:'meramon', n:'Meramon', st:'Campeão', minAge: 2100 },
    { id:'airdramon', n:'Airdramon', st:'Campeão', minAge: 2100 },
    { id:'seadramon', n:'Seadramon', st:'Campeão', minAge: 2100 },
    { id:'numemon', n:'Numemon', st:'Campeão', minAge: 2100 },
    { id:'metalgreymon', n:'MetalGreymon', st:'Perfeito', minAge: 999999 },
    { id:'mamemon', n:'Mamemon', st:'Perfeito', minAge: 999999 },
    { id:'monzaemon', n:'Monzaemon', st:'Perfeito', minAge: 999999 }
  ];
  const defSt = () => ({ sp: 'egg', ageSec: 0, hunger: 3, strength: 3, dp: 20, weight: 5, effort: 0, careMistakes: 0, overfeed: 0, poops: 0, sick: false, sleepy: false, lightsOn: true, battles: 0, wins: 0, sound: true, unlocked: [] });
  let st = defSt();
  try { const r = localStorage.getItem(SAVE_KEY); if (r) st = { ...defSt(), ...JSON.parse(r) }; } catch (e) {}
  const unlock = (id) => { if (id !== 'egg' && !st.unlocked.includes(id)) st.unlocked.push(id); };
  unlock(st.sp);
  const save = () => { try { localStorage.setItem(SAVE_KEY, JSON.stringify(st)); } catch (e) {} };

  let _ac = null;
  function beep(seqStr) {
    if (!st.sound || !modal.classList.contains('open')) return;
    try {
      _ac = _ac || new (window.AudioContext || window.webkitAudioContext)();
      if (_ac.state === 'suspended') _ac.resume();
      seqStr.split(',').map(Number).forEach((f, i) => {
        const o = _ac.createOscillator(), g = _ac.createGain();
        o.type = 'square'; o.frequency.value = f;
        g.gain.setValueAtTime(0.04, _ac.currentTime + i * 0.075);
        g.gain.exponentialRampToValueAtTime(0.001, _ac.currentTime + i * 0.075 + 0.065);
        o.connect(g); g.connect(_ac.destination);
        o.start(_ac.currentTime + i * 0.075); o.stop(_ac.currentTime + i * 0.075 + 0.07);
      });
    } catch (e) {}
  }

  const btn = document.createElement('button');
  btn.className = 'vpet-corner-btn'; btn.innerHTML = '🥚 V-Pet';
  document.body.appendChild(btn);

  const modal = document.createElement('div');
  modal.className = 'track-modal'; modal.id = 'vpetModal';
  modal.innerHTML = `
    <div class="dm-brand"><span>DIGITAL MONSTER</span><div style="display:flex;gap:6px;"><button class="vp-mini-pill" id="dmAlbumBtn">📜 0/14</button><button class="vp-mini-pill" id="dmSaveBtn">💾</button><button class="close-modal" id="closeVpetBtn">✕</button></div></div>
    <div class="dm-cage">
      <div class="dm-icons" id="dmTopIcons">
        <div class="dm-ico" data-i="0" title="Status">📊</div>
        <div class="dm-ico" data-i="1" title="Alimentar">🍖</div>
        <div class="dm-ico" data-i="2" title="Treinar">🏋️</div>
        <div class="dm-ico" data-i="3" title="Coliseu">⚔️</div>
      </div>
      <div class="dm-lcd"><canvas id="vpetCanvas" width="160" height="96"></canvas></div>
      <div class="dm-icons" id="dmBotIcons">
        <div class="dm-ico" data-i="4" title="Limpar">🚽</div>
        <div class="dm-ico" data-i="5" title="Luz">💡</div>
        <div class="dm-ico" data-i="6" title="Curar">💉</div>
        <div class="dm-ico" data-i="7" title="Chamado">📣</div>
      </div>
    </div>
    <div class="dm-hw-btns">
      <button class="dm-hw-btn" id="dmBtnA" title="Selecionar">A</button>
      <button class="dm-hw-btn" id="dmBtnB" title="Confirmar">B</button>
      <button class="dm-hw-btn" id="dmBtnC" title="Cancelar / Som">C</button>
    </div>`;
  document.body.appendChild(modal);

  const vpBackdrop = document.createElement('div');
  vpBackdrop.style.cssText = 'position:fixed;inset:0;z-index:998;background:rgba(0,0,0,0.45);display:none;';
  vpBackdrop.onclick = (e) => e.stopPropagation();
  vpBackdrop.ondblclick = (e) => e.stopPropagation();
  modal.ondblclick = (e) => e.stopPropagation();
  document.body.appendChild(vpBackdrop);
  new MutationObserver(() => { vpBackdrop.style.display = modal.classList.contains('open') ? 'block' : 'none'; }).observe(modal, { attributes: true, attributeFilter: ['class'] });
  const canvas = document.getElementById('vpetCanvas'), ctx = canvas.getContext('2d');
  let selIcon = -1, mode = 'walk', subIdx = 0, statPage = 0, frame = 0, petX = 64, petDir = 1, anim = null, trainBar = 0, trainDir = 1, battleInfo = null;

  function drawPx(grid, x, y, sc, flip) {
    ctx.fillStyle = '#0f380f';
    for (let r = 0; r < grid.length; r++) {
      const row = grid.at(r);
      for (let c = 0; c < row.length; c++) {
        if (row.charAt(flip ? row.length - 1 - c : c) === 'X') ctx.fillRect(Math.round(x + c * sc), Math.round(y + r * sc), sc, sc);
      }
    }
  }

  function evolveCheck() {
    if (st.sp === 'egg' && st.ageSec >= 20) { st.sp = 'botamon'; unlock('botamon'); beep('523,659,784,1046'); anim = { t: 'evo', f: 220 }; save(); return; }
    const info = ROSTER.find(r => r.id === st.sp);
    if (!info || st.ageSec < info.minAge) return;
    let next = null;
    if (st.sp === 'botamon') next = 'koromon';
    else if (st.sp === 'koromon') next = st.careMistakes <= 2 ? 'agumon' : 'betamon';
    else if (st.sp === 'agumon') {
      if (st.careMistakes <= 2 && st.effort >= 16) next = 'greymon';
      else if (st.careMistakes >= 3 && st.effort >= 5 && st.effort <= 15) next = 'tyranomon';
      else if (st.careMistakes <= 2 && st.effort < 16) next = 'devimon';
      else if (st.careMistakes >= 3 && st.effort >= 16) next = 'meramon';
      else next = 'numemon';
    } else if (st.sp === 'betamon') {
      if (st.careMistakes <= 2 && st.effort >= 16) next = 'devimon';
      else if (st.careMistakes <= 2 && st.effort < 16) next = 'airdramon';
      else if (st.careMistakes >= 3 && st.effort >= 16) next = 'seadramon';
      else next = 'numemon';
    } else if (info.st === 'Campeão' && st.battles >= 15) {
      const winPct = (st.wins / st.battles) * 100;
      if (st.sp === 'numemon' && winPct >= 60 && st.careMistakes <= 2) next = 'monzaemon';
      else if (st.sp !== 'numemon' && winPct >= 60 && st.careMistakes <= 2) next = 'metalgreymon';
      else if (st.sp !== 'numemon' && winPct >= 40) next = 'mamemon';
    }
    if (next) {
      st.sp = next; unlock(next); document.body.classList.remove('idle-hide'); modal.classList.add('open');
      mode = 'walk'; anim = { t: 'evo', f: 220 }; beep('523,659,784,659,784,1046'); save();
    }
  }

  setInterval(() => {
    if (document.hidden) return;
    st.ageSec += 2;
    if (st.sp !== 'egg') {
      if (!st.lightsOn) { st.dp = Math.min(20, st.dp + 1); if (st.dp >= 20) st.sleepy = false; }
      else {
        if (Math.random() < 0.03) st.hunger = Math.max(0, st.hunger - 1);
        if (Math.random() < 0.03) st.strength = Math.max(0, st.strength - 1);
        if (Math.random() < 0.02 && st.poops < 4) st.poops++;
        if (st.dp <= 4) st.sleepy = true;
        if ((st.hunger === 0 || st.strength === 0 || st.poops >= 3 || st.sick || st.sleepy) && Math.random() < 0.02) st.careMistakes++;
        if (st.careMistakes >= 10 || st.ageSec >= 5400) { const u = st.unlocked; st = defSt(); st.unlocked = u; beep('440,392,349,330'); }
      }
    }
    evolveCheck(); syncIcons(); save();
  }, 2000);

  function syncIcons() {
    document.getElementById('dmAlbumBtn').textContent = `📜 ${st.unlocked.length}/14`;
    const needCall = st.sp !== 'egg' && (st.hunger === 0 || st.strength === 0 || st.poops > 0 || st.sick || (st.sleepy && st.lightsOn));
    btn.innerHTML = needCall ? '🥚 V-Pet 📣' : '🥚 V-Pet';
    document.querySelectorAll('.dm-ico').forEach(el => {
      const idx = Number(el.dataset.i);
      el.classList.toggle('sel', idx === selIcon);
      el.classList.toggle('alert', idx === 7 && needCall);
    });
  }
  function renderLcd() {
    if (!modal.classList.contains('open')) return;
    frame++;
    const dark = !st.lightsOn;
    ctx.fillStyle = dark ? '#306230' : '#9bbc0f'; ctx.fillRect(0, 0, 160, 96);
    ctx.fillStyle = dark ? '#0f380f' : '#8bac0f';
    for (let x = 0; x < 160; x += 4) ctx.fillRect(x, 0, 1, 96);
    for (let y = 0; y < 96; y += 4) ctx.fillRect(0, y, 160, 1);
    ctx.fillStyle = dark ? '#9bbc0f' : '#0f380f'; ctx.font = 'bold 11px monospace';

    if (mode === 'status') {
      const info = ROSTER.find(r => r.id === st.sp) || { n: 'Digitama', st: 'Ovo' };
      const winPct = st.battles ? Math.round((st.wins / st.battles) * 100) : 0;
      if (statPage === 0) { ctx.fillText(info.n.toUpperCase(), 10, 18); ctx.fillText(`IDADE: ${Math.floor(st.ageSec / 60)}m`, 10, 38); ctx.fillText(`PESO : ${st.weight}G`, 10, 56); ctx.fillText(`DP   : ${st.dp}/20`, 10, 74); }
      else if (statPage === 1) { ctx.fillText('FOME:', 10, 22); ctx.fillText('♥'.repeat(st.hunger) + '♡'.repeat(4 - st.hunger), 64, 22); ctx.fillText('FORCA:', 10, 44); ctx.fillText('♥'.repeat(st.strength) + '♡'.repeat(4 - st.strength), 64, 44); ctx.fillText(`TREINO: ${st.effort}`, 10, 66); ctx.fillText(`VITORIA: ${winPct}%`, 10, 84); }
      else { ctx.fillText(`ALBUM: ${st.unlocked.length}/14`, 10, 20); ctx.fillText(st.unlocked.slice(0, 4).join(', '), 10, 40); ctx.fillText(st.unlocked.slice(4, 8).join(', '), 10, 58); ctx.fillText(st.unlocked.slice(8, 14).join(', '), 10, 76); }
    } else if (mode === 'feed') { ctx.fillText('ALIMENTAR:', 14, 22); ctx.fillText((subIdx === 0 ? '> ' : '  ') + 'CARNE (+FOME)', 14, 48); ctx.fillText((subIdx === 1 ? '> ' : '  ') + 'VITAMINA (+DP)', 14, 70); }
    else if (mode === 'lights') { ctx.fillText('LUZ DA TELA:', 14, 22); ctx.fillText((subIdx === 0 ? '> ' : '  ') + 'ACESA (ON)', 14, 48); ctx.fillText((subIdx === 1 ? '> ' : '  ') + 'APAGADA (OFF)', 14, 70); }
    else if (mode === 'call') { const m = st.sick ? 'DOENTE! USE [💉]' : (st.poops > 0 ? 'SUJO! USE [🚽]' : (st.hunger === 0 ? 'FOME! USE [🍖]' : (st.strength === 0 ? 'FRACO! VITAMINA' : ((st.sleepy && st.lightsOn) ? 'SONO! APAGUE [💡]' : 'TUDO OK!')))); ctx.fillText('CHAMADO:', 14, 24); ctx.fillText(m, 14, 52); ctx.fillText('[B] CONFIRMAR', 34, 84); } else if (mode === 'train_res' && battleInfo) { battleInfo.t++; drawPx((window.BANDAI_DM[st.sp]||window.BANDAI_DM.agumon).at(Math.floor(frame/10)%2), 18, 34, 3, false); if (battleInfo.t < 85) { ctx.fillRect(66 + (battleInfo.t/85)*62, 48, 10, 8); if (!battleInfo.won || battleInfo.t < 75) ctx.fillRect(130, 34, 14, 36); } else { ctx.fillText(battleInfo.won ? 'TREINO PERFEITO!' : 'QUASE!', 18, 22); ctx.fillText('[B] CONFIRMAR', 34, 86); } } else if (mode === 'train') {
      trainBar += trainDir * 1.25; if (trainBar >= 100) { trainBar = 100; trainDir = -1; } if (trainBar <= 0) { trainBar = 0; trainDir = 1; }
      ctx.fillText('APERTE [B] NO ALVO!', 14, 22); ctx.strokeStyle = '#0f380f'; ctx.strokeRect(20, 42, 120, 16); ctx.fillRect(88, 42, 24, 16); ctx.fillRect(20, 46, Math.round(trainBar * 1.2), 8);
    } else if (mode === 'battle' && battleInfo) {
      battleInfo.t++; ctx.fillText(`${battleInfo.me} VS ${battleInfo.foe}`, 10, 20);
      const bank = window.BANDAI_DM[st.sp] || window.BANDAI_DM.agumon;
      drawPx(bank.at(Math.floor(frame / 10) % 2), 16, 36, 3, false); drawPx(window.BANDAI_DM[battleInfo.foeId].at(Math.floor(frame / 10) % 2), 96, 36, 3, true);
      if (battleInfo.t < 150) ctx.fillRect(58 + ((battleInfo.t % 15) / 15) * 40, 52, 8, 6);
      else { ctx.fillText(battleInfo.won ? 'VITORIA! (+WIN%)' : 'DERROTA...', 22, 88); ctx.fillText('[B] CONFIRMAR', 34, 72); }
    } else {
      if (st.lightsOn && !anim && st.sp !== 'egg' && frame % 4 === 0) { petX += petDir * 1.5; if (petX > 96) petDir = -1; if (petX < 16) petDir = 1; }
      const bank = window.BANDAI_DM[st.sp] || window.BANDAI_DM.egg, pose = bank.at(Math.floor(frame / 14) % bank.length);
      if (anim) {
        anim.f--; if (anim.t === 'evo' && anim.f % 6 < 3) { ctx.fillStyle = '#0f380f'; ctx.fillRect(0, 0, 160, 96); }
        drawPx(pose, 56, 32, 3, false);
        if (anim.t === 'eat') ctx.fillRect(108, 48, Math.max(2, Math.floor(anim.f / 5)), 10);
        if (anim.t === 'clean') ctx.fillRect(Math.round((anim.f / 40) * 160), 12, 8, 76);
        if (anim.f <= 0) anim = null;
      } else {
        drawPx(pose, petX, 34, 3, petDir < 0);
        for (let i = 0; i < st.poops; i++) { const px = 142 - i * 14; ctx.fillRect(px, 74, 10, 5); ctx.fillRect(px + 2, 70, 6, 4); }
        if (st.sick) ctx.fillText('💀', 132, 22);
        if (!st.lightsOn) ctx.fillText('Zzz...', 20, 26);
      }
    }
    requestAnimationFrame(renderLcd);
  }

  function execIcon(idx) {
    beep('880');
    if (idx === 0) { mode = 'status'; statPage = 0; }
    else if (idx === 1 && st.sp !== 'egg' && st.lightsOn) { mode = 'feed'; subIdx = 0; }
    else if (idx === 2 && st.sp !== 'egg' && st.lightsOn && st.dp >= 2) { mode = 'train'; trainBar = 0; }
    else if (idx === 3 && st.sp !== 'egg' && st.lightsOn && st.dp >= 3) {
      st.dp -= 3; st.battles++;
      const foes = ['agumon', 'greymon', 'devimon', 'tyranomon', 'metalgreymon'], foeId = foes.at(Math.floor(Math.random() * foes.length));
      const won = Math.random() < Math.min(0.88, 0.45 + (st.effort * 0.015) + (st.strength * 0.05));
      if (won) st.wins++;
      battleInfo = { me: st.sp.toUpperCase(), foe: foeId.toUpperCase(), foeId, won, t: 0 }; mode = 'battle'; beep('523,784,1046'); save();
    } else if (idx === 4) { st.poops = 0; anim = { t: 'clean', f: 40 }; beep('440,660,880'); save(); }
    else if (idx === 5) { mode = 'lights'; subIdx = st.lightsOn ? 0 : 1; }
    else if (idx === 6 && st.sick) { st.sick = false; beep('660,880,1046'); save(); } else if (idx === 7) { mode = 'call'; }
    syncIcons();
  }

  document.querySelectorAll('.dm-ico').forEach(el => { el.onclick = () => { selIcon = Number(el.dataset.i); execIcon(selIcon); }; });
  document.getElementById('dmBtnA').onclick = () => { beep('780'); if (mode === 'status') statPage = (statPage + 1) % 3; else if (mode === 'feed' || mode === 'lights') subIdx = (subIdx + 1) % 2; else { selIcon = (selIcon + 1) % 8; syncIcons(); } };
  document.getElementById('dmBtnB').onclick = () => {
    if (mode === 'status') { beep('780'); statPage = (statPage + 1) % 3; }
    else if (mode === 'feed') {
      if (subIdx === 0) { if (st.hunger >= 4) st.overfeed++; st.hunger = Math.min(4, st.hunger + 1); st.weight = Math.min(99, st.weight + 1); }
      else { st.strength = Math.min(4, st.strength + 1); st.dp = Math.min(20, st.dp + 2); st.weight = Math.min(99, st.weight + 2); if (Math.random() < 0.18) st.sick = true; }
      anim = { t: 'eat', f: 40 }; mode = 'walk'; beep('520,660,780'); save();
    } else if (mode === 'lights') { st.lightsOn = (subIdx === 0); mode = 'walk'; beep('660'); save(); }
    else if (mode === 'call') { const m = st.sick ? 'DOENTE! USE [💉]' : (st.poops > 0 ? 'SUJO! USE [🚽]' : (st.hunger === 0 ? 'FOME! USE [🍖]' : (st.strength === 0 ? 'FRACO! VITAMINA' : ((st.sleepy && st.lightsOn) ? 'SONO! APAGUE [💡]' : 'TUDO OK!')))); ctx.fillText('CHAMADO:', 14, 24); ctx.fillText(m, 14, 52); ctx.fillText('[B] CONFIRMAR', 34, 84); } else if (mode === 'train_res' && battleInfo) { battleInfo.t++; drawPx((window.BANDAI_DM[st.sp]||window.BANDAI_DM.agumon).at(Math.floor(frame/10)%2), 18, 34, 3, false); if (battleInfo.t < 85) { ctx.fillRect(66 + (battleInfo.t/85)*62, 48, 10, 8); if (!battleInfo.won || battleInfo.t < 75) ctx.fillRect(130, 34, 14, 36); } else { ctx.fillText(battleInfo.won ? 'TREINO PERFEITO!' : 'QUASE!', 18, 22); ctx.fillText('[B] CONFIRMAR', 34, 86); } } else if (mode === 'train') {
      st.dp = Math.max(0, st.dp - 2); st.weight = Math.max(1, st.weight - 1);
      if (trainBar >= 55 && trainBar <= 82) { st.effort++; beep('659,880,1046'); } else beep('330,260');
      battleInfo = { won: (trainBar >= 52 && trainBar <= 84), t: 0 }; mode = 'train_res'; evolveCheck(); save();
    } else if (mode === 'call' || ((mode === 'train_res' || mode === 'battle') && battleInfo && battleInfo.t >= 85)) { mode = 'walk'; battleInfo = null; beep('780'); } else if (selIcon >= 0) execIcon(selIcon);
    syncIcons();
  };
  document.getElementById('dmBtnC').onclick = () => { if (mode !== 'walk') { mode = 'walk'; beep('520'); } else if (selIcon >= 0) { selIcon = -1; beep('520'); } else { st.sound = !st.sound; if (st.sound) beep('880'); save(); } syncIcons(); };
  btn.onclick = () => { modal.classList.add('open'); syncIcons(); requestAnimationFrame(renderLcd); };
  document.getElementById('closeVpetBtn').onclick = () => modal.classList.remove('open');
  document.getElementById('dmAlbumBtn').onclick = () => { mode = 'status'; statPage = 2; beep('880'); };
  document.getElementById('dmSaveBtn').onclick = () => { const code = btoa(JSON.stringify(st)), inp = prompt('Copie seu Save ou cole outro código:', code); if (inp && inp !== code) { try { st = { ...defSt(), ...JSON.parse(atob(inp.trim())) }; save(); syncIcons(); } catch (e) { alert('Código inválido.'); } } };
  syncIcons();
})();
