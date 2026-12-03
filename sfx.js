(() => {
  const files = [];
  window.playDigiBeep = (seqStr, vol = 0.14) => {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      window._dmAc = window._dmAc || new AC();
      if (window._dmAc.state === 'suspended') window._dmAc.resume();
      const ac = window._dmAc;
      seqStr.split(',').map(Number).forEach((f, i) => {
        const o = ac.createOscillator(), g = ac.createGain();
        o.type = 'square'; o.frequency.value = f;
        g.gain.setValueAtTime(vol, ac.currentTime + i * 0.085);
        g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + i * 0.085 + 0.075);
        o.connect(g); g.connect(ac.destination);
        o.start(ac.currentTime + i * 0.085); o.stop(ac.currentTime + i * 0.085 + 0.08);
      });
    } catch (e) {}
  };
  window.playDigiCry = (sp) => {
    const pitches = { botamon:'660,880', koromon:'580,780,660', agumon:'330,440,290', betamon:'390,520,350', greymon:'190,240,165,140', tyranomon:'210,260,180', devimon:'170,150,220,130', meramon:'280,360,240', airdramon:'310,420,270', seadramon:'250,320,210', numemon:'420,310,450', metalgreymon:'160,220,145,120', mamemon:'520,680,540', monzaemon:'440,550,480' };
    window.playDigiBeep(pitches[sp] || '440,580,490', 0.16);
  };
})();
