/* Load this on the Compás page, from the browser console, before pressing Start.
   await renderSong(0) renders a whole starter song faster than real time and reports levels per scene.  */
const RealAC = window.AudioContext; startTimer = () => {};
window.renderSong = async (idx, solo) => {
  await openSong(LIB.order[idx]);
  const comps = S.scenes.reduce((a, s) => a + s.len, 0), sr = 44100, off = new OfflineAudioContext(2, sr*Math.ceil((comps + 2)*compSteps()*30/S.bpm + 3), sr); off.resume = async () => {};
  window.AudioContext = function () { return off; }; A.ctx = null; ksCache.clear(); await initAudio(); window.AudioContext = RealAC;
  if (solo != null) S.tracks.forEach((t, i) => { const g = A.tracks[i].bus.gain; g.cancelScheduledValues(0); g.setValueAtTime(i === solo ? t.vol*t.vol*1.2 : 0, 0); });
  const log = []; Object.assign(T, {running:true, abs:0, next:.1, anchorT:.1, anchorS:0, bpm:S.bpm}); Object.assign(R, {sceneStart:0, remate:null, scene:-1, queuedScene:null});
  launchScene(0, true); let last = -1, n = 0;
  const feed = to => { while (T.running && T.next < to) { scheduleStep(T.abs, T.next); if (R.scene !== last) { last = R.scene; if (last >= 0) log.push([S.scenes[last].name, T.next]); } T.abs++; T.next += stepDur(); n++; } };
  feed(1.3); for (let k = 1; k < off.length/sr; k++) off.suspend(k).then(() => { feed(k + 1.3); OfflineAudioContext.prototype.resume.call(off); });
  const buf = await off.startRendering(), end = T.next, d = buf.getChannelData(0), e2 = buf.getChannelData(1); ui.length = 0;
  let pk = 0, clip = 0; for (let i = 0; i < d.length; i++) { const v = Math.max(Math.abs(d[i]), Math.abs(e2[i])); if (!(v <= 1)) clip++; if (v > pk) pk = v; }
  const db = (a, b) => { let e = 0, k = 0; for (let i = a*sr | 0; i < b*sr && i < d.length; i++) { e += d[i]*d[i]; k++; } return +(10*Math.log10(e/k + 1e-12)).toFixed(1); };
  A.ctx = null; stopAll(); window.lastBuf = buf;
  return {name:S.name, seconds:+end.toFixed(1), steps:n, peak:+pk.toFixed(2), clipped:clip, scenes:log.map((x, i) => [x[0], +x[1].toFixed(1), db(x[1], log[i + 1]?.[1] ?? end)])};
};
