/* Nikka 日課 - app engine. No build step, no dependencies. */
(() => {
'use strict';
const LS = window.LESSONS || [], QOTD = window.QOTD || [];
const $ = (s, r = document) => r.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const today = () => new Date().toLocaleDateString('en-CA');
const addDays = (d, n) => { const x = new Date(d + 'T12:00:00'); x.setDate(x.getDate() + n); return x.toLocaleDateString('en-CA'); };
const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const norm = (s) => String(s).toLowerCase().replace(/[\s'’\-・。、.,!?　]/g, '');
const css = (v) => getComputedStyle(document.documentElement).getPropertyValue(v).trim();
const fmt = (t) => Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0');
const KIND = { vocab: 'Vocabulary', grammar: 'Grammar', reading: 'Reading', listening: 'Listening', kanji: 'Kanji', kana: 'Katakana', boss: 'Boss level' };
const ICON = { vocab: '📖', grammar: '🧩', reading: '📰', listening: '🎧', kanji: '✏️', kana: 'ア', boss: '💀' };

/* ---------- state ---------- */
const KEY = 'nikka.v1';
const def = () => ({ streak: 0, best: 0, last: null, days: {}, prog: {}, acc: { c: 0, t: 0 }, accL: {}, weak: {}, srs: {}, xp: 0, qotd: {},
  set: { exam: '', rem: true, t1: '09:00', t2: '20:00', tts: true } });
let S = load();
function load() { try { const j = JSON.parse(localStorage.getItem(KEY)) || {}; const d = def(); return Object.assign(d, j, { set: Object.assign(d.set, j.set || {}) }); } catch (e) { return def(); } }
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* storage blocked */ } }
let ui = { tab: 'home', lesson: null };

/* ---------- progress helpers ---------- */
const partsOf = (l) => l.parts || [];
const lp = (id) => S.prog[id] || (S.prog[id] = { parts: {} });
const partDone = (id, i) => !!(S.prog[id] && S.prog[id].parts[i]);
const lessonComplete = (l) => partsOf(l).length > 0 && partsOf(l).every((_, i) => partDone(l.id, i));
const lessonUnlocked = (l) => l.id === 1 || lessonComplete(LS[l.id - 2]);
const currentLesson = () => LS.find((l) => !lessonComplete(l)) || LS[LS.length - 1];
const currentPart = (l) => partsOf(l).findIndex((_, i) => !partDone(l.id, i));
const doneParts = (l) => partsOf(l).filter((_, i) => partDone(l.id, i)).length;
const studiedToday = () => S.last === today();
const streakNow = () => (S.last && (S.last === today() || S.last === addDays(today(), -1))) ? S.streak : 0;
function bump() { const t = today(); S.days[t] = (S.days[t] || 0) + 1; if (S.last === t) return; S.streak = (S.last === addDays(t, -1)) ? S.streak + 1 : 1; S.best = Math.max(S.best, S.streak); S.last = t; }
const daysLeft = () => S.set.exam ? Math.round((new Date(S.set.exam + 'T00:00:00') - new Date(today() + 'T00:00:00')) / 864e5) : null;
const qsOf = (p) => typeof p.qs === 'function' ? p.qs() : (p.qs || []).slice();

function allWords() {
  const out = [];
  LS.forEach((l) => partsOf(l).forEach((p) => { const L = p.learn || {};
    (L.words || []).forEach((w) => { if (w.rd !== undefined && p.kind !== 'listening') out.push({ jp: w.jp, rd: w.rd, en: w.en }); });
    (L.kanji || []).forEach((k) => out.push({ jp: k.k, rd: k.rd, en: k.en })); }));
  return out;
}
function addSrs(p) { const L = p.learn || {}; const items = (L.words || []).concat((L.kanji || []).map((k) => ({ jp: k.k, rd: k.rd, en: k.en })));
  if (p.kind === 'listening') return;
  items.forEach((w) => { if (!S.srs[w.jp]) S.srs[w.jp] = { jp: w.jp, rd: w.rd || '', en: w.en, box: 0, due: addDays(today(), 1) }; }); }
const dueItems = () => Object.values(S.srs).filter((x) => x.due <= today());

/* ---------- UI helpers ---------- */
let toastT;
function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2200); }
function speak(text) {
  if (!S.set.tts) return;
  if (!('speechSynthesis' in window)) { toast('Audio is not available on this device'); return; }
  try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = 'ja-JP'; u.rate = 0.85;
    const v = speechSynthesis.getVoices().find((x) => /^ja/i.test(x.lang)); if (v) u.voice = v;
    else if (speechSynthesis.getVoices().length) toast('No Japanese voice installed. Add one in your phone\'s text-to-speech settings.');
    speechSynthesis.speak(u); } catch (e) { toast('Audio failed'); }
}
const tok = (s) => esc(s).replace(/\[([^|\]]+)\|([^\]]+)\]/g, '<span class="tok" data-g="$2">$1</span>');
function ring(cx, cy, r, pct, cls) { const C = 2 * Math.PI * r; return `<circle cx="${cx}" cy="${cy}" r="${r}" class="rg0"/><circle cx="${cx}" cy="${cy}" r="${r}" class="rg1" stroke-dasharray="${(pct * C).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 ${cx} ${cy})"/>`; }
function trail(pts) { let d = 'M' + pts[0].join(' '); for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i], m = (a[1] + b[1]) / 2; d += ` C${a[0]} ${m},${b[0]} ${m},${b[0]} ${b[1]}`; } return `<path class="trail" d="${d}"/>`; }

/* ---------- learn content renderer ---------- */
function learnHTML(p) {
  const L = p.learn || {}; let h = `<div class="kind">${KIND[p.kind] || ''}</div><h2>${esc(p.title)}</h2>`;
  if (L.intro) h += `<p class="mut">${esc(L.intro)}</p>`;
  if (L.kana) h += `<div class="kg">${L.kana.map((k) => `<button class="k" data-say="${esc(k.c)}"><b>${k.c}</b><small>${k.r}</small></button>`).join('')}</div>`;
  if (L.words) h += `<div class="wl">${L.words.map((w) => `<div class="w"><div><b class="jp">${esc(w.jp)}</b>${w.rd ? `<small>${esc(w.rd)}</small>` : ''}</div><div>${esc(w.en)}</div><button class="spk" data-say="${esc(w.jp)}" aria-label="Play audio">🔊</button></div>`).join('')}</div>`;
  if (L.notes) h += `<ul class="notes">${L.notes.map((n) => `<li>${n}</li>`).join('')}</ul>`;
  if (L.examples) h += `<div class="ex">${L.examples.map((e) => `<div class="e"><div class="jp">${esc(e.jp)} <button class="spk" data-say="${esc(e.jp)}" aria-label="Play audio">🔊</button></div><small>${esc(e.rd || '')}</small><div>${esc(e.en)}</div></div>`).join('')}</div>`;
  if (L.read) { h += `<div class="rd">${L.read.map((s) => `<p class="jp">${tok(s)}</p>`).join('')}</div><div class="gloss" data-gloss>Tap any underlined word for its meaning.</div>`;
    if (L.en) h += `<details><summary>English</summary>${L.en.map((x) => `<p>${esc(x)}</p>`).join('')}</details>`; }
  if (L.kanji) h += L.kanji.map((k) => `<div class="kj"><b class="big jp">${k.k}</b><div><div><b>${esc(k.en)}</b></div><small>${esc(k.rd)} · ${k.strokes} strokes</small><p style="margin:4px 0 0">${esc(k.tip)}</p></div></div>`).join('');
  if (L.tip) h += `<div class="tip">${esc(L.tip)}</div>`;
  return h;
}

/* ---------- views ---------- */
function render() {
  const v = $('#view');
  v.innerHTML = ui.lesson ? lessonView() : ui.tab === 'home' ? home() : ui.tab === 'path' ? pathView() : profile();
  document.querySelectorAll('#nav button').forEach((b) => b.classList.toggle('on', b.dataset.tab === ui.tab && !ui.lesson ? true : (ui.lesson && b.dataset.tab === 'home' ? true : false)));
  window.scrollTo(0, 0);
}
function remBanner() {
  if (studiedToday() || !S.set.rem) return '';
  const h = new Date().getHours(), t2 = parseInt(S.set.t2, 10), t1 = parseInt(S.set.t1, 10);
  if (h >= t2 && streakNow() > 0) return `<div class="banner warn">🔥 Your ${streakNow()}-day streak ends tonight. One part saves it.</div>`;
  if (h >= t1) return `<div class="banner">📌 Today's lesson is waiting. You haven't practised yet.</div>`;
  return '';
}
function home() {
  const done = LS.filter(lessonComplete).length, tot = LS.length, pct = done / tot, dl = daysLeft(), due = dueItems().length;
  const pts = [[90, 70], [255, 180], [100, 290], [255, 400], [150, 510]];
  const names = [['N5', 'Beginner'], ['N4', 'Elementary'], ['N3', 'Intermediate'], ['N2', 'Upper-intermediate'], ['N1', 'Advanced']];
  const nodes = pts.map(([x, y], i) => { const [n, l] = names[i];
    if (i === 0) return `<g class="node" data-act="n5">${ring(x, y, 46, pct)}<circle cx="${x}" cy="${y}" r="36" class="nA"/><text x="${x}" y="${y + 7}" class="nT" text-anchor="middle">${n}</text><text x="${x}" y="${y + 68}" class="nL" text-anchor="middle">${n} · ${l}</text><text x="${x}" y="${y + 83}" class="nS" text-anchor="middle">${done}/${tot} lessons · ${Math.round(pct * 100)}%</text></g>`;
    return `<g class="node lockd" data-act="locked" data-n="${n}"><circle cx="${x}" cy="${y}" r="30" class="nK"/><text x="${x}" y="${y + 6}" class="nL" text-anchor="middle" style="font-size:17px">${n}</text><text x="${x}" y="${y + 52}" class="nL" text-anchor="middle">${n} · ${l}</text><text x="${x}" y="${y + 67}" class="nS" text-anchor="middle">🔒 locked</text></g>`; }).join('');
  const daily = S.qotd[today()];
  const cram = dl !== null && dl >= 0 && dl <= 14;
  return `<div class="top"><h1>日課 <small style="font-weight:400;font-size:.8rem">Daily Practice</small></h1><div class="row">${dl !== null && dl >= 0 ? `<span class="chip warn">JLPT in ${dl}d</span>` : ''}<span class="chip fire">🔥 ${streakNow()}</span></div></div>
  ${remBanner()}
  ${cram ? `<div class="banner warn" data-act="cram" style="cursor:pointer">⚡ Cram mode: ${dl} days left. Tap for a weak-points session.</div>` : ''}
  <div class="tiles">
    <button class="tile" data-act="review"><b>🔁</b>Review${due ? `<span class="dot">${due}</span>` : ''}</button>
    <button class="tile" data-act="book"><b>📚</b>Textbook</button>
    <button class="tile" data-act="mock"><b>📝</b>Mock test</button>
    <button class="tile" data-act="daily"><b>💡</b>Challenge${daily ? '<span class="tick">✓</span>' : ''}</button>
  </div>
  <svg class="map" viewBox="0 0 360 600" role="img" aria-label="Journey map from N5 to N1">${trail(pts)}${nodes}</svg>`;
}
function lessonHead(l) {
  const prev = LS[l.id - 2], next = LS[l.id];
  return `<div class="top"><div class="row"><button class="back" data-act="back" aria-label="Back">←</button><div><h1 style="font-size:1.1rem">Lesson ${l.id}</h1><small>${esc(l.title)}</small></div></div>
  <div class="row"><button class="chip" data-act="lesson" data-id="${prev ? prev.id : ''}" ${prev ? '' : 'disabled'}>‹</button><span class="chip">${doneParts(l)}/${partsOf(l).length || '–'}</span><button class="chip" data-act="lesson" data-id="${next ? next.id : ''}" ${next ? '' : 'disabled'}>›</button></div></div>`;
}
function lessonView() {
  const l = LS.find((x) => x.id === ui.lesson), ps = partsOf(l), unl = lessonUnlocked(l);
  if (!ps.length) return lessonHead(l) + `<div class="card"><h3>🚧 Lesson ${l.id} is being written</h3><p class="mut">Topics: ${esc(l.topics)}</p><p class="mut">Content for this lesson isn't in the app yet. See docs/AUTHORING.md to add it, or ask for the next batch.</p></div>`;
  const cur = currentPart(l), xs = [90, 180, 270, 180];
  const pts = ps.map((_, i) => [xs[i % 4], 70 + i * 95]);
  const nodes = ps.map((p, i) => { const [x, y] = pts[i], boss = p.kind === 'boss', r = boss ? 32 : 26;
    const state = partDone(l.id, i) ? 'done' : (i === cur && unl) ? 'cur' : 'lock';
    let g = '';
    if (state === 'done') g = `<circle cx="${x}" cy="${y}" r="${r}" class="nD"/><text x="${x}" y="${y + 6}" class="nI" text-anchor="middle">✓</text>`;
    else if (state === 'cur') g = `<circle cx="${x}" cy="${y}" r="${r + 6}" class="pulse"/><circle cx="${x}" cy="${y}" r="${r}" class="nA"/><text x="${x}" y="${y + 6}" class="nIc" text-anchor="middle">${ICON[p.kind]}</text><rect x="${x + r + 8}" y="${y - 11}" width="46" height="22" rx="11" class="bubble"/><text x="${x + r + 31}" y="${y + 4}" class="bubT" text-anchor="middle">START</text>`;
    else g = `<g class="lockd"><circle cx="${x}" cy="${y}" r="${r}" class="${boss ? 'nB' : 'nK'}"/><text x="${x}" y="${y + 6}" class="nIc" text-anchor="middle">${state === 'lock' && !boss ? ICON[p.kind] : '💀'}</text></g>`;
    return `<g class="node" data-act="part" data-i="${i}">${g}<text x="${x}" y="${y + r + 15}" class="nS" text-anchor="middle">${i + 1} ${boss ? 'boss' : p.kind}</text></g>`; }).join('');
  const h = 70 + (ps.length - 1) * 95 + 70;
  return lessonHead(l) + (!unl ? `<div class="banner warn">🔒 Finish Lesson ${l.id - 1} to unlock this one.</div>` : '') +
    `<svg class="map" viewBox="0 0 360 ${h}" role="img" aria-label="Lesson parts">${trail(pts)}${nodes}</svg>`;
}
function pathView() {
  const pts = LS.map((_, i) => [[90, 180, 270, 180][i % 4], 50 + i * 88]);
  const cur = currentLesson().id;
  const nodes = LS.map((l, i) => { const [x, y] = pts[i], n = partsOf(l).length, p = n ? doneParts(l) / n : 0, unl = lessonUnlocked(l);
    return `<g class="node ${unl ? '' : 'lockd'}" data-act="lesson" data-id="${l.id}">${ring(x, y, 26, p)}<circle cx="${x}" cy="${y}" r="19" class="${l.id === cur ? 'nA' : unl ? 'nD' : 'nK'}"/><text x="${x}" y="${y + 5}" class="${unl ? 'nT' : 'nL'}" style="font-size:14px" text-anchor="middle">${unl ? l.id : '🔒'}</text><text x="${x}" y="${y + 42}" class="nS" text-anchor="middle">${esc(l.title.length > 28 ? l.title.slice(0, 27) + '…' : l.title)}</text></g>`; }).join('');
  return `<div class="top"><h1>N5 · 23 lessons</h1></div><svg class="map" viewBox="0 0 360 ${50 + LS.length * 88}" role="img" aria-label="All N5 lessons">${trail(pts)}${nodes}</svg>`;
}
function profile() {
  const accP = S.acc.t ? Math.round(S.acc.c / S.acc.t * 100) : null;
  const cells = []; for (let i = 34; i >= 0; i--) { const d = addDays(today(), -i), n = S.days[d] || 0; cells.push(`<i class="${n >= 3 ? 'l2' : n ? 'l1' : ''} ${i === 0 ? 'today' : ''}" title="${d}"></i>`); }
  const accRows = LS.filter((l) => S.accL[l.id]).map((l) => { const a = S.accL[l.id], p = Math.round(a.c / a.t * 100); return `<div class="accrow"><span>Lesson ${l.id}</span><div class="mini"><i style="width:${p}%"></i></div><b>${p}%</b></div>`; }).join('');
  const weak = Object.entries(S.weak).filter(([, n]) => n > 0).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([t, n]) => { n = Math.ceil(n); return `<div class="weak"><span>${esc(t)}</span><b>${n} miss${n > 1 ? 'es' : ''}</b></div>`; }).join('');
  const native = !!(window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.LocalNotifications);
  const vocab = Object.keys(S.srs).length;
  return `<div class="top"><h1>Profile</h1></div>
  <div class="stats"><div class="stat"><b>🔥 ${streakNow()}</b><small>day streak</small></div><div class="stat"><b>${S.best}</b><small>best streak</small></div><div class="stat"><b>${accP === null ? '–' : accP + '%'}</b><small>accuracy</small></div></div>
  <div class="stats"><div class="stat"><b>${LS.filter(lessonComplete).length}/${LS.length}</b><small>lessons</small></div><div class="stat"><b>${vocab}</b><small>words learned</small></div><div class="stat"><b>${S.xp}</b><small>XP</small></div></div>
  <div class="card"><h3>Last 5 weeks</h3><div class="hm">${cells.join('')}</div></div>
  <div class="card"><h3>Accuracy by lesson</h3>${accRows || '<p class="mut">Finish a part to see your accuracy.</p>'}</div>
  <div class="card"><h3>Weak points</h3>${weak || '<p class="mut">Nothing yet. Mistakes you make will show up here.</p>'}</div>
  <div class="card"><h3>Settings</h3>
    <label class="set"><span>JLPT exam date</span><input type="date" data-set="exam" value="${esc(S.set.exam)}"></label>
    <label class="set"><span>Daily reminders</span><input type="checkbox" data-set="rem" ${S.set.rem ? 'checked' : ''}></label>
    <label class="set"><span>Morning reminder</span><input type="time" data-set="t1" value="${S.set.t1}"></label>
    <label class="set"><span>Evening reminder</span><input type="time" data-set="t2" value="${S.set.t2}"></label>
    <label class="set"><span>Spoken audio</span><input type="checkbox" data-set="tts" ${S.set.tts ? 'checked' : ''}></label>
    ${native ? '' : '<p class="mut" style="font-size:.82rem">Scheduled reminders work in the Android app. In the browser you will see a reminder banner on Home when you open the app.</p>'}
    <div id="inst"></div>
    <button class="btn danger" data-act="reset" style="margin-top:10px">Reset all progress</button></div>
  <p class="mut" style="text-align:center;font-size:.78rem">Nikka 日課 v1.0 · data stays on this device</p>`;
}

/* ---------- quiz session ---------- */
function session(o) {
  const ov = $('#run'); ov.hidden = false; document.body.classList.add('lock');
  let queue = o.qs.map((q) => ({ q, tries: 0 })), total = o.qs.length, doneN = 0, first = 0, firstT = 0, cur = null, left = o.limit || 0, timer = null;
  const close = () => { clearInterval(timer); try { speechSynthesis.cancel(); } catch (e) { /* none */ } ov.hidden = true; ov.innerHTML = ''; document.body.classList.remove('lock'); render(); };
  const top = () => `<div class="rtop"><button class="x" data-r="close" aria-label="Close">✕</button><div class="bar"><i id="pb" style="width:${total ? Math.round(doneN / total * 100) : 0}%"></i></div>${o.limit ? `<span class="timer" id="tm">${fmt(left)}</span>` : ''}</div>`;
  const setBar = () => { const b = $('#pb', ov); if (b) b.style.width = Math.round(doneN / total * 100) + '%'; };
  if (o.limit) timer = setInterval(() => { left--; const t = $('#tm', ov); if (t) t.textContent = fmt(Math.max(left, 0)); if (left <= 0) finish(true); }, 1000);

  function showLearn() { ov.innerHTML = top() + `<div class="rbody">${learnHTML(o.learn)}</div><div class="rfoot"><button class="btn" data-r="go">Start questions</button></div>`; }
  function next() { if (!queue.length) return finish(false); cur = queue.shift(); draw(); }

  function draw() {
    const q = cur.q; cur.sel = -1; cur.ans = []; cur.mist = 0; cur.checked = false;
    let body = '', foot = '<button class="btn" data-r="check" disabled>Check</button>';
    if (q.t === 'mc') {
      cur.opts = shuffle(q.c.map((t, i) => ({ t, ok: i === q.a })));
      body = (q.speak ? `<div class="listen"><button class="big" data-say="${esc(q.speak)}" aria-label="Play audio">🔊</button><details><summary>Can't hear? Show text</summary><p class="jp">${esc(q.speak)}</p></details></div>` : '') +
        `<div class="prompt">${esc(q.q)}</div>` + cur.opts.map((o2, i) => `<button class="ch" data-r="pick" data-i="${i}">${esc(o2.t)}</button>`).join('');
    } else if (q.t === 'type') {
      body = `<div class="prompt">${esc(q.q)}</div><input class="in" id="inp" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Type your answer">`;
    } else if (q.t === 'order') {
      let bank = shuffle(q.tokens.map((t, i) => ({ t, i }))); if (q.tokens.length > 1) for (let k = 0; k < 5 && bank.map((b) => b.t).join('') === q.ans.join(''); k++) bank = shuffle(bank);
      cur.bank = bank; body = `<div class="prompt">${esc(q.q)}</div><div class="slot" id="slot"></div><div class="bank" id="bank"></div>`;
    } else if (q.t === 'match') {
      cur.L = shuffle(q.pairs.map((p) => p[0])); cur.R = shuffle(q.pairs.map((p) => p[1])); cur.pickL = null; cur.matched = 0;
      body = `<div class="prompt">${esc(q.q)}</div><div class="mgrid" id="mg">${cur.L.map((t) => `<button class="ch" data-r="ml" data-v="${esc(t)}">${esc(t)}</button>`).join('')}${cur.R.map((t) => `<button class="ch" data-r="mr" data-v="${esc(t)}">${esc(t)}</button>`).join('')}</div>`;
      foot = '';
    } else if (q.t === 'write') {
      body = `<div class="kind">Write it</div><div class="prompt">Trace ${esc(q.k)} with your finger</div><canvas class="pad" id="pad"></canvas><small>${esc(q.hint || '')}</small><div class="row2" style="margin-top:10px"><button class="btn sec" data-r="clear">Clear</button></div>`;
      foot = '<button class="btn" data-r="wdone">Done</button>';
    }
    ov.innerHTML = top() + `<div class="rbody">${body}</div><div class="rfoot" id="foot">${foot}</div>`;
    if (q.t === 'order') drawOrder();
    if (q.t === 'write') initPad($('#pad', ov), q.k);
    if (q.t === 'type') { const i = $('#inp', ov); i.focus(); i.addEventListener('input', () => { $('[data-r=check]', ov).disabled = !i.value.trim(); }); }
    if (q.speak && o.autoplay !== false) setTimeout(() => speak(q.speak), 250);
  }
  function drawOrder() {
    const used = new Set(cur.ans);
    $('#slot', ov).innerHTML = cur.ans.map((id) => { const b = cur.bank.find((x) => x.i === id); return `<button class="tkn" data-r="un" data-id="${id}">${esc(b.t)}</button>`; }).join('');
    $('#bank', ov).innerHTML = cur.bank.map((b) => used.has(b.i) ? '' : `<button class="tkn" data-r="tk" data-id="${b.i}">${esc(b.t)}</button>`).join('');
    const c = $('[data-r=check]', ov); if (c) c.disabled = cur.ans.length === 0;
  }
  function check() {
    const q = cur.q; let ok = false, ans = '';
    if (q.t === 'mc') { ok = cur.opts[cur.sel].ok; ans = cur.opts.find((x) => x.ok).t;
      ov.querySelectorAll('.ch').forEach((b, i) => { b.disabled = true; if (cur.opts[i].ok) b.classList.add('ok'); else if (i === cur.sel) b.classList.add('no'); }); }
    else if (q.t === 'type') { const v = norm($('#inp', ov).value); ok = q.ans.some((a) => norm(a) === v); ans = q.ans[0]; $('#inp', ov).disabled = true; }
    else if (q.t === 'order') { ok = cur.ans.map((id) => cur.bank.find((x) => x.i === id).t).join('') === q.ans.join(''); ans = q.ans.join(' '); }
    cur.checked = true; record(q, ok, cur.tries === 0);
    const fb = `<div class="fb ${ok ? 'ok' : 'bad'}"><b>${ok ? 'Correct!' : 'Not quite'}</b>${ok ? '' : `<p>Answer: <b>${esc(ans)}</b></p>`}${q.why ? `<p>${esc(q.why)}</p>` : ''}</div><button class="btn" data-r="cont" data-ok="${ok ? 1 : 0}">Continue</button>`;
    $('#foot', ov).innerHTML = fb;
  }
  function record(q, ok, firstTry) {
    if (firstTry) { firstT++; if (ok) first++; recordAcc(q, ok, o.lessonId); }
    if (o.onAnswer) o.onAnswer(q, ok, firstTry ? 0 : 1);
  }
  function advance(ok) {
    if (ok || o.noRetry) { doneN++; setBar(); } else queue.push({ q: cur.q, tries: cur.tries + 1 });
    next();
  }
  function finish(timeUp) {
    clearInterval(timer);
    const pct = firstT ? first / firstT : 1, passed = !o.pass || pct >= o.pass;
    const xp = passed ? Math.round((o.xp || 10) + first * 2 * (o.pass ? 2 : 1)) : 0;
    let extra = '';
    if (passed && o.onDone) extra = o.onDone({ pct, first, firstT, xp, timeUp }) || '';
    ov.innerHTML = top().replace(/<div class="bar">.*?<\/div>/, '<div class="bar"><i style="width:100%"></i></div>') + `<div class="rbody"><div class="res"><div class="em">${passed ? (o.pass ? '🏆' : pct >= .8 ? '🎉' : '👍') : '💪'}</div>
      <h2>${timeUp ? 'Time is up' : passed ? (o.pass ? 'Boss defeated!' : 'Nicely done') : 'Not yet. Try again'}</h2><div class="big">${Math.round(pct * 100)}%</div>
      <p class="mut">${first}/${firstT} right on the first try${passed ? ` · +${xp} XP` : ` · you need ${Math.round((o.pass || 0) * 100)}% to pass`}</p>${extra ? `<p><b>${esc(extra)}</b></p>` : ''}</div></div>
      <div class="rfoot">${passed ? '' : '<button class="btn" data-r="retry" style="margin-bottom:8px">Try again</button>'}<button class="btn ${passed ? '' : 'sec'}" data-r="done">${passed ? 'Continue' : 'Back'}</button></div>`;
    if (passed && xp) { S.xp += xp; save(); }
  }

  ov.onclick = (e) => {
    const b = e.target.closest('[data-r]'); if (!b) return; const r = b.dataset.r;
    if (r === 'close') { if (confirm('Leave this session? Progress in it will be lost.')) close(); }
    else if (r === 'go') next();
    else if (r === 'pick') { cur.sel = +b.dataset.i; ov.querySelectorAll('.ch').forEach((x) => x.classList.remove('sel')); b.classList.add('sel'); $('[data-r=check]', ov).disabled = false; }
    else if (r === 'check') check();
    else if (r === 'cont') advance(b.dataset.ok === '1');
    else if (r === 'tk') { cur.ans.push(+b.dataset.id); drawOrder(); }
    else if (r === 'un') { cur.ans = cur.ans.filter((x) => x !== +b.dataset.id); drawOrder(); }
    else if (r === 'clear') { const c = $('#pad', ov); c.clear && c.clear(); }
    else if (r === 'wdone') { doneN++; setBar(); next(); }
    else if (r === 'ml') { ov.querySelectorAll('[data-r=ml]').forEach((x) => x.classList.remove('sel')); b.classList.add('sel'); cur.pickL = b.dataset.v; }
    else if (r === 'mr') {
      if (cur.pickL === null) { toast('Pick a word on the left half first'); return; }
      const good = cur.q.pairs.find((p) => p[0] === cur.pickL)[1] === b.dataset.v;
      if (good) { ov.querySelectorAll('.ch').forEach((x) => { if (x.dataset.v === cur.pickL && x.dataset.r === 'ml' || x === b) x.classList.add('ok', 'gone'); }); cur.pickL = null; cur.matched++;
        if (cur.matched === cur.q.pairs.length) { record(cur.q, cur.mist === 0, cur.tries === 0); setTimeout(() => { doneN++; setBar(); next(); }, 450); } }
      else { cur.mist++; b.classList.add('no'); setTimeout(() => b.classList.remove('no'), 400); }
    }
    else if (r === 'retry') { close(); setTimeout(() => session(o), 0); }
    else if (r === 'done') close();
  };
  ov.onkeydown = (e) => { if (e.key === 'Enter') { const c = $('[data-r=check]', ov), n = $('[data-r=cont]', ov); if (n) n.click(); else if (c && !c.disabled) c.click(); } };
  if (o.learn) showLearn(); else next();
}
function recordAcc(q, ok, lid) {
  S.acc.t++; if (ok) S.acc.c++;
  const id = q.lid || lid; if (id) { const a = S.accL[id] || (S.accL[id] = { c: 0, t: 0 }); a.t++; if (ok) a.c++; }
  if (q.tag) { if (!ok) S.weak[q.tag] = (S.weak[q.tag] || 0) + 1; else if (S.weak[q.tag] > 0) S.weak[q.tag] = Math.max(0, S.weak[q.tag] - 0.5); }
  save();
}
function initPad(c, ch) {
  const x = c.getContext('2d'), dpr = window.devicePixelRatio || 1, w = c.clientWidth, h = c.clientHeight;
  c.width = w * dpr; c.height = h * dpr; x.scale(dpr, dpr);
  const ghost = () => { x.clearRect(0, 0, w, h); x.strokeStyle = css('--line'); x.lineWidth = 1; x.setLineDash([4, 4]); x.beginPath(); x.moveTo(w / 2, 0); x.lineTo(w / 2, h); x.moveTo(0, h / 2); x.lineTo(w, h / 2); x.stroke(); x.setLineDash([]); x.fillStyle = css('--line'); x.font = `${h * 0.75}px sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(ch, w / 2, h / 2 + h * 0.04); };
  ghost(); let d = false; const pos = (e) => { const r = c.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  c.onpointerdown = (e) => { d = true; c.setPointerCapture(e.pointerId); const [a, b] = pos(e); x.beginPath(); x.moveTo(a, b); };
  c.onpointermove = (e) => { if (!d) return; const [a, b] = pos(e); x.strokeStyle = css('--ink'); x.lineWidth = 6; x.lineCap = 'round'; x.lineJoin = 'round'; x.lineTo(a, b); x.stroke(); };
  c.onpointerup = c.onpointercancel = () => { d = false; }; c.clear = ghost;
}

/* ---------- starting sessions ---------- */
function bossQs(l, p) {
  const picks = [];
  partsOf(l).forEach((pt) => { if (pt.kind === 'boss') return; const pool = qsOf(pt).filter((q) => q.t !== 'write' && q.t !== 'match'); if (pool.length) picks.push(Object.assign({}, pool[Math.floor(Math.random() * pool.length)], { lid: l.id })); });
  return shuffle(picks).concat((p.extra || []).map((q) => Object.assign({}, q, { lid: l.id })));
}
function startPart(l, i) {
  const p = partsOf(l)[i], boss = p.kind === 'boss';
  if (!lessonUnlocked(l)) { toast('Finish the previous lesson first'); return; }
  if (i > 0 && !partDone(l.id, i - 1)) { toast('Finish the previous part first'); return; }
  session({ title: `${l.title} · Part ${i + 1}`, learn: boss ? null : p, qs: boss ? bossQs(l, p) : qsOf(p), pass: boss ? 0.7 : 0, lessonId: l.id, xp: boss ? 25 : 10,
    onDone: (r) => {
      const was = lessonComplete(l), prev = lp(l.id).parts[i];
      lp(l.id).parts[i] = { best: Math.max(prev ? prev.best : 0, Math.round(r.pct * 100)), n: (prev ? prev.n : 0) + 1 };
      bump(); addSrs(p); save(); schedule();
      if (!was && lessonComplete(l)) return LS[l.id] ? `Lesson ${l.id} complete! Lesson ${l.id + 1} is unlocked.` : 'N5 complete!';
      return '';
    } });
}
function poolQs() {
  const out = [];
  LS.forEach((l) => partsOf(l).forEach((p, i) => { if (p.kind === 'boss' || !partDone(l.id, i)) return; qsOf(p).forEach((q) => { if (q.t !== 'write' && q.t !== 'match') out.push(Object.assign({}, q, { lid: l.id })); }); }));
  return out;
}
function startReview() {
  const due = shuffle(dueItems()).slice(0, 12); if (!due.length) { toast('Nothing due. Your words are fresh. 🎉'); return; }
  const W = allWords();
  const qs = due.map((it) => { const fwd = Math.random() < 0.5 || !W.some((w) => w.jp !== it.jp);
    if (fwd) { const wrong = shuffle(W.filter((w) => w.en !== it.en).map((w) => w.en).filter((v, i, a) => a.indexOf(v) === i)).slice(0, 3);
      return { t: 'mc', q: `What does ${it.jp} mean?`, c: [it.en].concat(wrong), a: 0, why: `${it.jp}${it.rd ? ' (' + it.rd + ')' : ''} = ${it.en}`, tag: 'review', srs: it.jp, speak: undefined }; }
    const wrong = shuffle(W.filter((w) => w.jp !== it.jp).map((w) => w.jp).filter((v, i, a) => a.indexOf(v) === i)).slice(0, 3);
    return { t: 'mc', q: `Which one means "${it.en}"?`, c: [it.jp].concat(wrong), a: 0, why: `${it.jp}${it.rd ? ' (' + it.rd + ')' : ''} = ${it.en}`, tag: 'review', srs: it.jp }; });
  session({ title: 'Review', qs, xp: 8, onAnswer: (q, ok, tries) => { const it = S.srs[q.srs]; if (!it) return; const iv = [1, 3, 7, 14, 30];
      if (!ok) it.box = 0; else if (tries === 0) it.box = Math.min(it.box + 1, 4); it.due = addDays(today(), iv[it.box]); save(); },
    onDone: () => { bump(); save(); schedule(); return ''; } });
}
function startMock() {
  let pool = poolQs(); if (pool.length < 4) { toast('Finish a few lesson parts first to unlock the mock test'); return; }
  session({ title: 'Mock test', qs: shuffle(pool).slice(0, 20), limit: 720, noRetry: true, xp: 15, autoplay: true, onDone: () => { bump(); save(); schedule(); return 'Timed practice builds exam speed.'; } });
}
function startDaily() {
  if (!QOTD.length) return; const n = Math.floor(Date.now() / 864e5) % QOTD.length;
  session({ title: 'Daily challenge', qs: [Object.assign({}, QOTD[n])], xp: 15, onDone: () => { S.qotd[today()] = true; bump(); save(); schedule(); return ''; } });
}
function startCram() {
  const pool = poolQs(); if (pool.length < 4) { toast('Finish a few lesson parts first'); return; }
  const w = (q) => S.weak[q.tag] || 0, weakQs = pool.filter((q) => w(q) > 0).sort((a, b) => w(b) - w(a)).slice(0, 10);
  const rest = shuffle(pool.filter((q) => !weakQs.includes(q))).slice(0, 15 - weakQs.length);
  session({ title: 'Cram', qs: shuffle(weakQs.concat(rest)), xp: 12, onDone: () => { bump(); save(); schedule(); return ''; } });
}
function openBook() {
  const ov = $('#run'); ov.hidden = false; document.body.classList.add('lock');
  const list = () => `<div class="rtop"><button class="x" data-b="close">✕</button><h2 style="font-size:1.1rem">📚 Textbook</h2></div><div class="rbody">${LS.map((l) => `<button class="card" style="width:100%;text-align:left" data-b="l" data-id="${l.id}"><b>Lesson ${l.id}</b> · ${esc(l.title)}<br><small>${partsOf(l).length ? 'Notes, vocabulary & examples' : 'Coming soon'}</small></button>`).join('')}</div>`;
  ov.innerHTML = list();
  ov.onclick = (e) => { const b = e.target.closest('[data-b]'); if (!b) return;
    if (b.dataset.b === 'close') { ov.hidden = true; ov.innerHTML = ''; document.body.classList.remove('lock'); }
    else if (b.dataset.b === 'back') ov.innerHTML = list();
    else if (b.dataset.b === 'l') { const l = LS.find((x) => x.id === +b.dataset.id); if (!partsOf(l).length) { toast('This lesson is not written yet'); return; }
      ov.innerHTML = `<div class="rtop"><button class="x" data-b="back">←</button><h2 style="font-size:1.1rem">Lesson ${l.id}</h2></div><div class="rbody">${partsOf(l).filter((p) => p.learn).map((p) => `<div class="card">${learnHTML(p)}</div>`).join('')}</div>`; } };
  ov.onkeydown = null;
}

/* ---------- reminders (native Android via Capacitor; no-op in browser) ---------- */
async function schedule() {
  const LN = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.LocalNotifications;
  if (!LN) return;
  try {
    const pend = await LN.getPending(); if (pend.notifications.length) await LN.cancel({ notifications: pend.notifications });
    if (!S.set.rem) return;
    const perm = await LN.requestPermissions(); if (perm.display !== 'granted') return;
    const now = new Date(), list = []; let id = 1;
    for (let d = 0; d < 7; d++) {
      if (d === 0 && studiedToday()) continue;
      [[S.set.t1, 'am'], [S.set.t2, 'pm']].forEach(([t, k]) => {
        const [hh, mm] = t.split(':').map(Number), at = new Date(now); at.setDate(now.getDate() + d); at.setHours(hh, mm, 0, 0);
        if (at <= now) return;
        const st = streakNow();
        list.push({ id: id++, title: k === 'pm' && st ? `🔥 Keep your ${st}-day streak` : '日課 Time to practise', body: k === 'pm' ? 'One part takes a few minutes. Don\'t break the chain.' : 'Your next Japanese lesson is ready.', schedule: { at, allowWhileIdle: true } });
      });
    }
    if (list.length) await LN.schedule({ notifications: list });
  } catch (e) { /* permissions or plugin unavailable */ }
}

/* ---------- events ---------- */
let deferred = null;
window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); deferred = e; });
document.addEventListener('click', (e) => {
  const say = e.target.closest('[data-say]'); if (say) { speak(say.dataset.say); return; }
  const tk = e.target.closest('.tok'); if (tk) { const g = tk.closest('.rbody, #view, .card'); const gl = g && g.querySelector('[data-gloss]'); if (gl) gl.textContent = `${tk.textContent} — ${tk.dataset.g}`; return; }
  const a = e.target.closest('[data-act]'); if (!a || a.disabled) return; const d = a.dataset;
  switch (d.act) {
    case 'tab': ui.tab = d.tab; ui.lesson = null; render(); break;
    case 'n5': ui.lesson = currentLesson().id; ui.tab = 'home'; render(); break;
    case 'locked': toast(`${d.n} unlocks after you finish N5 (coming later)`); break;
    case 'back': ui.lesson = null; render(); break;
    case 'lesson': if (d.id) { ui.lesson = +d.id; render(); } break;
    case 'part': startPart(LS.find((x) => x.id === ui.lesson), +d.i); break;
    case 'review': startReview(); break;
    case 'book': openBook(); break;
    case 'mock': startMock(); break;
    case 'daily': startDaily(); break;
    case 'cram': startCram(); break;
    case 'reset': if (confirm('Erase all progress on this device? This cannot be undone.')) { try { localStorage.removeItem(KEY); } catch (er) { /* none */ } location.reload(); } break;
    case 'install': if (deferred) { deferred.prompt(); deferred = null; } break;
  }
});
document.addEventListener('change', (e) => {
  const k = e.target.dataset && e.target.dataset.set; if (!k) return;
  S.set[k] = e.target.type === 'checkbox' ? e.target.checked : e.target.value; save();
  if (k === 'rem' || k === 't1' || k === 't2') schedule(); if (k === 'exam') render();
});

/* ---------- boot ---------- */
render();
setTimeout(() => { const s = $('#splash'); s.classList.remove('show'); setTimeout(() => s.remove(), 600); }, 1200);
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
if ('speechSynthesis' in window) { try { speechSynthesis.getVoices(); } catch (e) { /* none */ } }
schedule();
window.__nikka = { S: () => S, session, startPart, LS }; // handy for debugging in dev tools
})();
