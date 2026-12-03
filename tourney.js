(() => {
  const SAVE_KEY = 'cozy_digivibe_dw1_v2';
  const RIVALS = {
    Novato: [
      { id:'agumon', n:'Agumon', pwr: 145 }, { id:'gabumon', n:'Gabumon', pwr: 150 },
      { id:'patamon', n:'Patamon', pwr: 140 }, { id:'biyomon', n:'Biyomon', pwr: 138 },
      { id:'palmon', n:'Palmon', pwr: 142 }, { id:'elecmon', n:'Elecmon', pwr: 155 },
      { id:'betamon', n:'Betamon', pwr: 148 }, { id:'penguinmon', n:'Penguinmon', pwr: 146 }
    ],
    Campeão: [
      { id:'greymon', n:'Greymon', pwr: 260 }, { id:'garurumon', n:'Garurumon', pwr: 255 },
      { id:'angemon', n:'Angemon', pwr: 265 }, { id:'devimon', n:'Devimon', pwr: 270 },
      { id:'tyrannomon', n:'Tyrannomon', pwr: 245 }, { id:'kabuterimon', n:'Kabuterimon', pwr: 250 },
      { id:'birdramon', n:'Birdramon', pwr: 248 }, { id:'leomon', n:'Leomon', pwr: 262 }
    ],
    Perfeito: [
      { id:'metalgreymon', n:'MetalGreymon', pwr: 410 }, { id:'phoenixmon', n:'Phoenixmon', pwr: 405 },
      { id:'andromon', n:'Andromon', pwr: 395 }, { id:'megadramon', n:'Megadramon', pwr: 415 },
      { id:'herculeskabuterimon', n:'H-Kabuterimon', pwr: 408 }, { id:'megaseadramon', n:'MegaSeadramon', pwr: 400 },
      { id:'skullgreymon', n:'SkullGreymon', pwr: 420 }, { id:'monzaemon', n:'Monzaemon', pwr: 390 }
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
  tView.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;">
      <b id="vpCupTitle">🏆 Torneio DW1</b>
      <div style="display:flex;gap:6px;align-items:center;">
        <span id="vpTrophyCount" style="color:#facc15;font-weight:700;">🏆 0</span>
        <button class="vp-mini-pill" id="vpTourneyBackBtn">← Voltar</button>
      </div>
    </div>
    <div id="vpBracketHost"></div>
    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
      <span id="vpTourneyMsg" style="font-size:11px;color:#cbd5e1;">Batalha em modo Chart (NPC vs NPC)</span>
      <button class="vp-mini-pill" id="vpStartCupBtn" style="background:#0284c7;font-weight:700;">▶ Iniciar Torneio</button>
    </div>`;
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

  let running = false;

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
    const fighters = [{ id: st.species, n: meName, pwr: calcMyPower(st), isMe: true }, ...pool];
    return {
      tier,
      qf: [
        { a: fighters.at(0), b: fighters.at(1), w: null },
        { a: fighters.at(2), b: fighters.at(3), w: null },
        { a: fighters.at(4), b: fighters.at(5), w: null },
        { a: fighters.at(6), b: fighters.at(7), w: null }
      ],
      sf: [{ a: null, b: null, w: null }, { a: null, b: null, w: null }],
      fin: { a: null, b: null, w: null }
    };
  }
  function slotHtml(f, winner) {
    if (!f) return `<div class="vp-slot"><span>---</span></div>`;
    const cls = winner ? (winner === f ? 'win' : 'lose') : (f.isMe ? 'me' : '');
    return `<div class="vp-slot ${cls}"><span>${f.isMe ? '★ ' : ''}${f.n}</span><span>${f.pwr}</span></div>`;
  }

  function renderBracket(br) {
    document.getElementById('vpCupTitle').textContent = `🏆 Copa ${br.tier}`;
    const host = document.getElementById('vpBracketHost');
    host.innerHTML = `
      <div class="vp-bracket">
        <div class="vp-col">
          <div class="vp-match">${slotHtml(br.qf.at(0).a, br.qf.at(0).w)}${slotHtml(br.qf.at(0).b, br.qf.at(0).w)}</div>
          <div class="vp-match">${slotHtml(br.qf.at(1).a, br.qf.at(1).w)}${slotHtml(br.qf.at(1).b, br.qf.at(1).w)}</div>
        </div>
        <div class="vp-col">
          <div class="vp-match">${slotHtml(br.sf.at(0).a, br.sf.at(0).w)}${slotHtml(br.sf.at(0).b, br.sf.at(0).w)}</div>
          <div class="vp-final-box">
            <div>👑 FINAL</div>
            ${slotHtml(br.fin.a, br.fin.w)}
            ${slotHtml(br.fin.b, br.fin.w)}
            ${br.fin.w ? `<div style="margin-top:4px;font-weight:700;">🏆 ${br.fin.w.n}</div>` : ''}
          </div>
          <div class="vp-match">${slotHtml(br.sf.at(1).a, br.sf.at(1).w)}${slotHtml(br.sf.at(1).b, br.sf.at(1).w)}</div>
        </div>
        <div class="vp-col">
          <div class="vp-match">${slotHtml(br.qf.at(2).a, br.qf.at(2).w)}${slotHtml(br.qf.at(2).b, br.qf.at(2).w)}</div>
          <div class="vp-match">${slotHtml(br.qf.at(3).a, br.qf.at(3).w)}${slotHtml(br.qf.at(3).b, br.qf.at(3).w)}</div>
        </div>
      </div>`;
  }

  function fight(m) {
    const rollA = m.a.pwr * (0.88 + Math.random() * 0.24);
    const rollB = m.b.pwr * (0.88 + Math.random() * 0.24);
    m.w = rollA >= rollB ? m.a : m.b;
    return m.w;
  }

  let curBr = null;

  tBtn.onclick = () => {
    if (running) return;
    const st = loadSt();
    document.getElementById('vpTrophyCount').textContent = `🏆 ${st.trophies || 0}`;
    curBr = buildBracket(st);
    renderBracket(curBr);
    document.getElementById('vpMainView').style.display = 'none';
    document.getElementById('vpChartView').style.display = 'none';
    tView.style.display = 'flex';
    tourneyBeep(880);
  };

  document.getElementById('vpTourneyBackBtn').onclick = () => {
    if (running) return;
    tView.style.display = 'none';
    document.getElementById('vpMainView').style.display = 'flex';
  };

  document.getElementById('vpStartCupBtn').onclick = () => {
    if (running) return;
    const st = loadSt();
    if (!st.species || st.species.startsWith('egg') || st.species === 'choose_egg') {
      document.getElementById('vpTourneyMsg').textContent = 'Choque a Digitama antes de competir!';
      return;
    }
    if ((st.energy || 0) < 15 || st.sleeping) {
      document.getElementById('vpTourneyMsg').textContent = 'Digimon cansado ou dormindo!';
      return;
    }
    running = true;
    st.energy = Math.max(0, st.energy - 15);
    saveSt(st);
    curBr = buildBracket(st);
    renderBracket(curBr);
    const msg = document.getElementById('vpTourneyMsg');
    msg.textContent = 'Quartas de final em andamento...';

    setTimeout(() => {
      curBr.sf.at(0).a = fight(curBr.qf.at(0));
      curBr.sf.at(0).b = fight(curBr.qf.at(1));
      curBr.sf.at(1).a = fight(curBr.qf.at(2));
      curBr.sf.at(1).b = fight(curBr.qf.at(3));
      renderBracket(curBr); tourneyBeep(660);
      msg.textContent = 'Semifinais em andamento...';
    }, 1000);

    setTimeout(() => {
      curBr.fin.a = fight(curBr.sf.at(0));
      curBr.fin.b = fight(curBr.sf.at(1));
      renderBracket(curBr); tourneyBeep(784);
      msg.textContent = 'Disputando a Grande Final...';
    }, 2000);

    setTimeout(() => {
      const champ = fight(curBr.fin);
      renderBracket(curBr);
      const latest = loadSt();
      if (champ.isMe) {
        latest.trophies = (latest.trophies || 0) + 1;
        latest.happy = Math.min(100, (latest.happy || 50) + 20);
        latest.atk = (latest.atk || 10) + 3; latest.def = (latest.def || 10) + 3;
        latest.spd = (latest.spd || 10) + 3; latest.int = (latest.int || 10) + 3;
        saveSt(latest);
        document.getElementById('vpTrophyCount').textContent = `🏆 ${latest.trophies}`;
        msg.textContent = '🎉 Campeão! +20 Felicidade e +3 em todos os stats!';
        tourneyBeep(1046);
      } else {
        latest.happy = Math.min(100, (latest.happy || 50) + 5);
        saveSt(latest);
        msg.textContent = `Fim do torneio! Campeão: ${champ.n}. Treine mais!`;
        tourneyBeep(440);
      }
      running = false;
    }, 3000);
  };
})();
