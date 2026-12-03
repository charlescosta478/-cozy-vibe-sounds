(() => {
  const SAVE_KEY = 'cozy_digivibe_dw1_v2';
  const RIVALS = {
    Novato: [
      { id:'agumon', n:'Agumon', pwr: 220 }, { id:'gabumon', n:'Gabumon', pwr: 230 },
      { id:'patamon', n:'Patamon', pwr: 210 }, { id:'biyomon', n:'Biyomon', pwr: 205 },
      { id:'palmon', n:'Palmon', pwr: 215 }, { id:'elecmon', n:'Elecmon', pwr: 240 },
      { id:'betamon', n:'Betamon', pwr: 225 }, { id:'penguinmon', n:'Penguinmon', pwr: 220 }
    ],
    Campeão: [
      { id:'greymon', n:'Greymon', pwr: 680 }, { id:'garurumon', n:'Garurumon', pwr: 660 },
      { id:'angemon', n:'Angemon', pwr: 700 }, { id:'devimon', n:'Devimon', pwr: 720 },
      { id:'tyrannomon', n:'Tyrannomon', pwr: 640 }, { id:'kabuterimon', n:'Kabuterimon', pwr: 650 },
      { id:'birdramon', n:'Birdramon', pwr: 645 }, { id:'leomon', n:'Leomon', pwr: 690 }
    ],
    Perfeito: [
      { id:'metalgreymon', n:'MetalGreymon', pwr: 1750 }, { id:'phoenixmon', n:'Phoenixmon', pwr: 1720 },
      { id:'andromon', n:'Andromon', pwr: 1650 }, { id:'megadramon', n:'Megadramon', pwr: 1800 },
      { id:'herculeskabuterimon', n:'H-Kabuterimon', pwr: 1740 }, { id:'megaseadramon', n:'MegaSeadramon', pwr: 1690 },
      { id:'skullgreymon', n:'SkullGreymon', pwr: 1850 }, { id:'monzaemon', n:'Monzaemon', pwr: 1620 }
    ]
  };

  const topActs = document.querySelector('#vpetModal .vp-top-actions');
  const modal = document.getElementById('vpetModal');
  if (!topActs || !modal) return;

  const tBtn = document.createElement('button');
  tBtn.className = 'vp-mini-pill'; tBtn.id = 'vpTourneyBtn'; tBtn.textContent = '🏆 Torneio';
  topActs.insertBefore(tBtn, document.getElementById('vpSaveCodeBtn'));

  const tView = document.createElement('div');
  tView.id = 'vpTourneyView';
  tView.style.cssText = 'display:none;flex-direction:column;gap:8px;';
  tView.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;"><b id="vpCupTitle">🏆 Torneio DW1</b><div style="display:flex;gap:6px;align-items:center;"><span id="vpTrophyCount" style="color:#facc15;font-weight:700;">🏆 0</span><button class="vp-mini-pill" id="vpTourneyBackBtn">← Voltar</button></div></div><div id="vpBracketHost"></div><div style="display:flex;justify-content:space-between;align-items:center;gap:8px;"><span id="vpTourneyMsg" style="font-size:11px;color:#cbd5e1;">Pronto para iniciar!</span><button class="vp-mini-pill" id="vpStartCupBtn" style="background:#0284c7;font-weight:700;">▶ Inscrever</button></div>`;
  modal.appendChild(tView);

  const chartBtn = document.getElementById('vpChartBtn');
  if (chartBtn) chartBtn.addEventListener('click', () => { tView.style.display = 'none'; });
  const loadSt = () => { try { return JSON.parse(localStorage.getItem(SAVE_KEY) || '{}'); } catch (e) { return {}; } };
  const saveSt = (s) => { try { localStorage.setItem(SAVE_KEY, JSON.stringify(s)); } catch (e) {} };

  function tourneyBeep(freq) {
    try {
      const ac = new (window.AudioContext || window.webkitAudioContext)();
      const o = ac.createOscillator(), g = ac.createGain();
      o.type = 'square'; o.frequency.value = freq;
      g.gain.setValueAtTime(0.035, ac.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + 0.09);
      o.connect(g); g.connect(ac.destination); o.start(); o.stop(ac.currentTime + 0.095);
    } catch (e) {}
  }

  let busy = false, curBr = null, stepIdx = -1;

  function getTier(sp) {
    if (RIVALS.Perfeito.some(r => r.id === sp)) return 'Perfeito';
    if (RIVALS.Campeão.some(r => r.id === sp)) return 'Campeão';
    return 'Novato';
  }

  function calcMyPower(st) {
    return Math.round((st.hp || 100) * 0.4 + (st.mp || 100) * 0.3 + ((st.atk || 10) + (st.def || 10) + (st.spd || 10) + (st.int || 10)) * 3.2 + (st.happy || 50) * 0.5);
  }

  function buildBracket(st) {
    const tier = getTier(st.species);
    const pool = RIVALS[tier].filter(r => r.id !== st.species).sort(() => Math.random() - 0.5).slice(0, 7);
    const meName = (st.species || 'digimon').replace(/^./, c => c.toUpperCase());
    const f = [{ id: st.species, n: meName, pwr: calcMyPower(st), isMe: true }, ...pool];
    return {
      tier,
      matches: [
        { label: 'Quartas 1', a: f.at(0), b: f.at(1), w: null },
        { label: 'Quartas 2', a: f.at(2), b: f.at(3), w: null },
        { label: 'Quartas 3', a: f.at(4), b: f.at(5), w: null },
        { label: 'Quartas 4', a: f.at(6), b: f.at(7), w: null },
        { label: 'Semifinal 1', a: null, b: null, w: null },
        { label: 'Semifinal 2', a: null, b: null, w: null },
        { label: 'Grande Final', a: null, b: null, w: null }
      ]
    };
  }

  function slotHtml(f, winner) {
    if (!f) return `<div class="vp-slot"><span>---</span></div>`;
    const cls = winner ? (winner === f ? 'win' : 'lose') : (f.isMe ? 'me' : '');
    return `<div class="vp-slot ${cls}"><span>${f.isMe ? '★ ' : ''}${f.n}</span><span>${f.pwr}</span></div>`;
  }

  function matchBox(idx) {
    const m = curBr.matches.at(idx);
    const act = stepIdx === idx ? ' active-match' : '';
    return `<div class="vp-match${act}">${slotHtml(m.a, m.w)}${slotHtml(m.b, m.w)}</div>`;
  }

  function renderBracket() {
    document.getElementById('vpCupTitle').textContent = `🏆 Copa ${curBr.tier}`;
    const fin = curBr.matches.at(6);
    const finAct = stepIdx === 6 ? ' active-match' : '';
    document.getElementById('vpBracketHost').innerHTML = `
      <div class="vp-bracket">
        <div class="vp-col">${matchBox(0)}${matchBox(1)}</div>
        <div class="vp-col">
          ${matchBox(4)}
          <div class="vp-final-box${finAct}">
            <div>👑 FINAL</div>
            ${slotHtml(fin.a, fin.w)}
            ${slotHtml(fin.b, fin.w)}
            ${fin.w ? `<div style="margin-top:4px;font-weight:700;">🏆 ${fin.w.n}</div>` : ''}
          </div>
          ${matchBox(5)}
        </div>
        <div class="vp-col">${matchBox(2)}${matchBox(3)}</div>
      </div>`;
  }

  function advanceBrackets() {
    const m = curBr.matches;
    m.at(4).a = m.at(0).w; m.at(4).b = m.at(1).w;
    m.at(5).a = m.at(2).w; m.at(5).b = m.at(3).w;
    m.at(6).a = m.at(4).w; m.at(6).b = m.at(5).w;
  }

  tBtn.onclick = () => {
    if (busy) return;
    const st = loadSt();
    document.getElementById('vpTrophyCount').textContent = `🏆 ${st.trophies || 0}`;
    curBr = buildBracket(st); stepIdx = -1; renderBracket();
    document.getElementById('vpMainView').style.display = 'none';
    document.getElementById('vpChartView').style.display = 'none';
    tView.style.display = 'flex';
    document.getElementById('vpStartCupBtn').textContent = '▶ Inscrever (-15⚡)';
    document.getElementById('vpTourneyMsg').textContent = 'Confirme para entrar na chave.';
    tourneyBeep(880);
  };

  document.getElementById('vpTourneyBackBtn').onclick = () => {
    if (busy) return;
    tView.style.display = 'none';
    document.getElementById('vpMainView').style.display = 'flex';
  };

  document.getElementById('vpStartCupBtn').onclick = () => {
    if (busy) return;
    const msg = document.getElementById('vpTourneyMsg');
    const actBtn = document.getElementById('vpStartCupBtn');

    if (stepIdx < 0 || stepIdx >= 7) {
      const st = loadSt();
      if (!st.species || st.species.startsWith('egg') || st.species === 'choose_egg') { msg.textContent = 'Choque a Digitama antes!'; return; }
      if ((st.energy || 0) < 15 || st.sleeping) { msg.textContent = 'Digimon cansado ou dormindo!'; return; }
      st.energy = Math.max(0, st.energy - 15); saveSt(st);
      curBr = buildBracket(st); stepIdx = 0; renderBracket();
      const m0 = curBr.matches.at(0);
      msg.textContent = `Próxima: ${m0.a.n} vs ${m0.b.n}`;
      actBtn.textContent = '⚔️ Lutar (1/7)';
      tourneyBeep(660);
      return;
    }

    busy = true;
    const m = curBr.matches.at(stepIdx);
    msg.textContent = `⚔️ ${m.a.n} vs ${m.b.n}...`;
    actBtn.textContent = '⏳ Lutando...';
    tourneyBeep(520);

    setTimeout(() => {
      const rA = m.a.pwr * (0.88 + Math.random() * 0.24);
      const rB = m.b.pwr * (0.88 + Math.random() * 0.24);
      m.w = rA >= rB ? m.a : m.b;
      advanceBrackets();
      stepIdx++;
      renderBracket();
      busy = false;

      if (stepIdx < 7) {
        const nxt = curBr.matches.at(stepIdx);
        msg.textContent = `Venceu: ${m.w.n}! Próx: ${nxt.a.n} vs ${nxt.b.n}`;
        actBtn.textContent = `⚔️ Lutar (${stepIdx + 1}/7)`;
        tourneyBeep(784);
      } else {
        const latest = loadSt();
        if (m.w.isMe) {
          latest.trophies = (latest.trophies || 0) + 1;
          latest.happy = Math.min(100, (latest.happy || 50) + 20);
          latest.atk = (latest.atk || 10) + 3; latest.def = (latest.def || 10) + 3;
          latest.spd = (latest.spd || 10) + 3; latest.int = (latest.int || 10) + 3;
          saveSt(latest);
          document.getElementById('vpTrophyCount').textContent = `🏆 ${latest.trophies}`;
          msg.textContent = '🎉 Campeão! +20 Felicidade e +3 stats!';
          tourneyBeep(1046);
        } else {
          latest.happy = Math.min(100, (latest.happy || 50) + 5); saveSt(latest);
          msg.textContent = `Fim! Campeão: ${m.w.n}. Treine mais!`;
          tourneyBeep(440);
        }
        actBtn.textContent = '▶ Novo Torneio';
      }
    }, 900);
  };
})();
