(() => {
  const SAVE_KEY = 'bandai_dmx_allstars_v1';
  const ROSTER = [
    { id:'dodomon', n:'Dodomon', st:'Bebê I', minAge: 140 },
    { id:'gigimon', n:'Gigimon', st:'Bebê I', minAge: 140 },
    { id:'dorimon', n:'Dorimon', st:'Bebê II', minAge: 380 },
    { id:'koromon', n:'Koromon X', st:'Bebê II', minAge: 380 },
    { id:'dorumon', n:'Dorumon', st:'Novato', minAge: 960 },
    { id:'agumonx', n:'Agumon X', st:'Novato', minAge: 960 },
    { id:'guilmonx', n:'Guilmon X', st:'Novato', minAge: 960 },
    { id:'dorugamon', n:'Dorugamon', st:'Campeão', minAge: 1800 },
    { id:'greymonx', n:'Greymon X', st:'Campeão', minAge: 1800 },
    { id:'growlmonx', n:'Growlmon X', st:'Campeão', minAge: 1800 },
    { id:'numemonx', n:'Numemon X', st:'Campeão', minAge: 1800 },
    { id:'dorugreymon', n:'DoruGreymon', st:'Perfeito', minAge: 3000 },
    { id:'metalgreymonx', n:'MetalGreymon X', st:'Perfeito', minAge: 3000 },
    { id:'wargrowlmonx', n:'WarGrowlmon X', st:'Perfeito', minAge: 3000 },
    { id:'monzaemonx', n:'Monzaemon X', st:'Perfeito', minAge: 3000 },
    { id:'alphamon', n:'Alphamon', st:'Mega', minAge: 999999 },
    { id:'wargreymonx', n:'WarGreymon X', st:'Mega', minAge: 999999 },
    { id:'dukemonx', n:'Dukemon X', st:'Mega', minAge: 999999 },
    { id:'beelzemonx', n:'Beelzemon X', st:'Mega', minAge: 999999 },
    { id:'omegamonx', n:'Omegamon X', st:'Mega', minAge: 999999 }
  ];
  const QUESTS = [
    { area: 1, boss: 'greymonx', name: 'AREA 1: BOSQUE X', pwr: 28 },
    { area: 2, boss: 'dorugamon', name: 'AREA 2: VALE X', pwr: 48 },
    { area: 3, boss: 'metalgreymonx', name: 'AREA 3: FORJA X', pwr: 72 },
    { area: 4, boss: 'beelzemonx', name: 'AREA 4: ABISMO X', pwr: 105 },
    { area: 5, boss: 'alphamon', name: 'AREA 5: TRONO X', pwr: 140 },
    { area: 6, boss: 'omegamonx', name: 'AREA 6: OMEGA FINAL', pwr: 185 }
  ];
  const defSt = () => ({ sp: 'egg', ageSec: 0, lv: 1, exp: 0, hp: 20, atk: 12, spd: 10, hunger: 3, strength: 3, dp: 20, weight: 5, effort: 0, careMistakes: 0, poops: 0, sick: false, sleepy: false, lightsOn: true, frozen: false, questArea: 1, battles: 0, wins: 0, sound: true, unlocked: [] });
  let st = defSt();
  try { const r = localStorage.getItem(SAVE_KEY); if (r) st = { ...defSt(), ...JSON.parse(r) }; } catch (e) {}
  const unlock = (id) => { if (id !== 'egg' && !st.unlocked.includes(id)) st.unlocked.push(id); };
  unlock(st.sp);
  const save = () => { try { localStorage.setItem(SAVE_KEY, JSON.stringify(st)); } catch (e) {} };
  const beep = (s) => { if (st.sound && modal.classList.contains('open') && window.playDigiBeep) window.playDigiBeep(s); };
  const cry = (sp) => { if (st.sound && modal.classList.contains('open') && window.playDigiCry) window.playDigiCry(sp); };

  const btn = document.createElement('button');
  btn.className = 'vpet-corner-btn'; btn.innerHTML = '❌ DMX';
  document.body.appendChild(btn);

  const modal = document.createElement('div');
  modal.className = 'track-modal'; modal.id = 'vpetModal';
  modal.innerHTML = `
    <div class="dm-brand"><span>DIGITAL MONSTER X</span><div style="display:flex;gap:5px;"><button class="vp-mini-pill" id="dmAlbumBtn">📜 0/20</button><button class="vp-mini-pill" id="dmSaveBtn">💾</button><button class="close-modal" id="closeVpetBtn">✕</button></div></div>
    <div class="dm-cage">
      <div class="dm-icons" id="dmTopIcons"><div class="dm-ico" data-i="0">📊</div><div class="dm-ico" data-i="1">🍖</div><div class="dm-ico" data-i="2">🏋️</div><div class="dm-ico" data-i="3">🗺️</div></div>
      <div class="dm-lcd"><canvas id="vpetCanvas" width="160" height="96"></canvas></div>
      <div class="dm-icons" id="dmBotIcons"><div class="dm-ico" data-i="4">🚽</div><div class="dm-ico" data-i="5">💡</div><div class="dm-ico" data-i="6">💉</div><div class="dm-ico" data-i="7">📣</div></div>
    </div>
    <div class="dm-hw-btns"><button class="dm-hw-btn" id="dmBtnA">A</button><button class="dm-hw-btn" id="dmBtnB">B</button><button class="dm-hw-btn" id="dmBtnC">C</button></div>`;
  document.body.appendChild(modal);

  const vpBackdrop = document.createElement('div');
  vpBackdrop.style.cssText = 'position:fixed;inset:0;z-index:998;background:rgba(0,0,0,0.45);display:none;';
  vpBackdrop.onclick = (e) => e.stopPropagation(); vpBackdrop.ondblclick = (e) => e.stopPropagation(); modal.ondblclick = (e) => e.stopPropagation();
  document.body.appendChild(vpBackdrop);
  new MutationObserver(() => { vpBackdrop.style.display = modal.classList.contains('open') ? 'block' : 'none'; }).observe(modal, { attributes: true, attributeFilter: ['class'] });
  const canvas = document.getElementById('vpetCanvas'), ctx = canvas.getContext('2d');
  let selIcon = -1, mode = 'walk', subIdx = 0, statPage = 0, frame = 0, petX = 64, petDir = 1, anim = null, trainBar = 0, trainDir = 1, battleInfo = null, dialogBox = null, xaiRoll = 4, xaiNext = null;
  function openDialog(title, l1, l2, l3) { dialogBox = { title, l1, l2, l3 }; mode = 'dialog'; }
  function gainExp(amt) {
    st.exp += amt;
    while (st.lv < 10 && st.exp >= st.lv * 30) { st.exp -= st.lv * 30; st.lv++; st.hp += 6; st.atk += 4; st.spd += 3; }
  }
  function drawPx(grid, x, y, sc, flip) {
    ctx.fillStyle = '#1a2e05';
    for (let r = 0; r < grid.length; r++) {
      const row = grid.at(r);
      for (let c = 0; c < row.length; c++) if (row.charAt(flip ? row.length - 1 - c : c) === 'X') ctx.fillRect(Math.round(x + c * sc), Math.round(y + r * sc), sc, sc);
    }
  }
  function evolveCheck() {
    if (st.sp === 'egg' && st.ageSec >= 20) {
      st.sp = Math.random() < 0.5 ? 'dodomon' : 'gigimon'; unlock(st.sp);
      document.body.classList.remove('idle-hide'); modal.classList.add('open');
      anim = { t: 'evo', f: 240, nextDialog: ['DIGITAMA X CHOCOU!', `NASCEU: ${st.sp.toUpperCase()}`, 'ESTAGIO: BEBE I', 'CUIDE BEM DELE!'] };
      beep('523,659,784,1046'); save(); return;
    }
    const info = ROSTER.find(r => r.id === st.sp);
    if (!info || st.ageSec < info.minAge) return;
    let next = null;
    if (st.sp === 'dodomon') next = 'dorimon';
    else if (st.sp === 'gigimon') next = 'koromon';
    else if (st.sp === 'dorimon') next = 'dorumon';
    else if (st.sp === 'koromon') next = st.careMistakes <= 2 ? 'agumonx' : 'guilmonx';
    else if (st.sp === 'dorumon') next = st.careMistakes <= 3 ? 'dorugamon' : 'numemonx';
    else if (st.sp === 'agumonx') next = st.careMistakes <= 3 ? 'greymonx' : 'numemonx';
    else if (st.sp === 'guilmonx') next = st.careMistakes <= 3 ? 'growlmonx' : 'numemonx';
    else if (st.sp === 'dorugamon' && st.lv >= 4) next = 'dorugreymon';
    else if (st.sp === 'greymonx' && st.lv >= 4) next = 'metalgreymonx';
    else if (st.sp === 'growlmonx' && st.lv >= 4) next = 'wargrowlmonx';
    else if (st.sp === 'numemonx' && st.lv >= 4) next = 'monzaemonx';
    else if (st.sp === 'dorugreymon' && st.lv >= 7) next = 'alphamon';
    else if (st.sp === 'metalgreymonx' && st.lv >= 7) next = st.questArea >= 6 ? 'omegamonx' : 'wargreymonx';
    else if (st.sp === 'wargrowlmonx' && st.lv >= 7) next = 'dukemonx';
    else if (st.sp === 'monzaemonx' && st.lv >= 7) next = 'beelzemonx';
    if (next) {
      st.sp = next; unlock(next); const ni = ROSTER.find(r => r.id === next) || { n: next, st: '' };
      document.body.classList.remove('idle-hide'); modal.classList.add('open'); mode = 'walk';
      anim = { t: 'evo', f: 260, nextDialog: ['X-EVOLUCAO!', `FORMA: ${ni.n.toUpperCase()}`, `NIVEL: ${ni.st.toUpperCase()}`, 'PODER X ATIVADO!'] };
      beep('523,659,784,659,784,1046'); save();
    }
  }
  setInterval(() => {
    if (document.hidden || st.frozen) return;
    st.ageSec += 2;
    if (st.sp !== 'egg') {
      if (!st.lightsOn) { st.dp = Math.min(20, st.dp + 1); if (st.dp >= 20) st.sleepy = false; }
      else {
        if (Math.random() < 0.03) st.hunger = Math.max(0, st.hunger - 1);
        if (Math.random() < 0.03) st.strength = Math.max(0, st.strength - 1);
        if (Math.random() < 0.02 && st.poops < 4) st.poops++;
        if (st.dp <= 4) st.sleepy = true;
        if ((st.hunger === 0 || st.strength === 0 || st.poops >= 3 || st.sick || st.sleepy) && Math.random() < 0.02) st.careMistakes++;
        if (st.careMistakes >= 10 || st.ageSec >= 6000) { const u = st.unlocked, qa = st.questArea; st = defSt(); st.unlocked = u; st.questArea = qa; beep('440,392,349,330'); }
      }
    }
    evolveCheck(); syncIcons(); save();
  }, 2000);
  function syncIcons() {
    document.getElementById('dmAlbumBtn').textContent = `📜 ${st.unlocked.length}/20`;
    const needCall = !st.frozen && st.sp !== 'egg' && (st.hunger === 0 || st.strength === 0 || st.poops > 0 || st.sick || (st.sleepy && st.lightsOn));
    btn.innerHTML = st.frozen ? '❄️ DMX' : (needCall ? '❌ DMX 📣' : '❌ DMX');
    document.querySelectorAll('.dm-ico').forEach(el => { const idx = Number(el.dataset.i); el.classList.toggle('sel', idx === selIcon); el.classList.toggle('alert', idx === 7 && needCall); });
  }
  function openAlbumChart() {
    let box = document.getElementById('dmChartOverlay');
    if (!box) { box = document.createElement('div'); box.id = 'dmChartOverlay'; box.style.cssText = 'position:absolute;inset:10px;background:#a3e635;border:3px solid #1a2e05;border-radius:12px;padding:8px;z-index:20;display:flex;flex-direction:column;gap:6px;color:#1a2e05;font-family:monospace;'; modal.appendChild(box); }
    box.style.display = 'flex';
    box.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #1a2e05;padding-bottom:4px;font-weight:900;font-size:11px;"><span>CHART DMX (${st.unlocked.length}/20)</span><button id="dmCloseChart" style="background:#1a2e05;color:#a3e635;border:none;border-radius:4px;padding:2px 7px;font-weight:900;cursor:pointer;">✕</button></div><div id="dmChartBody" style="overflow-y:auto;display:flex;flex-direction:column;gap:6px;padding-right:2px;"></div>`;
    const body = box.querySelector('#dmChartBody');
    ['Bebê I', 'Bebê II', 'Novato', 'Campeão', 'Perfeito', 'Mega'].forEach(stage => {
      const row = document.createElement('div');
      row.innerHTML = `<div style="font-size:9.5px;font-weight:900;margin-bottom:3px;">${stage.toUpperCase()}</div><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:4px;"></div>`;
      const grid = row.querySelector('div:last-child');
      ROSTER.filter(r => r.st === stage).forEach(r => {
        const has = st.unlocked.includes(r.id);
        const cell = document.createElement('div');
        cell.style.cssText = `border:2px solid #1a2e05;border-radius:5px;padding:3px 2px;display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:42px;background:${has ? 'rgba(26,46,5,0.14)' : 'rgba(26,46,5,0.04)'};`;
        if (has && window.BANDAI_DM && window.BANDAI_DM[r.id]) {
          const cv = document.createElement('canvas'); cv.width = 32; cv.height = 24; cv.style.imageRendering = 'pixelated';
          const cx = cv.getContext('2d'); cx.fillStyle = '#1a2e05';
          const g = window.BANDAI_DM[r.id].at(0);
          for (let y = 0; y < g.length; y++) for (let x = 0; x < g.at(y).length; x++) if (g.at(y).charAt(x) === 'X') cx.fillRect(x * 2, y * 2, 2, 2);
          const nm = document.createElement('span'); nm.style.cssText = 'font-size:7.5px;font-weight:900;margin-top:2px;'; nm.textContent = r.n.slice(0, 9).toUpperCase();
          cell.append(cv, nm);
        }
        grid.appendChild(cell);
      });
      body.appendChild(row);
    });
    box.querySelector('#dmCloseChart').onclick = () => { box.style.display = 'none'; beep('520'); };
  }
  function renderLcd() {
    if (!modal.classList.contains('open')) return;
    frame++;
    const dark = !st.lightsOn || st.frozen;
    ctx.fillStyle = dark ? '#365314' : '#a3e635'; ctx.fillRect(0, 0, 160, 96);
    ctx.fillStyle = dark ? '#1a2e05' : '#84cc16';
    for (let x = 0; x < 160; x += 4) ctx.fillRect(x, 0, 1, 96);
    for (let y = 0; y < 96; y += 4) ctx.fillRect(0, y, 160, 1);
    ctx.fillStyle = dark ? '#a3e635' : '#1a2e05'; ctx.font = 'bold 10px monospace';

    if (mode === 'dialog' && dialogBox) {
      ctx.fillStyle = '#a3e635'; ctx.fillRect(6, 6, 148, 84); ctx.strokeStyle = '#1a2e05'; ctx.lineWidth = 2; ctx.strokeRect(8, 8, 144, 80);
      ctx.fillStyle = '#1a2e05'; ctx.fillRect(8, 8, 144, 15); ctx.fillStyle = '#a3e635'; ctx.fillText(dialogBox.title, 12, 19);
      ctx.fillStyle = '#1a2e05'; ctx.fillText(dialogBox.l1, 12, 36); ctx.fillText(dialogBox.l2, 12, 50); ctx.fillText(dialogBox.l3, 12, 64); ctx.fillText('[A] CONFIRMAR', 38, 82);
    } else if (mode === 'xai' && battleInfo) {
      battleInfo.t++; ctx.fillText('ROLANDO DADO XAI!', 22, 22); ctx.strokeStyle = '#1a2e05'; ctx.strokeRect(62, 34, 36, 36);
      const val = battleInfo.t < 45 ? ((Math.floor(frame / 4) % 7) + 1) : xaiRoll;
      ctx.font = 'bold 20px monospace'; ctx.fillText(String(val), 74, 59); ctx.font = 'bold 10px monospace';
      if (battleInfo.t >= 75) { const fn = xaiNext; battleInfo = null; xaiNext = null; if (fn) fn(); }
    } else if (mode === 'status') {
      const info = ROSTER.find(r => r.id === st.sp) || { n: 'Digitama X', st: 'Ovo' };
      if (statPage === 0) { ctx.fillText(`${info.n.toUpperCase()} LV${st.lv}`, 10, 18); ctx.fillText(`EXP: ${st.exp}/${st.lv * 30}`, 10, 36); ctx.fillText(`HP:${st.hp} ATK:${st.atk}`, 10, 54); ctx.fillText(`SPD:${st.spd} DP:${st.dp}/20`, 10, 72); }
      else { ctx.fillText('FOME:', 10, 22); ctx.fillText('♥'.repeat(st.hunger) + '♡'.repeat(4 - st.hunger), 64, 22); ctx.fillText('FORCA:', 10, 44); ctx.fillText('♥'.repeat(st.strength) + '♡'.repeat(4 - st.strength), 64, 44); ctx.fillText(`PESO: ${st.weight}G`, 10, 66); ctx.fillText(`QUEST AREA: ${st.questArea}/6`, 10, 84); }
    } else if (mode === 'feed') { ctx.fillText('ALIMENTAR:', 14, 22); ctx.fillText((subIdx === 0 ? '> ' : '  ') + 'CARNE (+FOME)', 14, 48); ctx.fillText((subIdx === 1 ? '> ' : '  ') + 'VITAMINA (+DP)', 14, 70); }
    else if (mode === 'lights') { ctx.fillText('LUZ / FREEZE:', 14, 20); ctx.fillText((subIdx === 0 ? '> ' : '  ') + 'LUZ ACESA', 14, 42); ctx.fillText((subIdx === 1 ? '> ' : '  ') + 'LUZ APAGADA', 14, 60); ctx.fillText((subIdx === 2 ? '> ' : '  ') + (st.frozen ? 'DESCONGELAR' : 'FREEZE (PAUSA)'), 14, 78); }
    else if (mode === 'quest_sel') {
      const q = QUESTS.at(subIdx); ctx.fillText('SELECIONE QUEST [C]:', 12, 20); ctx.fillText(`> ${q.name}`, 12, 46); ctx.fillText(`CHEFE: ${q.boss.toUpperCase()}`, 12, 66); ctx.fillText('[A] LUTAR (-3 DP)', 12, 84);
    } else if (mode === 'train') {
      trainBar += trainDir * 0.83; if (trainBar >= 100) { trainBar = 100; trainDir = -1; } if (trainBar <= 0) { trainBar = 0; trainDir = 1; }
      const w = 22 + xaiRoll * 3; ctx.fillText(`XAI:${xaiRoll} APERTE [A]!`, 14, 22); ctx.strokeStyle = '#1a2e05'; ctx.strokeRect(20, 42, 120, 16); ctx.fillRect(104 - w, 42, w, 16); ctx.fillRect(20, 46, Math.round(trainBar * 1.2), 8);
    } else if (mode === 'train_anim' && battleInfo) {
      battleInfo.t++; ctx.fillText('ATAQUE X!', 46, 18); drawPx((window.BANDAI_DM[st.sp] || window.BANDAI_DM.agumonx).at(Math.floor(frame / 10) % 2), 16, 36, 3, false);
      ctx.fillRect(Math.round(64 + Math.min(1, battleInfo.t / 60) * 64), 48, 10, 8); if (!battleInfo.won || battleInfo.t < 55) ctx.fillRect(130, 34, 14, 38);
      if (battleInfo.t >= 68) { const d = battleInfo.dlg; battleInfo = null; openDialog(d.at(0), d.at(1), d.at(2), d.at(3)); }
    } else if (mode === 'battle' && battleInfo) {
      battleInfo.t++; ctx.fillText(`XAI:${xaiRoll} VS ${battleInfo.foe}`, 10, 18);
      drawPx((window.BANDAI_DM[st.sp] || window.BANDAI_DM.agumonx).at(Math.floor(frame / 14) % 2), 16, 34, 3, false);
      drawPx((window.BANDAI_DM[battleInfo.foeId] || window.BANDAI_DM.greymonx).at(Math.floor(frame / 14) % 2), 96, 34, 3, true);
      const dir = Math.floor(battleInfo.t / 40) % 2 === 0, p = (battleInfo.t % 40) / 40; ctx.fillRect(dir ? (62 + p * 34) : (92 - p * 34), 50, 8, 6);
      if (battleInfo.t >= 210) { const d = battleInfo.dlg; battleInfo = null; openDialog(d.at(0), d.at(1), d.at(2), d.at(3)); }
    } else {
      if (st.lightsOn && !st.frozen && !anim && st.sp !== 'egg' && frame % 5 === 0) { petX += petDir * 1.3; if (petX > 96) petDir = -1; if (petX < 16) petDir = 1; }
      const bank = window.BANDAI_DM[st.sp] || window.BANDAI_DM.egg, pose = bank.at(Math.floor(frame / 16) % bank.length);
      if (anim) {
        anim.f--; if (anim.t === 'evo' && anim.f % 10 < 5) { ctx.fillStyle = '#1a2e05'; ctx.fillRect(0, 0, 160, 96); }
        drawPx(pose, 56, 32, 3, false);
        if (anim.t === 'eat') ctx.fillRect(108, 48, Math.max(2, Math.floor(anim.f / 8)), 10);
        if (anim.t === 'clean') ctx.fillRect(Math.round((anim.f / 65) * 160), 12, 8, 76);
        if (anim.f <= 0) { const nd = anim.nextDialog; anim = null; if (nd) { cry(st.sp); openDialog(nd.at(0), nd.at(1), nd.at(2), nd.at(3)); } }
      } else {
        drawPx(pose, petX, 36, 3, petDir < 0);
        for (let i = 0; i < st.poops; i++) { const px = 142 - i * 14; ctx.fillRect(px, 74, 10, 5); ctx.fillRect(px + 2, 70, 6, 4); }
        if (st.sick) ctx.fillText('💀', 132, 22);
        if (st.frozen) ctx.fillText('❄️ FREEZE', 16, 22); else if (!st.lightsOn) ctx.fillText('Zzz...', 20, 26);
      }
    }
    requestAnimationFrame(renderLcd);
  }
  function rollXai(cb) { xaiRoll = Math.floor(Math.random() * 7) + 1; xaiNext = cb; battleInfo = { t: 0 }; mode = 'xai'; beep('660,880'); }
  function execIcon(idx) {
    if (mode === 'dialog' || mode === 'train_anim' || mode === 'battle' || mode === 'xai') return;
    beep('880');
    if (idx === 0) { mode = 'status'; statPage = 0; }
    else if (idx === 1 && st.sp !== 'egg' && st.lightsOn && !st.frozen) { mode = 'feed'; subIdx = 0; }
    else if (idx === 2 && st.sp !== 'egg' && st.lightsOn && !st.frozen && st.dp >= 2) { rollXai(() => { mode = 'train'; trainBar = 0; }); }
    else if (idx === 3 && st.sp !== 'egg' && st.lightsOn && !st.frozen && st.dp >= 3) { mode = 'quest_sel'; subIdx = Math.min(st.questArea - 1, 5); }
    else if (idx === 4 && !st.frozen) { st.poops = 0; anim = { t: 'clean', f: 65 }; beep('440,660,880'); save(); }
    else if (idx === 5) { mode = 'lights'; subIdx = st.frozen ? 2 : (st.lightsOn ? 0 : 1); }
    else if (idx === 6 && st.sick && !st.frozen) { st.sick = false; beep('660,880,1046'); save(); }
    else if (idx === 7) {
      const m1 = st.frozen ? 'CONGELADO (FREEZE)' : (st.sick ? 'DOENTE! USE [💉]' : (st.poops > 0 ? 'SUJO! USE [🚽]' : (st.hunger === 0 ? 'FOME! USE [🍖]' : (st.strength === 0 ? 'FRACO! VITAMINA' : ((st.sleepy && st.lightsOn) ? 'SONO! APAGUE [💡]' : 'NENHUM CHAMADO')))));
      openDialog('STATUS DMX', m1, `LV ${st.lv} | ERROS: ${st.careMistakes}`, `QUEST: AREA ${st.questArea}/6`);
    }
    syncIcons();
  }
  document.querySelectorAll('.dm-ico').forEach(el => { el.onclick = () => { selIcon = Number(el.dataset.i); execIcon(selIcon); }; });
  canvas.onclick = () => { if (mode === 'dialog' || mode === 'train' || mode === 'quest_sel') document.getElementById('dmBtnA').click(); };
  document.getElementById('dmBtnA').onclick = () => {
    if (mode === 'dialog') { dialogBox = null; mode = 'walk'; beep('780'); return; }
    if (mode === 'train_anim' || mode === 'battle' || mode === 'xai') return;
    if (mode === 'status') { beep('780'); statPage = (statPage + 1) % 2; }
    else if (mode === 'feed') {
      if (subIdx === 0) { if (st.hunger >= 4) { openDialog('SEM FOME!', 'BARRIGA CHEIA (4/4)', 'NAO ACEITA MAIS', 'PESO INALTERADO'); return; } st.hunger++; st.weight = Math.min(99, st.weight + 1); }
      else { if (st.strength >= 4 && st.dp >= 20) { openDialog('NO LIMITE!', 'FORCA E DP CHEIOS', 'USE TREINO ANTES', 'PESO INALTERADO'); return; } st.strength = Math.min(4, st.strength + 1); st.dp = Math.min(20, st.dp + 2); if (Math.random() < 0.18) st.sick = true; }
      anim = { t: 'eat', f: 65 }; mode = 'walk'; cry(st.sp); save();
    } else if (mode === 'lights') {
      if (subIdx === 2) st.frozen = !st.frozen; else { st.frozen = false; st.lightsOn = (subIdx === 0); }
      mode = 'walk'; beep('660'); save();
    } else if (mode === 'quest_sel') {
      const q = QUESTS.at(subIdx);
      rollXai(() => {
        st.dp -= 3; st.battles++;
        const myPwr = st.hp + st.atk * 2 + st.spd + xaiRoll * 8;
        const won = myPwr >= q.pwr * (0.85 + Math.random() * 0.3);
        const oldLv = st.lv;
        if (won) { st.wins++; st.effort++; gainExp(18 + q.area * 8); if (q.area === st.questArea && st.questArea < 6) st.questArea++; }
        else gainExp(5);
        battleInfo = { foe: q.boss.toUpperCase(), foeId: q.boss, won, t: 0, dlg: [won ? `AREA ${q.area} CONCLUIDA!` : 'DERROTADO PELO CHEFE', `CHEFE: ${q.boss.toUpperCase()}`, `LV: ${oldLv} -> ${st.lv} (EXP ${st.exp})`, won ? `PROX: AREA ${st.questArea}/6` : 'TREINE E SUBA O LV!'] };
        mode = 'battle'; cry(st.sp); evolveCheck(); save();
      });
    } else if (mode === 'train') {
      const oldLv = st.lv, oldW = st.weight;
      st.dp = Math.max(0, st.dp - 2); st.weight = Math.max(1, st.weight - 1);
      const hit = trainBar >= (84 - (22 + xaiRoll * 3)) && trainBar <= 84;
      if (hit) { st.effort++; gainExp(10 + xaiRoll * 2); beep('659,880,1046'); } else beep('330,260');
      battleInfo = { won: hit, t: 0, dlg: [hit ? 'ATAQUE X PERFEITO!' : 'TREINO FALHOU!', `LV: ${oldLv} -> ${st.lv} (EXP ${st.exp})`, `PESO: ${oldW}G -> ${st.weight}G`, `ATK:${st.atk} SPD:${st.spd}`] };
      mode = 'train_anim'; evolveCheck(); save();
    } else if (selIcon >= 0) execIcon(selIcon);
    syncIcons();
  };
  document.getElementById('dmBtnB').onclick = () => {
    if (mode === 'dialog') { dialogBox = null; mode = 'walk'; beep('520'); return; }
    if (mode === 'train_anim' || mode === 'battle' || mode === 'xai') return;
    if (mode !== 'walk') { mode = 'walk'; beep('520'); }
    else if (selIcon >= 0) { selIcon = -1; beep('520'); }
    else { st.sound = !st.sound; if (st.sound) cry(st.sp); save(); }
    syncIcons();
  };
  document.getElementById('dmBtnC').onclick = () => {
    if (mode === 'dialog' || mode === 'train_anim' || mode === 'battle' || mode === 'xai') return;
    beep('780');
    if (mode === 'status') statPage = (statPage + 1) % 2;
    else if (mode === 'feed') subIdx = (subIdx + 1) % 2;
    else if (mode === 'lights') subIdx = (subIdx + 1) % 3;
    else if (mode === 'quest_sel') subIdx = (subIdx + 1) % st.questArea;
    else { selIcon = (selIcon + 1) % 8; syncIcons(); }
  };
  btn.onclick = () => { modal.classList.add('open'); cry(st.sp); syncIcons(); requestAnimationFrame(renderLcd); };
  document.getElementById('closeVpetBtn').onclick = () => modal.classList.remove('open');
  document.getElementById('dmAlbumBtn').onclick = () => { openAlbumChart(); beep('880'); };
  document.getElementById('dmSaveBtn').onclick = () => { const code = btoa(JSON.stringify(st)), inp = prompt('Copie seu Save ou cole outro código:', code); if (inp && inp !== code) { try { st = { ...defSt(), ...JSON.parse(atob(inp.trim())) }; save(); syncIcons(); } catch (e) { alert('Código inválido.'); } } };
  syncIcons();
})();
