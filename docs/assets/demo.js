// The Mac app in a browser, with invented data. Nothing is stored and nothing is sent: a reload starts it over.
// t(English, Turkish). Where the app says the same thing, publish.py checks that the wording is the app's own.
const tr = document.documentElement.lang === 'tr', t = (en, turkish) => tr ? turkish : en
const lang = tr ? 'tr' : 'en-US'
const $ = (s, r = document) => r.querySelector(s)
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])
const pc = n => tr ? '%' + n : n + '%'
const num = n => n.toLocaleString(lang, { maximumFractionDigits: 1 })
const dur = m => { const h = Math.floor(m / 60), r = Math.round(m % 60); return h ? `${h} ${t('h', 'sa')}${r ? ` ${r} ${t('min', 'dk')}` : ''}` : `${r} ${t('min', 'dk')}` }
const mins = m => `${m} ${t('min', 'dk')}`
const days = (n, o = { weekday: 'short' }) => new Date(Date.now() - n * 864e5).toLocaleDateString(lang, o)
const month = n => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth() - n, 1).toLocaleDateString(lang, { month: 'long', year: 'numeric' }) }
const pick = a => a[Math.floor(Math.random() * a.length)]

const TAGS = {
  thesis: [t('Thesis', 'Tez'), '#FF6B5B', 'library'], stats: [t('Statistics', 'Olasılık'), '#E0A92E', 'lab'],
  read: [t('Reading', 'Okuma'), '#5FA8A0', 'tree'], '': [t('No tag', 'Etiketsiz'), '#8A9690', 'house']
}
const THEMES = {
  coral: [t('Coral', 'Mercan'), '#FF6B5B', '#7FB59A'], ocean: [t('Ocean', 'Okyanus'), '#3B82F6', '#2DD4BF'], lavender: [t('Lavender', 'Lavanta'), '#8B5CF6', '#4ADE80'],
  sunset: [t('Sunset', 'Gün batımı'), '#F97316', '#84CC16'], forest: [t('Forest', 'Orman'), '#058A60', '#A3B86C'], graphite: [t('Graphite', 'Grafit'), '#64748B', '#94A3B8']
}
const REASONS = { phone: t('Phone', 'Telefon'), window: t('Another window', 'Başka pencere'), thought: t('Something came to mind', 'Aklıma bir şey geldi'), person: t('Someone interrupted', 'Biri böldü'), hard: t('The work got hard', 'İş zor geldi'), tired: t('I got tired', 'Yoruldum') }
const FOCUS = [t('Scattered', 'Dağınık'), t('Hard', 'Zor'), t('Okay', 'Orta'), t('Good', 'İyi'), t('In flow', 'Akışta')]
const TRACKS = { lofi: ['Lofi', t('Library', 'Kütüphane')], house: ['House', t('Deep Flow', 'Derin Akış')], calm: [t('Calm', 'Sakin'), t('Fog', 'Sis')] }
const LOCKED = [t('Jazz Club', 'Caz Kulübü'), t('Midnight Bossa', 'Gece Yarısı Bossa'), t('Lemon Tree', 'Limon Ağacı'), t('Dusty Cassette', 'Tozlu Kaset'), t('Street Lamp', 'Sokak Lambası')]
const BREAKS = [t('Stretch your shoulders and neck (2 min)', 'Omuz ve boyun esnetmesi (2 dk)'), t('Walk over and get a glass of water', 'Bir bardak su al, yürüyerek'), t('Go to the window, look far away and stretch', 'Pencereye git, uzağa bak ve esne')]
const chapter = t('Chapter 3', '3. bölüm'), results = t('Write the results section', 'Bulgular bölümünü yaz'), tax = t('Tax return', 'Vergi beyannamesi')

let id = 100
const ago = m => Date.now() - m * 6e4
const S = {
  shift: 0, view: 'today', phase: 'idle', paused: false, five: false, asked: false, len: 0, end: 0, left: 0, begun: 0, round: 3,
  title: '', step: '', why: t('To graduate in June', 'Haziranda mezun olmak'), tag: '', est: 0, item: 0, drifts: [], notes: '', resume: '', rated: 0, saved: 0,
  panel: '', box: false, mini: false, remind: false, toast: null, hint: '', slept: false, offer: false, idea: '', moved: false,
  work: 25, rest: 5, ask: true, checks: true, smart: true, game: false, theme: 'coral', music: '', noise: '', month: 1, range: 'week', q: '', qtag: '*', review: '',
  yes: 50, asks: 83, reasons: { phone: 17, thought: 6, hard: 4, window: 3 }, kept: { all: 34, dropped: 19, done: 8, planned: 7 }, exp: null, wins: [{ len: true }], after: [14, 15],
  last: { text: t('3.2 is done. Next: find the source for the 2019 chart', '3.2 bitti. Sırada: 2019 grafiğinin kaynağını bul'), title: chapter, tag: 'thesis', at: ago(32) },
  plan: [{ id: 1, title: results, tag: 'thesis', done: 2, est: 3 }, { id: 2, title: t('Solve questions 3 to 5', '3-5. soruları çöz'), tag: 'stats', done: 1, est: 2 }, { id: 3, title: t('Read the 2019 paper', '2019 makalesini oku'), tag: 'read', done: 0, est: 1 }],
  minds: [{ id: 4, text: t('Why do cats purr?', 'Kediler neden mırlar?'), at: ago(41) }, { id: 5, text: t('Buy a birthday present for Mom', 'Anneme doğum günü hediyesi al'), at: ago(48) }],
  starts: [{ id: 6, time: '14:00', title: chapter, tag: 'thesis', on: true, days: 0 }],
  tasks: [{ id: 7, title: t('Thesis draft', 'Tez taslağı'), tag: 'thesis', done: 7, est: 12, subs: [[t('Methods', 'Yöntem'), true], [t('Results', 'Bulgular'), false], [t('Discussion', 'Tartışma'), false]] }, { id: 8, title: t('Prepare for the exam', 'Sınava hazırlan'), tag: 'stats', done: 3, est: 8, subs: [] }],
  sessions: [
    { id: 11, day: 0, title: chapter, tag: 'thesis', at: ago(57), min: 25, share: 1, drifts: [], note: t('3.2 is done. Next: find the source for the 2019 chart', '3.2 bitti. Sırada: 2019 grafiğinin kaynağını bul'), rating: 4 },
    { id: 12, day: 0, title: t('Solve questions 3 to 5', '3-5. soruları çöz'), tag: 'stats', at: ago(118), min: 23, share: 1, drifts: [[17, 'phone']], note: t('Question 3 is done. In 4, the second integral is left', '3. soru bitti. 4\'te ikinci integral kaldı'), rating: 3 },
    { id: 13, day: 0, title: results, tag: 'thesis', at: ago(152), min: 25, share: 1, drifts: [], note: t('Table 2 is in. Next: write two sentences about it', 'Tablo 2 yerinde. Sırada: altına iki cümle yaz'), rating: 5 },
    { id: 14, day: 1, title: results, tag: 'thesis', at: ago(1500), min: 25, share: 1, drifts: [[8, 'thought'], [21, 'phone']], note: t('The outline of 3.2 is ready', '3.2\'nin iskeleti hazır'), rating: 2 },
    { id: 15, day: 1, title: t('Read the 2019 paper', '2019 makalesini oku'), tag: 'read', at: ago(1540), min: 25, share: 1, drifts: [], note: t('Read up to page 14. The chart on 12 matters', '14. sayfaya kadar okundu. 12\'deki grafik önemli'), rating: 4 },
    { id: 16, day: 1, title: tax, tag: '', at: ago(1600), min: 9, share: .4, drifts: [[7, 'hard']], note: '', rating: 0 }],
  coins: 85, streak: 6, freeze: 1, xp: 27, fire: 2, focus: 2140, bought: [], opened: 2, line: '',
  rewards: [{ id: 21, name: t('Film night', 'Film gecesi'), cost: 120, goal: true, n: 1 }, { id: 22, name: t('Good coffee', 'İyi bir kahve'), cost: 40, n: 3 }],
  island: [['library', 2], ['library', 1], ['library', 1], ['lab', 1], ['tree', 2], ['tree', 1], ['tree', 1], ['house', 1], ['tent', 1], ['lab', 1], ['tower', 1]],
  boss: { name: t('Thesis Dragon', 'Tez Ejderhası'), target: t('Thesis', 'Tez'), hp: 300, max: 500 }
}
const now = () => Date.now() + S.shift
const clockTime = x => new Date(x).toLocaleTimeString(lang, { hour: 'numeric', minute: '2-digit' })
const left = () => S.phase === 'idle' ? S.work * 60 : S.phase === 'over' ? 0 : S.paused ? S.left : Math.max(0, (S.end - now()) / 1000)
const mmss = s => { const n = Math.ceil(s); return `${Math.floor(n / 60)}:${String(n % 60).padStart(2, '0')}` }
const minute = () => Math.floor((S.len - left()) / 60) + 1
const next = () => S.plan.find(p => !p.off)
const today = () => S.sessions.filter(s => !s.day)
const sum = (a, f) => a.reduce((n, x) => n + f(x), 0)
const say = (title, sub = '', act) => { S.toast = { title, sub, act }; clearTimeout(say.timer); say.timer = setTimeout(() => { S.toast = null; render() }, 6000) }

// ---- The timer
function begin(title, o = {}) {
  const len = (o.five ? 5 : S.work) * 60
  Object.assign(S, { phase: 'work', paused: false, five: !!o.five, asked: false, len, end: now() + len * 1000, begun: now(), title: title || t('Untitled', 'Başlıksız'), tag: o.tag ?? S.tag, item: o.item || 0,
    step: o.step ?? S.step, drifts: [], notes: '', resume: '', panel: '', remind: false, line: t('I\'m working too!', 'Ben de çalışıyorum!') })
  S.hint = t('It\'s running. Write a stray thought in the box, or jump to 2 minutes left.', 'Sayaç çalışıyor. Aklına bir şey gelirse kutuya yaz ya da son 2 dakikaya atla.')
}
const fromPlan = p => begin(p.title, { tag: p.tag, item: p.id, step: '' })
const jumpTo = s => { S.shift += (left() - s) * 1000 }
function needWork() {
  if (S.phase === 'over') extend(10)
  if (S.phase !== 'work') { const p = next(); p ? fromPlan(p) : begin(chapter, { tag: 'thesis' }) }
  if (S.paused) resume()
}
const pause = () => { S.left = left(); S.paused = true }
const resume = () => { S.end = now() + S.left * 1000; S.paused = false }
function extend(m) { S.len += m * 60; S.end = now() + m * 6e4; S.phase = 'work'; S.paused = false; S.five = false; S.asked = true; S.panel = '' }

function finish() {
  const min = Math.max(1, Math.round((S.len - left()) / 60)), share = min < 5 ? 0 : Math.min(1, Math.round(min / Math.min(25, S.work) * 10) / 10)
  const s = { id: ++id, day: 0, title: S.title, tag: S.tag, at: S.begun, min, share, drifts: S.drifts, note: S.resume || S.notes, rating: 0, est: S.est }
  S.sessions.unshift(s); S.saved = s.id; S.rated = 0; S.focus += min
  for (const p of [...S.plan, ...S.tasks]) if (p.id === S.item) p.done = Math.round((p.done + share) * 10) / 10
  if (s.note) S.last = { text: s.note, title: s.title, tag: s.tag, at: now() }
  if (share && S.game) reward(s)
  if (S.checks && !S.offered) { S.offered = true; S.offer = true }
  if (share) S.round = S.round % 4 + 1
  const long = share && S.round === 4
  Object.assign(S, { phase: 'break', paused: false, len: (long ? 15 : S.rest) * 60, end: now() + (long ? 15 : S.rest) * 6e4, idea: pick(BREAKS), moved: false, panel: 'note', remind: false, est: 0, line: t('Some water?', 'Biraz su?') })
  S.hint = t('The session is saved. Your thoughts are waiting under the note.', 'Seans kaydedildi. Aklına gelenler notun altında bekliyor.')
}
function idle() {
  Object.assign(S, { phase: 'idle', panel: '', title: '', step: '', item: 0, tag: '', line: t('How about a pomodoro?', 'Hadi bir pomodoro?') })
}
function tick() {
  if (S.phase === 'work' && !S.paused) {
    if (S.ask && !S.five && !S.asked && left() <= 120) { S.asked = true; S.panel = 'resume'; S.hint = t('The app asks this while the work is still in your head. Write one sentence.', 'Uygulama bunu iş hâlâ aklındayken sorar. Bir cümle yaz.'); render() }
    if (left() <= 0) { S.phase = 'over'; S.panel = S.five ? 'mini5' : 'over'; S.hint = t('Take a break, or add a few minutes if you\'re in the middle of something.', 'Molaya geç ya da bir şeyin ortasındaysan birkaç dakika ekle.'); render() }
  } else if (S.phase === 'break' && left() <= 0) { const note = S.panel === 'note'; idle(); if (note) S.panel = 'note'; say(t('Break is over', 'Mola bitti')); render() }
  for (const c of document.querySelectorAll('.clk')) c.textContent = mmss(left())
  const part = S.phase === 'idle' || !S.len ? 0 : 1 - left() / S.len
  for (const r of document.querySelectorAll('.arc')) r.style.strokeDashoffset = 100 - part * 100
}

// ---- The thought box and the answers
function capture(text) {
  if (!text.trim()) return
  S.minds.unshift({ id: ++id, text: text.trim(), at: now() }); S.kept.new = (S.kept.new || 0) + 1
  S.hint = S.phase === 'work' ? t('Kept. It comes back when the session ends.', 'Kutuda. Seans bitince karşına çıkar.') : t('Kept. It waits under "On your mind".', 'Kutuda. "Aklına gelenler" altında bekliyor.')
}
function settle(i, how) {
  const m = S.minds.find(x => x.id === i); S.minds = S.minds.filter(x => x !== m); S.kept.all++
  S.kept[how === 'dropped' || how === 'done' ? how : 'planned']++
  if (how === 'planned') S.plan.push({ id: ++id, title: m.text, tag: '', done: 0, est: 1 })
  if (how === 'reminder') say(t('Sent to Reminders', 'Anımsatıcılar\'a gönderildi'), t('The Mac app adds it to Apple\'s Reminders. This demo only shows the button.', 'Mac uygulaması bunu Apple\'ın Anımsatıcılar\'ına ekler. Demo yalnız düğmeyi gösteriyor.'))
}
function drift() { S.drifts.push([minute(), '']); S.panel = 'drift' }

// ---- The game
function reward(s) {
  const clean = !s.drifts.length, lines = [['Pomodoro', Math.round(10 * Math.max(.2, s.share))]]
  if (clean) lines.push([t('No interruptions', 'Kesintisiz'), 5])
  if (s.est && Math.abs(s.min - s.est) <= s.est * .2) lines.push([t('Accurate estimate', 'İsabetli tahmin'), 5])
  if (Math.random() < .2) lines.push([t('Surprise chest', 'Sürpriz sandık'), 5 + Math.floor(Math.random() * 26)])
  S.fire = clean ? S.fire + 1 : 0; S.xp++
  build(TAGS[s.tag][2])
  if (S.xp % 2 && S.opened < 5) { S.opened++; lines.push([t('New record', 'Yeni plak') + ': ' + LOCKED[S.opened - 1], 0]) }
  const b = S.boss
  if (b && b.hp > 0 && [s.title, TAGS[s.tag][0]].some(x => x.toLocaleLowerCase(lang).includes(b.target.toLocaleLowerCase(lang)))) {
    const hit = Math.random() < .15 ? 200 : 100; b.hp = Math.max(0, b.hp - hit); lines.push([`${b.name} −${hit}`, 0])
    if (!b.hp) { build('trophy'); lines.push([t('Boss defeated', 'Boss yenildi'), b.max / 100 * 15]) }
  }
  const total = sum(lines, l => l[1]); S.coins += total
  say(`+${total} ${t('coins', 'coin')}`, lines.map(([a, n]) => n ? `${a} +${n}` : a).join(' · '))
}
function build(kind) {
  S.island.push([kind, 1])
  for (let l = 1; l < 3; l++) { // four of a kind merge into a bigger one
    const same = S.island.filter(b => b[0] === kind && b[1] === l)
    if (same.length > 3) { S.island = S.island.filter(b => !same.includes(b)); S.island.push([kind, l + 1]) }
  }
}

// ---- Sound: three short samples of the app's own tracks, and the app's three kinds of noise
const player = new Audio(); player.loop = true; player.volume = .35
let ctx, hiss
function noise(kind) {
  hiss?.stop(); hiss = null
  if (!kind) return
  ctx ??= new AudioContext(); ctx.resume()
  const buf = ctx.createBuffer(1, ctx.sampleRate * 8, ctx.sampleRate), d = buf.getChannelData(0), b = [0, 0, 0, 0, 0, 0, 0]
  for (let i = 0, brown = 0; i < d.length; i++) {
    const w = Math.random() * 2 - 1
    if (kind === 'white') d[i] = w * .125
    else if (kind === 'brown') { brown = (brown + .02 * w) / 1.02; d[i] = brown * .875 }
    else {
      b[0] = .99886 * b[0] + w * .0555179; b[1] = .99332 * b[1] + w * .0750759; b[2] = .969 * b[2] + w * .153852; b[3] = .8665 * b[3] + w * .3104856; b[4] = .55 * b[4] + w * .5329522; b[5] = -.7616 * b[5] - w * .016898
      d[i] = (sum(b, x => x) + w * .5362) * .0275; b[6] = w * .115926
    }
  }
  hiss = ctx.createBufferSource(); hiss.buffer = buf; hiss.loop = true; hiss.connect(ctx.destination); hiss.start()
}
let sounding = ''
function sound() { // music and noise belong to the work, like in the app
  const on = S.phase === 'work' && !S.paused, m = S.listen || (on ? S.music : ''), n = on ? S.noise : ''
  if (m + '|' + n === sounding) return
  sounding = m + '|' + n
  if (m) { const src = new URL(`demo-${m}.m4a`, import.meta.url).href; if (player.src !== src) player.src = src; player.play().catch(() => {}) } else player.pause()
  noise(n)
}

// ---- Pieces
const b = (act, label, o = {}) => `<button type="button" class="${o.c ?? 'o'}" data-a="${act}"${o.v !== undefined ? ` data-v="${esc(o.v)}"` : ''}${o.aria ? ` aria-label="${esc(o.aria)}"` : ''}${o.on !== undefined ? ` aria-pressed="${o.on}"` : ''}${o.off ? ' disabled' : ''}>${label}</button>`
const card = (title, body, c = '') => `<section class="card ${c}">${title ? `<h3>${title}</h3>` : ''}${body}</section>`
const chip = k => k && TAGS[k] ? `<span class="chip" style="--c:${TAGS[k][1]}">${TAGS[k][0]}</span>` : ''
const bar = (part, c = '') => `<div class="bar ${c}"><i style="width:${Math.max(0, Math.min(100, part * 100))}%"></i></div>`
const field = (key, label, ph, o = {}) => `<input id="${key}" data-b="${key}" value="${esc(S[key] ?? '')}" aria-label="${esc(label)}" placeholder="${esc(ph)}" maxlength="140" autocomplete="off"${o.live ? ' data-live' : ''}${o.enter ? ` data-enter="${o.enter}"` : ''}>`
const select = (key, label, opts, o = {}) => `<select id="${key}" data-b="${key}" data-live aria-label="${esc(label)}"${o.off ? ' disabled' : ''}>${opts.map(([v, x]) => `<option value="${v}"${String(S[key]) === String(v) ? ' selected' : ''}>${esc(x)}</option>`).join('')}</select>`
const seg = (key, label, opts, off) => `<div class="seg" role="group" aria-label="${esc(label)}">${opts.map(([v, x]) => b('set', x, { c: '', v: key + ':' + v, on: S[key] === v, off })).join('')}</div>`
const check = (key, label, sub = '') => `<label class="check"><input type="checkbox" id="c-${key}" data-b="${key}" data-live${S[key] ? ' checked' : ''}><span>${label}${sub ? `<small>${sub}</small>` : ''}</span></label>`
const tagSelect = (key, all) => select(key, t('Tag', 'Etiket'), [...(all ? [['*', t('All tags', 'Tüm etiketler')]] : []), ...Object.entries(TAGS).sort(([a], [z]) => a ? z ? 0 : 1 : -1).map(([k, v]) => [k, v[0]])])
const ring = (small) => `<svg class="ring" viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="15.9"/><circle class="arc" cx="18" cy="18" r="15.9" pathLength="100" stroke-dasharray="100" stroke-dashoffset="100"/></svg>${small ? '' : `<span class="clk" role="timer">${mmss(left())}</span>`}`
const thoughts = limit => S.minds.slice(0, limit).map(m => `<div class="mind"><p>${esc(m.text)}<small>${clockTime(m.at)}</small></p><div class="row">${[['done', t('Done', 'Hallettim')], ['planned', t('Add to plan', 'Plana ekle')], ['reminder', t('Remind me', 'Anımsat')], ['dropped', t('Doesn\'t matter', 'Önemsiz')]].map(([k, x]) => b('settle', x, { c: 'o s', v: k + ':' + m.id, aria: `${x}: ${m.text}` })).join('')}</div></div>`).join('')
const insight = (a, sub) => `<div class="insight"><p>${a}</p><small>${sub}</small></div>`
const stat = (label, value, sub) => `<div class="stat"><small>${label}</small><b>${value}</b><small>${sub}</small></div>`
const columns = (vals, labels, unit, c = '') => { const top = Math.max(...vals); return `<div class="cols ${c}" role="img" aria-label="${labels.map((l, i) => l ? `${l}: ${vals[i]} ${unit}` : '').filter(Boolean).join(', ')}">${vals.map((v, i) => `<div><span>${v && vals.length < 10 ? v : ''}</span><i style="height:${v / top * 100}%"></i><small>${labels[i]}</small></div>`).join('')}</div>` }

const NAV = () => [['today', t('Today', 'Bugün')], ...(S.game ? [['game', t('Game', 'Oyun')]] : []), ['history', t('History', 'Geçmiş')], ['journal', t('Journal', 'Günlük')], ['stats', t('Statistics', 'İstatistik')], ['tasks', t('Tasks', 'Görevler')], ...(S.game ? [['rewards', t('Rewards', 'Ödüller')]] : []), ['settings', t('Settings', 'Ayarlar')]]

// ---- Pages of the window
const level = () => { let l = 0; while (25 * (l + 1) * (l + 2) <= S.focus) l++; const lo = 25 * l * (l + 1), hi = 25 * (l + 1) * (l + 2); return { l, part: (S.focus - lo) / (hi - lo), togo: Math.ceil(hi - S.focus) } }
const pages = {
  today() {
    const done = sum(today(), s => s.share), planned = sum(S.plan, p => p.est), n = next(), l = level(), goal = S.rewards.find(r => r.goal), away = Math.round((now() - S.last.at) / 6e4)
    return (S.phase === 'idle' && S.last ? `<section class="card back"><div><h3>${t('You stopped here', 'Kaldığın yer')}</h3><p class="big">${esc(S.last.text)}</p><p class="soft">${esc(S.last.title)} · ${away < 1 ? t('just now', 'az önce') : away < 60 ? t(`${away} minutes ago`, `${away} dakika önce`) : t(`${Math.round(away / 60)} hours ago`, `${Math.round(away / 60)} saat önce`)}</p>${n && n.title !== S.last.title ? `<p class="soft">${t('Next in today\'s plan:', 'Bugünün planında sırada:')} ${esc(n.title)}</p>` : ''}</div>${b('pickup', t('Continue', 'Devam et'), { c: 'm' })}</section>` : '')
      + (S.slept ? '' : `<section class="card line2"><p>${t('How did you sleep?', 'Nasıl uyudun?')}</p><div class="row">${[t('Badly', 'Kötü'), t('So-so', 'Fena değil'), t('Well', 'İyi uyudum')].map(x => b('slept', x, { v: x })).join('')}</div></section>`)
      + (S.offer ? card(t('May I ask you up to four short questions a day for two weeks?', 'İki hafta boyunca günde en çok dört kısa soru sorayım mı?'), `<p class="soft">${t('Now and then while you work I\'ll ask “Are you focused right now?” and you answer with one click. Statistics then shows how much of the time you were focused. It ends by itself after two weeks.', 'Çalışırken arada bir "Şu an odakta mısın?" diye sorarım, tek dokunuşla cevaplarsın. Cevapların İstatistik\'te ne kadar odakta kaldığını gösterir. İki hafta sonra kendiliğinden biter.')}</p><div class="row">${b('offer', t('Yes, ask me', 'Olur, sor'), { v: 1 })}${b('offer', t('Not now', 'Şimdi değil'), { v: 0 })}</div>`) : '')
      + `<div class="heroes">${card('', `<p class="total"><b>${num(done)}</b> ${t(`of ${planned} planned`, `/ ${planned} planlanan`)}</p>${bar(done / planned)}<small>${dur(sum(today(), s => s.min))}</small>`, 'warm')}
      ${S.game ? card('', `<p class="total"><b>${S.streak}</b> ${t('day streak', 'günlük seri')}</p><small>${S.freeze ? t(`${S.freeze} streak freeze`, `${S.freeze} seri koruma`) : t('no freeze', 'korumasız')}</small>`) + card('', `<p class="total"><b>${t('Lv', 'Sv')} ${l.l}</b> ${t('level', 'seviye')}</p>${bar(l.part, 'lv')}<small>${t(`Lv ${l.l + 1} in ${l.togo} min`, `${l.togo} dk sonra Sv ${l.l + 1}`)}</small>`) + card('', `<p class="total"><b>${S.coins}</b> ${t('coins', 'coin')}</p>${goal ? bar(S.coins / goal.cost, 'gold') : ''}<small>${goal ? S.coins >= goal.cost ? t(`${esc(goal.name)} is ready!`, `${esc(goal.name)} hazır!`) : t(`${esc(goal.name)}: ${Math.ceil((goal.cost - S.coins) / 10)} pomodoros to go`, `${esc(goal.name)}: ${Math.ceil((goal.cost - S.coins) / 10)} pomodoro kaldı`) : t('Choose a goal in Rewards', 'Ödüller\'den hedef seç')}</small>`) : ''}</div>`
      + card(t('Today\'s plan', 'Bugünün planı'), (planned > 4 ? `<p class="soft">${t(`On a working day you usually finish 4 pomodoros (last 28 days). Today has ${planned}, and you can move some to tomorrow.`, `Çalıştığın bir günde genelde 4 pomodoro yapıyorsun (son 28 gün). Bugüne ${planned} yazdın, fazlasını yarına taşıyabilirsin.`)}</p>` : '')
        + S.plan.map((p, i) => `<div class="item"><input type="checkbox" id="p${p.id}" data-a="tickplan" data-v="${p.id}"${p.off ? ' checked' : ''} aria-label="${esc(p.title)}"><div class="grow"><label for="p${p.id}" class="${p.off ? 'off' : ''}">${esc(p.title)}</label> ${chip(p.tag)}${S.item === p.id && S.phase === 'work' ? `<span class="chip" style="--c:var(--w)">${t('now', 'şimdi')}</span>` : ''}${bar(p.done / p.est, 'thin')}</div><span class="soft">${num(p.done)}/${p.est}</span>${b('startplan', t('Start', 'Başlat'), { v: p.id, aria: `${t('Start', 'Başlat')}: ${p.title}`, off: S.phase !== 'idle' || p.off })}<details class="menu"><summary aria-label="${t('Options', 'Seçenekler')}: ${esc(p.title)}">···</summary><div>${i ? b('moveplan', t('Move up', 'Yukarı taşı'), { v: p.id }) : ''}${b('tomorrow', t('Move to tomorrow', 'Yarına taşı'), { v: p.id })}${b('delplan', t('Delete', 'Sil'), { v: p.id })}</div></details></div>`).join('')
        + `<form class="add" data-f="plan">${field('newplan', t('Add to the plan', 'Plan maddesi ekle'), t('Add to the plan…', 'Plan maddesi ekle…'))}${tagSelect('newtag')}${select('newest', t('Number of pomodoros', 'Pomodoro sayısı'), [1, 2, 3, 4, 5, 6].map(x => [x, `${x} pomodoro${!tr && x > 1 ? 's' : ''}`]))}<button class="o">${t('Add', 'Ekle')}</button></form>`)
      + `<div class="two">${card(t('Planned starts', 'Planlı başlangıçlar'), `<p class="soft">${t('Pick some work and a time. You get a notification then and start with one click.', 'Bir iş ve bir saat seç. O saatte bildirim gelir, tek tıkla başlarsın.')}</p>${S.starts.map(x => `<div class="item"><input type="checkbox" id="s${x.id}" data-a="tickstart" data-v="${x.id}"${x.on ? ' checked' : ''} aria-label="${x.time} ${esc(x.title)}"><b>${x.time}</b><span class="grow">${esc(x.title)} ${chip(x.tag)}</span><small>${[t('Weekdays', 'Hafta içi'), t('Every day', 'Her gün')][x.days]}</small>${b('delstart', t('Delete', 'Sil'), { c: 'l', v: x.id, aria: `${t('Delete', 'Sil')}: ${x.title}` })}</div>`).join('')}<form class="add" data-f="start"><input type="time" id="newtime" data-b="newtime" value="${S.newtime || '16:00'}" aria-label="${t('Time', 'Saat')}">${field('newstart', t('What will you do?', 'Ne yapacaksın?'), t('What will you do?', 'Ne yapacaksın?'))}${select('newdays', t('Days', 'Günler'), [[0, t('Weekdays', 'Hafta içi')], [1, t('Every day', 'Her gün')]])}<button class="o">${t('Add', 'Ekle')}</button></form>`)}
      ${card(t('On your mind', 'Aklına gelenler'), S.minds.length ? thoughts() : `<p class="soft">${t('If something else comes to mind while you work, write it down with ⇧⌥Space and carry on. It comes back when the session ends.', 'Çalışırken aklına başka bir şey gelirse ⇧⌥Boşluk ile yaz, işine dön. Seans bitince karşına çıkar.')}</p>${b('box', t('Write down a thought', 'Aklına geleni yaz'))}`)}</div>`
  },
  history() {
    const q = S.q.toLocaleLowerCase(lang), hit = S.sessions.filter(s => (S.qtag === '*' || s.tag === S.qtag) && (s.title + ' ' + s.note).toLocaleLowerCase(lang).includes(q)), all = [...new Set(hit.map(s => s.day))]
    return `<div class="add">${field('q', t('Search titles, notes, tasks…', 'Başlık, not, görev ara…'), t('Search titles, notes, tasks…', 'Başlık, not, görev ara…'), { live: true })}${tagSelect('qtag', true)}</div>`
      + (all.map(d => { const list = hit.filter(s => s.day === d); return card(`${[t('Today', 'Bugün'), t('Yesterday', 'Dün')][d]} <small>${num(sum(list, s => s.share))} pomodoro · ${dur(sum(list, s => s.min))}</small>`, list.map(s => `<div class="past"><span class="soft">${clockTime(s.at)}<br>${mins(s.min)}</span><div class="grow"><p><b>${esc(s.title)}</b> ${chip(s.tag)}${s.manual ? `<span class="chip">${t('by hand', 'elle')}</span>` : ''}${!s.share ? `<span class="chip">${t('short session', 'kısa seans')}</span>` : ''}</p>${s.note ? `<p>${esc(s.note)}</p>` : ''}${s.drifts.length ? `<p class="soft">${t('Drifted: ', 'Dağılma: ')}${s.drifts.map(([m, w]) => t(`minute ${m}`, `${m}. dk`) + (w ? `, ${REASONS[w].toLocaleLowerCase(lang)}` : '')).join(' · ')}</p>` : ''}${s.rating ? `<p class="soft">${t('Focus', 'Odak')} ${s.rating}/5: ${FOCUS[s.rating - 1]}</p>` : ''}</div>${b('delsession', t('Delete', 'Sil'), { c: 'l', v: s.id, aria: `${t('Delete', 'Sil')}: ${s.title}` })}</div>`).join('')) }).join('') || card('', `<p class="soft">${t('Nothing in this period', 'Bu aralıkta kayıt yok')}</p>`))
      + card(t('Add work you forgot to track', 'Unuttuğun bir çalışmayı ekle'), `<form class="add" data-f="manual">${field('newpast', t('What did you work on?', 'Ne üzerinde çalıştın?'), t('What did you work on?', 'Ne üzerinde çalıştın?'))}${select('newmin', t('Minutes', 'Dakika'), [15, 25, 45, 60, 90].map(x => [x, mins(x)]))}${tagSelect('newtag')}<button class="o">${t('Add', 'Ekle')}</button></form><small>${t('Entries added by hand count in the statistics.', 'Elle eklenen kayıtlar istatistiklere girer.')}</small>`)
  },
  journal: () => card(days(0, { weekday: 'long', day: 'numeric', month: 'long' }), `<h4>${t('Reflection', 'Değerlendirme')}</h4><p class="soft">${t('What went well today, what was hard, what would you do differently tomorrow?', 'Bugün ne iyi gitti, ne zorladı, yarın neyi farklı yaparsın?')}</p><textarea id="review" data-b="review" rows="3" aria-label="${t('Reflection', 'Değerlendirme')}">${esc(S.review)}</textarea>
      <h4>${t('Report', 'Rapor')}</h4><p><b>${num(sum(today(), s => s.share))} pomodoro</b> · ${dur(sum(today(), s => s.min))} · ${t('Drifts', 'Dağılma')}: ${sum(today(), s => s.drifts.length)}</p>
      <ul>${S.plan.map(p => `<li>${esc(p.title)}: ${num(p.done)}/${p.est}</li>`).join('')}</ul><h4>${t('Sessions', 'Seanslar')}</h4><ul>${[...today()].reverse().map(s => `<li>${clockTime(s.at)} · ${esc(s.title)} · ${mins(s.min)}${s.note ? `<br><span class="soft">${esc(s.note)}</span>` : ''}</li>`).join('')}</ul>
      <div class="row">${b('copyday', t('Copy the day', 'Günü kopyala'))}</div><small>${t('Plain text you can paste into your notes (Markdown)', 'Notlarına yapıştırabileceğin düz metin (Markdown)')}</small>`),
  stats() {
    const k = S.kept, waiting = S.minds.length, focus = Math.round(S.yes / S.asks * 100), m = +S.month, week = [100, 75, 100, 50, 110, 85, sum(today(), s => s.min)], n = sum(Object.values(S.reasons), x => x)
    const R = [null, { d: 16, t: 1616, a: 101, p: 88, tags: [850, 510, 256], y: 62, q: 66, r: [31, 18], th: [36, 34, 19] }, { d: 15, t: 1320, a: 88, p: 80, tags: [720, 360, 240], y: 58, q: 60, r: [28, 15], th: [29, 27, 14] }][m]
    const drifted = (min, x, y, a, z) => insight(t(`You drifted more after minute ${min}: ${pc(x)}, against ${pc(y)} before it.`, `${min}. dakikadan sonra daha çok dağıldın: ${pc(x)}, öncesinde ${pc(y)}.`), t(`Based on ${a} and ${z} answers. Try sessions closer to ${min} minutes.`, `${a} ve ${z} cevaba göre. Seans süresini ${min} dakikaya yaklaştırmayı dene.`))
    const phone = (all, some) => insight(t('The reason you picked most when you drifted: Phone.', 'Dağılınca en çok bunu seçtin: Telefon.'), t(`${some} of the ${all} reasons you gave. Try leaving the phone in another room during the session.`, `${all} sebepten ${some} tanesi. Seans boyunca telefonu başka odada bırakmayı dene.`))
    const ran = (a, x) => insight(t(`On a day with work the timer ran 100 min on average, and you were focused for about ${a} of them.`, `Çalıştığın bir günde sayaç ortalama 100 dk döndü, bunun yaklaşık ${a} dakikasında odaktaydın.`), t(`Based on ${x} answers.`, `${x} cevaba göre.`))
    const tags = { week: [150, 75, 50], month: [610, 380, 190], all: [2310, 1480, 760] }[S.range]
    return card(t('How you work', 'Çalışma profilin'), drifted(20, 63, 25, 32, 51) + phone(n, S.reasons.phone) + ran(focus, S.asks) + `<small>${t('That\'s how the last four weeks went. New answers may change it.', 'Son dört haftada böyle oldu. Yeni cevaplarla değişebilir.')}</small>`)
      + card(t('Long view', 'Uzun dönem'), `<h4>${t('The last year', 'Son bir yıl')}</h4>${drifted(20, 58, 24, 118, 149)}${insight(t(`You drifted more after bad nights: ${pc(80)} of those days were worse than your average, against ${pc(25)} of the other days.`, `Kötü uyuduğun gecelerin ertesinde daha çok dağıldın: günlerin ${pc(80)} kadarı senin ortalamandan kötüydü, diğer günlerin ${pc(25)}.`), t('Based on 20 and 40 days. Try starting such a day with something easy.', '20 ve 40 güne göre. Öyle bir günde kolay bir işle başlamayı dene.'))}${ran(61, 267)}
        <hr><div class="row between">${select('month', t('Month', 'Ay'), [[1, month(1)], [2, month(2)]])}${b('copymonth', t('Copy report', 'Raporu kopyala'))}</div><div id="report">${[
          t(`Days worked: ${R.d}. Total time: ${dur(R.t)}.`, `${R.d} gün çalıştın, toplam ${dur(R.t)}.`), t(`Average on a day you worked: ${dur(R.a)}. The month before: ${dur(R.p)}.`, `Çalıştığın bir günde ortalama ${dur(R.a)}. Bir önceki ay: ${dur(R.p)}.`),
          `${t('Most of your time went to:', 'En çok zaman verdiklerin:')} ${['thesis', 'read', 'stats'].map((x, i) => `${TAGS[x][0]} ${dur(R.tags[i])}`).join(', ')}.`, t(`You said yes to "Are you focused?" ${pc(R.y)} of the time (${R.q} answers). No clear difference from the month before.`, `"Odakta mısın?" sorusuna ${pc(R.y)} evet dedin (${R.q} cevap). Bir önceki aydan belirgin bir fark yok.`),
          t(`The reason you picked most when you drifted: Phone (of ${R.r[0]} reasons, ${R.r[1]} times).`, `Dağılınca en çok bunu seçtin: Telefon (${R.r[0]} sebepten ${R.r[1]} tanesi).`), t(`You put ${R.th[0]} thoughts in the box. Of the ${R.th[1]} thoughts you decided on, ${R.th[2]} no longer mattered.`, `Kutuya ${R.th[0]} düşünce yazdın. Karar verdiğin ${R.th[1]} düşüncenin ${R.th[2]} tanesi önemini yitirmişti.`)].map(x => `<p>${x}</p>`).join('')}</div>
        <hr><h4>${t('Your own experiment', 'Kendi deneyin')}</h4>${S.exp ? `<p>${S.exp.len ? t('15-minute and 25-minute days are being compared.', '15 dakikalık ve 25 dakikalık günler deneniyor.') : t('Music and quiet days are being compared.', 'Müzikli ve sessiz günler deneniyor.')} ${t(`${S.exp.day} of 20 working days are done.`, `20 çalışma gününün ${S.exp.day} tanesi tamam.`)}</p>${bar(S.exp.day / 20, 'rest')}<p class="soft">${t('The result comes after the last day. Looking early misleads.', 'Sonuç son günden sonra çıkar. Arada bakmak yanıltır.')}</p><div class="row">${b('expend', t('Demo: skip the 20 days', 'Demo: 20 günü atla'), { c: 'm' })}${b('expstop', t('Stop the experiment', 'Deneyi bırak'))}</div>`
          : `<p class="soft">${t('Try two ways of working for 20 working days. A draw decides which day gets which, and the app changes the setting for you. Your answers to "Are you focused?" give the result.', 'İki çalışma biçimini 20 çalışma günü boyunca dene. Hangi gün hangisi olacağını kura belirler, uygulama ayarı kendisi yapar. Sonucu "Odakta mısın?" cevapların verir.')}</p><div class="add">${select('trykind', t('What to try', 'Ne denensin?'), [['sound', t('Music or silence', 'Müzik ya da sessizlik')], ['len', t('15 min or 25 min', '15 dk ya da 25 dk')]])}${b('expstart', t('Start the experiment', 'Deneyi başlat'))}</div>`}
          ${S.wins.map((w, i) => w.len ? `<div class="insight"><p>${t(`15-minute days: you drifted less, ${pc(21)} against ${pc(55)} on the other days.`, `15 dakikalık günlerde daha az dağıldın: ${pc(21)}, diğer günlerde ${pc(55)}.`)}</p><small>${t('Based on 38 and 40 answers.', '38 ve 40 cevaba göre.')}</small> ${S.work === 15 ? '' : b('use15', t('Make this my setting', 'Bunu ayarım yap'), { c: 'l' })}</div>` : `<div class="insight"><p>${t(`No clear difference. Music days: ${pc(34)} drifts, against ${pc(41)} on the other days. I can't see a small difference in this many days.`, `Belirgin bir fark çıkmadı. Müzikli günlerde dağılma ${pc(34)}, diğer günlerde ${pc(41)}. Küçük bir farkı bu kadar günde göremem.`)}</p><small>${t('Based on 41 and 39 answers.', '41 ve 39 cevaba göre.')}</small></div>`).join('')}
        <hr>${check('smart', t('Smart reminder', 'Akıllı hatırlatma'), t('At the moments when you drifted most, it quietly shows your own words in the mini timer.', 'En çok dağıldığın anlarda, mini sayaçta kendi cümleni sessizce gösterir.') + ' ' + t('At half of these moments it stays quiet on purpose, which shows whether it helps.', 'Bu anların yarısında bilerek susar, işe yarayıp yaramadığı böyle görünür.'))}<p>${t(`${S.after[0]} answers after a reminder, ${S.after[1]} after it stayed quiet on purpose. I'll compare them once both reach 20.`, `Hatırlatmadan sonra ${S.after[0]}, bilerek sustuğu anlardan sonra ${S.after[1]} cevap var. İkisi de 20 olunca karşılaştırırım.`)}</p>`)
      + `<div class="two">${card(t('Summary', 'Özet'), `<div class="stats">${stat(t('Today', 'Bugün'), num(sum(today(), s => s.share)), dur(week[6]))}${stat(t('This week', 'Bu hafta'), num(Math.round(sum(week, x => x) / 25)), dur(sum(week, x => x)))}${stat(t('Average', 'Ortalama'), mins(25), t('per pomodoro', 'pomodoro başına'))}</div>`)}
        ${card(t('Focus quality', 'Odak kalitesi'), `<div class="stats">${stat(t('Drifts', 'Dağılma'), num(.4), t('average per session', 'seans başına ortalama'))}${stat(t('Focused when asked', 'Odakta kalma'), pc(focus), t('in random check-ins', 'rastgele sorularda'))}</div>`)}
        ${card(t('On your mind', 'Aklına gelenler'), `<div class="stats">${stat(t('Written down', 'Yazdığın'), k.all + waiting, t(`${waiting} waiting`, `${waiting} tanesi bekliyor`))}${stat(t('No longer matters', 'Önemi kalmadı'), pc(Math.round(k.dropped / k.all * 100)), t('faded while waiting', 'beklerken kendiliğinden söndü'))}${stat(t('You did', 'Hallettin'), pc(Math.round(k.done / k.all * 100)), t('after the session', 'seanstan sonra'))}${stat(t('To the plan or a list', 'Plana ya da listeye'), pc(Math.round(k.planned / k.all * 100)), t('became something to do', 'yapılacak iş oldu'))}</div><p>${t('Most of what you wrote down stopped mattering while it waited. Good thing you didn\'t chase it.', 'Yazdıklarının çoğu beklerken önemini yitirdi. Peşinden gitmemen iyi olmuş.')}</p>`)}
        ${card(t('Time to come back', 'Dönüş süresi'), `<div class="stats">${stat(t('Usually', 'Genelde'), mins(38), t('break included, 96 returns', 'mola dahil, 96 dönüşe göre'))}${stat(t('With a note', 'Not bıraktığında'), mins(24), t('you wrote one', '"Kaldığın yer" ile'))}${stat(t('Without a note', 'Notsuz'), mins(51), t('nothing written down', 'hiçbir şey yazmadan'))}</div><p>${t('You come back sooner when you left a note (52 and 44 returns).', 'Not bıraktığında işe daha çabuk dönüyorsun (52 ve 44 dönüş).')}</p>`)}
        ${card(t('Last 7 days', 'Son 7 gün'), columns(week, [6, 5, 4, 3, 2, 1, 0].map(x => days(x)), t('min', 'dk')))}
        ${card(t('Time by tag', 'Etiket bazında süre'), seg('range', t('Range', 'Aralık'), [['week', t('This week', 'Bu hafta')], ['month', t('This month', 'Bu ay')], ['all', t('All', 'Tümü')]]) + ['thesis', 'read', 'stats'].map((x, i) => `<div class="tagbar"><span>${TAGS[x][0]}</span><i style="width:${tags[i] / tags[0] * 55}%;background:${TAGS[x][1]}"></i><small>${dur(tags[i])}</small></div>`).join(''))}
        ${card(t('Focus by hour', 'Saatlere göre odak'), columns([0, 0, 0, 0, 0, 0, 0, 20, 90, 310, 420, 380, 120, 60, 170, 210, 150, 90, 40, 20, 60, 30, 0, 0], Array.from({ length: 24 }, (_, i) => i % 6 ? '' : i), t('min', 'dk'), 'hours'))}
        ${card(t('Monthly total', 'Aylık toplam'), columns([14, 19, 24, 22, 27, 21], [5, 4, 3, 2, 1, 0].map(x => month(x).slice(0, 3)), t('hours', 'saat'), 'lv'))}
        ${card(t('Estimate accuracy', 'Tahmin isabeti'), `<div class="stats">${stat(t('Time estimate', 'Süre tahmini'), pc(40), t('of 71 within 20%', '71 tahminin %20 içinde olanı'))}${stat(t('Plan accuracy', 'Plan isabeti'), pc(58), t('finished / planned', 'biten / planlanan'))}</div>`)}
        ${card(t('Noise comparison', 'Gürültü karşılaştırması'), `<table><thead><tr><td></td><th scope="col">${t('With noise', 'Gürültülü')}</th><th scope="col">${t('Quiet', 'Sessiz')}</th></tr></thead><tbody><tr><th scope="row">${t('Session', 'Seans')}</th><td>34</td><td>61</td></tr><tr><th scope="row">${t('Drifts per session', 'Seans başına dağılma')}</th><td>${num(.4)}</td><td>${num(.5)}</td></tr></tbody></table><p>${t('No clear difference between 34 sessions with noise and 61 without.', '34 gürültülü ve 61 sessiz seansta belirgin bir fark yok.')}</p>`)}</div>`
  },
  tasks: () => card('', `<p class="soft">${t('For work that takes several days, and for subtasks. You pick a task when you start a session.', 'Birkaç gün süren işler ve alt görevler için. Seansa başlarken görevini seçersin.')}</p><form class="add" data-f="task">${field('newtask', t('New task', 'Yeni görev'), t('New task', 'Yeni görev'))}${tagSelect('newtag')}<button class="o">${t('Add', 'Ekle')}</button></form>`)
    + S.tasks.map(k => card('', `<div class="item"><input type="checkbox" id="t${k.id}" data-a="ticktask" data-v="${k.id}"${k.off ? ' checked' : ''} aria-label="${esc(k.title)}"><div class="grow"><label for="t${k.id}" class="${k.off ? 'off' : ''}"><b>${esc(k.title)}</b></label> ${chip(k.tag)}${bar(k.done / k.est, 'thin')}</div><span class="soft">${num(k.done)}/${k.est}</span>${b('starttask', t('Start now', 'Şimdi başlat'), { v: k.id, off: S.phase !== 'idle' || k.off, aria: `${t('Start now', 'Şimdi başlat')}: ${k.title}` })}</div>${k.subs.map(([x, d], i) => `<label class="check sub"><input type="checkbox" id="u${k.id}-${i}" data-a="ticksub" data-v="${k.id}:${i}"${d ? ' checked' : ''}><span class="${d ? 'off' : ''}">${esc(x)}</span></label>`).join('')}<form class="add" data-f="sub:${k.id}">${field('sub' + k.id, t('Add subtask', 'Alt görev ekle'), t('Add subtask', 'Alt görev ekle'))}<button class="o">${t('Add', 'Ekle')}</button></form>`)).join(''),
  game() {
    const stage = S.xp < 10 ? [t('Baby', 'Yavru'), 10] : S.xp < 50 ? [t('Young', 'Genç'), 50] : [t('Expert', 'Usta'), 150], x = S.boss, you = sum(today(), s => s.min)
    return card(t('Your island', 'Adan'), island() + `<small>${t('Every pomodoro adds a building, and the same tag builds the same kind. 4 of a kind merge and grow, and bosses leave victory monuments.', 'Her pomodoro bir yapı ekler; aynı etiket aynı yapıyı yapar. 4 aynı yapı birleşip büyür, boss\'lar zafer anıtı bırakır.')}</small>`)
      + `<div class="two">${card(t('Fluffy', 'Pofuduk'), `<div class="row"><svg class="cat" viewBox="0 0 24 24" aria-hidden="true">${CAT}</svg><div><p>"${S.line || t('I was waiting for you!', 'Seni bekliyordum!')}"</p><small>${stage[0]} · ${S.xp} pomodoro · ${t(`${stage[1] - S.xp} to the next stage`, `Sonraki evrime ${stage[1] - S.xp}`)}</small></div></div>`)}
      ${card(S.fire ? t(`Fire ×${S.fire}`, `Ateş ×${S.fire}`) : t('No fire yet', 'Ateş sönük'), `<p class="soft">${t('Clean pomodoros in a row: no drifting, no interruptions. Each link adds +5 coins (up to +25).', 'Arka arkaya temiz pomodoro: dağılmadan, kesintisiz. Her halka +5 coin (tavan +25).')}</p>`)}
      ${card(t('Boss fight', 'Boss savaşı'), x && x.hp ? `<p><b>${esc(x.name)}</b></p>${bar(x.hp / x.max)}<p class="soft">${x.hp} / ${x.max} HP · ${t(`Pomodoros titled or tagged "${esc(x.target)}" hit it`, `"${esc(x.target)}" başlıklı ya da etiketli pomodorolar vurur`)}</p>${b('noboss', t('Cancel', 'Vazgeç'))}` : `<p class="soft">${x ? t(`${esc(x.name)} defeated`, `${esc(x.name)} yenildi`) + '. ' : ''}${t('Turn a big task you\'re avoiding into a boss. Every pomodoro on it does about 100 damage, doubled with a 15% critical chance.', 'Kaçtığın büyük bir işi boss\'a çevir. O işe yaptığın her pomodoro ~100 hasar vurur, %15 kritik şansıyla 2 kat.')}</p><form class="add" data-f="boss">${field('newboss', t('Boss name', 'Boss adı'), t('Boss name', 'Boss adı'))}${tagSelect('newtag')}<button class="o">${t('Summon the boss', 'Boss\'u çağır')}</button></form>`)}
      ${card(t('Ghost race', 'Hayalet yarışı'), `<p class="soft">${t('Focus by this time', 'Bu saate kadar odak')}</p>${[[t('You', 'Sen'), you, 'var(--w)'], [t('Yesterday', 'Dün'), 59, '#8A9690'], [t('Best day', 'En iyi gün'), 125, '#A78BFA']].map(([n, v, c]) => `<div class="tagbar"><span>${n}</span><i style="width:${Math.min(55, v / 125 * 55)}%;background:${c}"></i><small>${dur(v)}</small></div>`).join('')}`)}</div>`
      + card(t('Record collection', 'Plak koleksiyonu'), `<div class="discs">${Object.entries(TRACKS).map(([k, [, n]]) => `<button type="button" class="disc${S.listen === k ? ' spin' : ''}" data-a="listen" data-v="${k}" aria-pressed="${S.listen === k}"><i aria-hidden="true"></i>${n}<small>${S.listen === k ? t('Playing', 'Çalıyor') : t('Click to listen', 'Dinlemek için tıkla')}</small></button>`).join('')}${LOCKED.map((n, i) => `<div class="disc${i < S.opened ? '' : ' shut'}"><i aria-hidden="true"></i>${n}<small>${i < S.opened ? t('In your collection', 'Koleksiyonunda') : t('Unlocked by finishing pomodoros', 'Pomodoro ile açılır')}</small></div>`).join('')}</div><small>${t('The demo has three short samples. The Mac app comes with 19 tracks, and 20 more to collect.', 'Demoda üç kısa örnek var. Mac uygulamasında 19 parça hazır gelir, 20 tanesini de sen toplarsın.')}</small>`)
  },
  rewards() {
    const l = level(), badges = [t('First step', 'İlk adım'), t('Warm-up', 'Isınma'), t('Harvest', 'Hasat'), t('Hundred', 'Yüzlük'), t('Clean day', 'Kesintisiz gün'), t('Marathon', 'Maraton'), t('Early bird', 'Erken kuş'), t('Night owl', 'Gece kuşu'), t('Sharpshooter', 'Keskin nişancı'), t('On the move', 'Hareketli'), t('One week', 'Bir hafta'), t('One month', 'Bir ay'), t('Summit', 'Zirve')]
    return `<div class="heroes">${card('', `<p class="total"><b>${S.coins}</b> ${t('coins', 'coin')}</p><small>${t('each pomodoro +10, plus bonuses', 'her pomodoro +10, bonuslar ekstra')}</small>`)}${card('', `<p class="total"><b>${t('Lv', 'Sv')} ${l.l}</b></p>${bar(l.part, 'lv')}<small>${t(`Lv ${l.l + 1} after ${l.togo} min of focus`, `${l.togo} dk odak sonra Sv ${l.l + 1}`)}</small>`)}${card('', `<p class="total"><b>${S.streak}</b> ${t('days', 'gün')}</p>${b('freeze', t('Get a streak freeze · 50 coins', 'Seri koruma al · 50 coin'), { off: S.coins < 50 })}<small>${t('Miss a day and your streak survives.', 'Bir gün kaçırırsan serin bozulmaz.')} (${S.freeze})</small>`)}</div>`
      + card(t('Your rewards', 'Ödüllerin'), `<p class="soft">${t('You choose the reward and its price. The one you make your goal shows its progress in the panel and the menu bar.', 'Kendine vereceğin ödülü ve fiyatını sen belirle. Hedef seçtiğin ödül panelde ve menü çubuğunda ilerler.')}</p>${S.rewards.map(r => `<div class="item"><div class="grow"><b>${esc(r.name)}</b> ${r.goal ? `<span class="chip" style="--c:var(--w)">${t('Goal', 'Hedef')}</span>` : ''}<br><small>${r.cost} ${t('coins', 'coin')}${r.n ? ` · ×${r.n}` : ''}</small></div>${r.goal ? '' : b('goal', t('Make it the goal', 'Hedef yap'), { v: r.id })}${b('buy', t('Get', 'Al'), { v: r.id, off: S.coins < r.cost, aria: `${t('Get', 'Al')}: ${r.name}` })}</div>`).join('')}<form class="add" data-f="reward">${field('newreward', t('Your own reward', 'Kendi ödülün'), t('Your own reward', 'Kendi ödülün'))}${select('newcost', t('Price', 'Fiyat'), [20, 50, 100, 200].map(x => [x, `${x} ${t('coins', 'coin')}`]))}<button class="o">${t('Add', 'Ekle')}</button></form>`)
      + card(`${t('Badges', 'Rozetler')} · 7/13`, `<div class="row">${badges.map((x, i) => `<span class="chip${i < 7 ? '" style="--c:#A78BFA' : ' shut'}">${x}</span>`).join('')}</div>`)
  },
  settings: () => card(t('Timer', 'Sayaç'), `<div class="set"><span>${t('Session length', 'Seans süresi')}</span>${select('work', t('Session length', 'Seans süresi'), [15, 20, 25, 30, 45, 50].map(x => [x, mins(x)]))}</div><div class="set"><span>${t('Short break', 'Kısa mola')}</span>${select('rest', t('Short break', 'Kısa mola'), [3, 5, 10].map(x => [x, mins(x)]))}</div>${check('ask', t('Ask "Where are you?" 2 min before the end', 'Bitime 2 dk kala "Nerede kaldın?" diye sor'))}${check('checks', t('Ask at most four times a day', 'Günde en çok dört kez sor'), t('"How you work" comes from these answers. The questions come at random times and take one click.', 'Çalışma profilin bu cevaplardan çıkar. Sorular rastgele gelir, tek dokunuşla cevaplarsın.'))}`)
    + card(t('Colors', 'Renkler'), `<div class="themes">${Object.entries(THEMES).map(([k, [n, w, r]]) => `<button type="button" data-a="set" data-v="theme:${k}" aria-pressed="${S.theme === k}"><i style="background:${w}"></i><i style="background:${r}"></i>${n}</button>`).join('')}</div>`)
    + card(t('Game', 'Oyun'), check('game', t('Coins, an island, a cat and records to collect', 'Coin, ada, kedi ve toplanacak plaklar'), t('Off until you turn it on.', 'Sen açana kadar kapalı.')))
    + card(t('Free and the Long view', 'Ücretsiz olan ve Uzun dönem'), `<div class="two"><div><h4>${t('Free', 'Ücretsiz')}</h4><ul>${[t('Timer, plan and tasks', 'Sayaç, plan ve görevler'), t('Thought box and where you stopped', 'Düşünce kutusu ve kaldığın yer'), t('How you work, over the last four weeks', 'Son dört haftanın çalışma profili'), t('History, statistics, backups and export', 'Geçmiş, istatistikler, yedek ve dışa aktarma'), t('Music, noise and the game', 'Müzik, gürültü ve oyun')].map(x => `<li>${x}</li>`).join('')}</ul></div><div><h4>${t('Long view', 'Uzun dönem')}</h4><ul>${[t('How you work, over a year', 'Bir yıllık çalışma profili'), t('Day of the week, sound, sleep and session of the day', 'Haftanın günü, ses, uyku ve günün kaçıncı seansı'), t('A report for every month, compared with the one before', 'Her ay için rapor, önceki ayla karşılaştırma'), t('Your own experiments: length or music', 'Kendi deneylerin: süre ya da müzik'), t('Smart reminder', 'Akıllı hatırlatma')].map(x => `<li>${x}</li>`).join('')}</ul></div></div><p class="soft">${t('Everything you use today stays free. The Long view is a one-time payment, not a subscription.', 'Bugün kullandığın her şey ücretsiz kalır. Uzun dönem tek ödemedir, abonelik yok.')} ${t('Sales haven\'t opened yet, so the Long view is open for now too.', 'Satış henüz açılmadı, şimdilik uzun dönem de açık.')}</p>`)
}

// ---- The island: our own small drawings
const CAT = '<path d="M5 3l3.4 2.6h7.2L19 3v7a7 7 0 0 1-2 4.9c2 1.5 3 3.6 3 6.1H4c0-2.500 1-4.600 3-6.100A7 7 0 0 1 5 10z" fill="#F5A35C"/><circle cx="9.500" cy="9.500" r="1.100" fill="#14201B"/><circle cx="14.500" cy="9.500" r="1.100" fill="#14201B"/><path d="M11 12h2l-1 1.200z" fill="#14201B"/>'
const DRAW = {
  house: '<path d="M2 12 12 3l10 9v10H2z" fill="#F08A4B"/><path d="M10 15h4v7h-4z" fill="#7A3E1D"/>', tree: '<path d="M11 14h2v8h-2z" fill="#7A4A25"/><circle cx="12" cy="9" r="7.500" fill="#2E8B57"/>', tent: '<path d="M12 4 23 22H1z" fill="#D9503F"/><path d="M12 12l4 10H8z" fill="#7A241A"/>',
  library: '<path d="M12 2l11 6H1z" fill="#5B5BD6"/><path d="M3 10h3v9H3zm5 0h3v9H8zm5 0h3v9h-3zm5 0h3v9h-3z" fill="#7C7CF0"/><path d="M1 20h22v2H1z" fill="#5B5BD6"/>', lab: '<path d="M9 2h6v2h-1v5l7 11a1.500 1.500 0 0 1-1.300 2H4.300A1.500 1.500 0 0 1 3 20l7-11V4H9z" fill="#BFE8E4"/><path d="M7 14h10l4 6a1.500 1.500 0 0 1-1.300 2H4.300A1.500 1.500 0 0 1 3 20z" fill="#1FA39A"/>',
  tower: '<path d="M6 2h12v20H6z" fill="#3B82F6"/><path d="M9 5h2v2H9zm4 0h2v2h-2zM9 9h2v2H9zm4 0h2v2h-2zm-4 4h2v2H9zm4 0h2v2h-2z" fill="#DCEBFF"/>', trophy: '<path d="M6 3h12v6a6 6 0 0 1-12 0zM10.500 14h3v5h-3zM7 19h10v3H7z" fill="#F2C14E"/>'
}
function island() {
  const night = new Date().getHours() >= 20 || new Date().getHours() < 6, cap = Math.max(S.island.length, 14)
  const spots = S.island.map(([k, l], i) => { const r = Math.sqrt((i + .6) / cap), a = i * 2.39996, s = 26 + 14 * (l - 1); return { k, s, x: 300 + 185 * r * Math.cos(a), y: 150 + 62 * r * Math.sin(a) } }).sort((p, q) => p.y - q.y)
  return `<svg class="island" viewBox="0 0 600 260" role="img" aria-label="${t(`Your island: ${S.island.length} buildings`, `Adan: ${S.island.length} yapı`)}"><rect width="600" height="260" fill="${night ? '#0E2A44' : '#7CC4EE'}"/><path d="M0 60q38-9 75 0t75 0 75 0 75 0 75 0 75 0 75 0 75 0M0 215q38-9 75 0t75 0 75 0 75 0 75 0 75 0 75 0 75 0" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="2"/><ellipse cx="300" cy="158" rx="240" ry="90" fill="#F2DB9E"/><ellipse cx="300" cy="152" rx="216" ry="76" fill="${night ? '#3B8455' : '#5DB36A'}"/>${spots.map(p => `<svg x="${p.x - p.s / 2}" y="${p.y - p.s}" width="${p.s}" height="${p.s}" viewBox="0 0 24 24">${DRAW[p.k]}</svg>`).join('')}<svg x="470" y="172" width="34" height="34" viewBox="0 0 24 24">${CAT}</svg></svg>`
}

// ---- The panel under the menu bar
function panel() {
  const names = { idle: t('Ready', 'Hazır'), work: S.paused ? t('Paused', 'Duraklatıldı') : t('Work', 'Çalışma'), over: t('Time\'s up', 'Süre doldu'), break: t('Break', 'Mola') }, note = S.sessions.find(s => s.note && s.title === S.title), p = next(), trial = S.exp && !S.exp.len
  const music = `<div class="set">${select('music', t('Music', 'Müzik'), [['', t('Music off', 'Müzik kapalı')], ...Object.entries(TRACKS).map(([k, v]) => [k, v[0]])], { off: trial })}<small>${S.phase === 'work' && S.music ? TRACKS[S.music][1] : ''}</small></div>${seg('noise', t('Focus noise', 'Odak gürültüsü'), [['', t('Off', 'Kapalı')], ['white', t('White', 'Beyaz')], ['pink', t('Pink', 'Pembe')], ['brown', t('Brown', 'Kahverengi')]], trial)}${trial ? `<small>${S.music ? t('Experiment: today is a music day.', 'Deney: bugün müzikli gün.') : t('Experiment: today is a quiet day.', 'Deney: bugün sessiz gün.')}</small>` : ''}`
  return `<h2 id="pan-title" tabindex="-1">${names[S.phase]} <small>${S.phase === 'idle' ? S.round % 4 : S.round}/4</small></h2><div class="dial">${ring()}${S.phase === 'idle' ? '' : `<span class="what">${esc(S.phase === 'break' ? '' : S.title)}</span>`}</div>`
    + (S.phase === 'idle' ? `${note ? `<div class="card back small"><h3>${t('You stopped here', 'Kaldığın yer')}</h3><p>${esc(note.note)}</p></div>` : ''}
      ${p && !S.title ? b('startplan', `${t('Plan:', 'Plandan:')} ${esc(p.title)} · ${num(p.done)}/${p.est}`, { v: p.id }) : ''}
      <form data-f="go" class="stack">${field('title', t('What will you work on?', 'Ne üzerinde çalışacaksın?'), t('What will you work on?', 'Ne üzerinde çalışacaksın?'), { live: true })}${field('step', t('First concrete step', 'İlk somut adım'), t('First concrete step (e.g. open the PDF, read question 3)', 'İlk somut adım (ör. PDF\'i aç, 3. soruyu oku)'))}${S.title === tax ? `<small>${t('You left this before halfway the last three times. Try a first step that takes two minutes.', 'Bu işi son üç seferde yarıya gelmeden bıraktın. İki dakikada bitecek bir ilk adım yazmayı dene.')}</small>` : ''}${field('why', t('What is this for? The reminder shows it', 'Bunu ne için yapıyorsun? Hatırlatmada görürsün'), t('What is this for? The reminder shows it', 'Bunu ne için yapıyorsun? Hatırlatmada görürsün'))}
      <div class="set">${tagSelect('tag')}${note?.tag && S.tag !== note.tag ? b('set', t(`Use ${TAGS[note.tag][0]}`, `${TAGS[note.tag][0]} olsun`), { v: 'tag:' + note.tag }) : ''}</div><div class="set">${select('est', t('Time estimate', 'Süre tahmini'), [[0, t('Time estimate: none', 'Süre tahmini: yok')], ...[15, 25, 50, 75, 100].map(x => [x, t(`My estimate: ${x} min`, `Tahminim: ${x} dk`)])])}</div>${note ? `<small>${t('This usually takes 50 min in a day (last 6 days).', 'Bu iş bir günde genelde 50 dk sürüyor (son 6 gün).')} ${t('You usually guess 30 min.', 'Sen genelde 30 dk diyorsun.')}</small>` : ''}
      <div class="row go"><button class="m">${t('Start', 'Başlat')}</button>${b('five', t('Just 5 min', 'Sadece 5 dk'))}</div></form><div class="row">${b('wheel', t('Let the wheel pick', 'Çark seçsin'), { c: 'o s' })}${[chapter, tax].map(x => b('set', x, { c: 'o s', v: 'title:' + x })).join('')}</div>${music}` : '')
    + (S.phase === 'work' ? `${S.step ? `<p class="card small">↳ ${esc(S.step)}</p>` : ''}<div class="row go">${S.paused ? b('resume', t('Continue', 'Devam'), { c: 'm' }) : b('pause', t('Pause', 'Duraklat'))}${b('drift', `${t('I drifted', 'Dağıldım')} · ${S.drifts.length}`)}</div>
      <form data-f="mind">${field('mind', t('Something on your mind?', 'Aklına bir şey mi geldi?'), t('Something on your mind? (Enter)', 'Aklına geleni at… (Enter)'))}</form><label class="stack"><small>${t('Session notes', 'Seans notları')}</small><textarea id="notes" data-b="notes" rows="2">${esc(S.notes)}</textarea></label>
      <details${S.swap ? ' open' : ''}><summary data-a="swap">${t('Switch task', 'İşi değiştir')}</summary><form data-f="swap" class="add">${field('newtitle', t('Title', 'Başlık'), S.title)}${tagSelect('tag')}<button class="o">${t('Switch', 'Değiştir')}</button></form><small>${t('The time is split between tasks in the right proportion.', 'Süre, işler arasında doğru oranda bölünür.')}</small></details>${music}
      <div class="row">${b('finish', t('Finish and save', 'Bitir ve kaydet'), { c: 'l' })}${b('cancel', t('Cancel (don\'t save)', 'İptal (kaydetme)'), { c: 'l' })}</div>` : '')
    + (S.phase === 'over' ? `<div class="row go">${[5, 10, 15].map(x => b('extend', t(`+${x} min`, `+${x} dk`), { v: x })).join('')}</div>${b('finish', t('Take a break', 'Molaya geç'), { c: 'm rest' })}` : '')
    + (S.phase === 'break' ? `<div class="card small restful"><p>${S.idea}</p>${b('moved', S.moved ? t('Done', 'Yapıldı') : t('Done', 'Yaptım') + (S.game ? ' +3' : ''), { off: S.moved })}</div>${S.minds.length && S.panel !== 'note' ? `<div class="card small"><h3>${t('On your mind', 'Aklına gelenler')} (${S.minds.length})</h3>${thoughts(4)}</div>` : ''}${p ? `<p class="soft">${t('Up next:', 'Sıradaki:')} ${esc(p.title)}</p>` : ''}${b('skip', t('Skip the break', 'Molayı atla'))}` : '')
    + `<div class="row foot">${b('set', t('Mini timer', 'Mini sayaç'), { c: 'l', v: 'mini:' + !S.mini, on: S.mini })}${b('box', t('Write down a thought', 'Aklına geleni yaz'), { c: 'l' })}</div>`
}

// ---- The small windows that open by themselves
const windows = {
  resume: () => [t('2 minutes left, wrap up', '2 dakika kaldı, toparla'), t('Where are you? Next time you\'ll start right here.', 'Nerede kaldın? Bir dahaki sefere tam buradan başlarsın.'), `<form data-f="resume" class="stack">${field('resume', t('Where are you?', 'Nerede kaldın?'), t('e.g. question 3, part b, the derivative', 'ör. 3. sorunun b şıkkı, türev kısmı'))}<div class="row end2">${b('close', t('Skip', 'Geç'))}<button class="m">${t('Save', 'Kaydet')}</button></div></form>`],
  over: () => [t('Time\'s up', 'Süre doldu'), t('If you\'re in flow, keep going a little longer. If not, it\'s time for a break.', 'Akıştaysan biraz daha devam et; değilsen mola zamanı.'), `<div class="row end2">${[5, 10, 15].map(x => b('extend', t(`+${x} min`, `+${x} dk`), { v: x })).join('')}${b('finish', t('Take a break', 'Molaya geç'), { c: 'm rest' })}</div>`],
  mini5: () => [t('5 minutes done!', '5 dakika tamam!'), t('Starting is the hardest part, and you did it.', 'Başlamak en zor kısımdı, onu hallettin.'), `<div class="row end2">${b('finish', t('End session', 'Burada bitir'))}${b('extend', t('Continue as a full pomodoro', 'Tam pomodoroya devam'), { c: 'm', v: S.work - 5 })}</div>`],
  note: () => { const s = S.sessions.find(x => x.id === S.saved) || {}; return [t('What did you do?', 'Ne yaptın?'), t('One sentence is enough. It goes into your journal.', 'Bir cümle yeter. Günlüğüne yazılır.'), `<form data-f="note" class="stack"><input id="did" value="${esc(S.did ?? s.note ?? '')}" data-b="did" aria-label="${t('What did you do?', 'Ne yaptın?')}" maxlength="160" autocomplete="off"><div class="rate" role="group" aria-label="${t('How was your focus?', 'Odağın nasıldı?')}"><small>${t('How was your focus?', 'Odağın nasıldı?')}</small>${FOCUS.map((x, i) => b('rate', x, { c: 'o s', v: i + 1, on: S.rated === i + 1 })).join('')}</div>${S.minds.length ? `<div class="card small"><h3>${t('On your mind', 'Aklına gelenler')} (${S.minds.length})</h3>${thoughts(3)}</div>` : ''}${S.idea ? `<p class="soft">${t('In the break:', 'Molada:')} ${S.idea}</p>` : ''}<div class="row end2">${b('close', t('Skip', 'Geç'))}<button class="m">${t('Save', 'Kaydet')}</button></div></form>`] },
  away: () => [t('You were away for 17 min', '17 dk boştaydın'), t('You didn\'t touch the Mac, so I paused the timer. Should that time count as focus?', 'Bilgisayara dokunmadığın için sayacı durdurdum. Bu süre odak sayılsın mı?'), `<div class="row end2">${b('finish', t('End session', 'Pomodoroyu bitir'))}${b('count', t('Count it', 'Odak say'))}${b('uncount', t('Don\'t count, resume', 'Sayma, devam et'), { c: 'm' })}</div>`],
  check: () => [t('Are you focused right now?', 'Şu an odakta mısın?'), t('One click, then back to work. "How you work" comes from these answers.', 'Tek dokunuş, sonra işine dön. Çalışma profilin bu cevaplardan çıkar.'), `<div class="row end2">${b('focused', t('Yes', 'Evet'))}${b('unfocused', t('I drifted', 'Dağıldım'))}</div>`],
  drift: () => [t(`Interruption #${S.drifts.length}`, `Kesinti #${S.drifts.length}`), S.drifts.length > 2 ? t('Three drifts in ten minutes. A short break may do more than pushing on.', 'On dakikada üç kez dağıldın. Zorlamak yerine kısa bir mola iyi gelebilir.') : t('It happens. Come back whenever you\'re ready.', 'Olur böyle. Hazır olunca geri dön.'), `<h4>${t('What got in the way?', 'Ne böldü?')}</h4><div class="reasons">${Object.entries(REASONS).map(([k, x]) => b('reason', x, { v: k })).join('')}</div><div class="row end2">${b('undrift', t('Undo', 'Geri al'), { c: 'l' })}${S.drifts.length > 2 ? b('finish', t('Take a break', 'Molaya geç'), { c: 'm rest' }) : ''}</div>`],
  wheel: () => [S.spin ? t('Spinning…', 'Dönüyor…') : esc(S.won.title), S.spin ? '' : t('Picks one of your tasks at random when you can\'t decide', 'Karar veremiyorsan işlerinden birini rastgele seçer'), `<div class="wheel" style="--turn:${S.turn}deg" aria-hidden="true"></div><div class="row end2">${b('close', t('Cancel', 'Vazgeç'))}${b('startwon', t('Start', 'Başlat'), { c: 'm', off: S.spin })}</div>`],
  planned: () => [t('It\'s the time you planned.', 'Planladığın saat geldi.'), `${S.starts[0]?.time || ''} · ${esc(S.starts[0]?.title || chapter)}`, `<div class="row end2">${b('close', t('Not now', 'Şimdi değil'))}${b('startcue', t('Start', 'Başlat'), { c: 'm' })}</div>`]
}
function floats() {
  const w = windows[S.panel]?.()
  return (S.box ? `<form class="float box" data-f="box" role="dialog" aria-label="${t('Thought box', 'Düşünce kutusu')}"><svg viewBox="0 0 24 24" width="28" aria-hidden="true"><path d="M12 2a7 7 0 0 0-4 12.700V17h8v-2.300A7 7 0 0 0 12 2zM8.500 18.500h7V20h-7zM10 21h4v1h-4z" fill="#F5A35C"/></svg><div class="grow">${field('thought', t('What came to mind?', 'Aklına ne geldi?'), t('What came to mind?', 'Aklına ne geldi?'))}<small>${S.phase === 'work' ? t('Press Enter, keep working. It comes back when you finish.', 'Enter\'a bas, işine dön. Seans bitince karşına çıkar.') : t('Press Enter to keep it in the box.', 'Enter\'a bas, kutuda dursun.')}</small></div><button class="o s">${t('Keep it', 'Kutuya koy')}</button></form>` : '')
    + (w ? `<div class="float" role="dialog" aria-labelledby="float-title"><h2 id="float-title" tabindex="-1">${w[0]}</h2>${w[1] ? `<p class="soft">${w[1]}</p>` : ''}${w[2]}</div>` : '')
    + (S.mini && S.phase !== 'idle' ? `<div class="float mini"><div class="tiny">${ring(true)}</div><div class="grow">${S.remind ? `<b>${esc(S.why || S.title)}</b><small>${esc(S.step || S.title)}</small>` : `<b class="clk">${mmss(left())}</b><small>${esc(S.phase === 'break' ? names2() : S.title)}</small>`}</div>${S.remind ? b('unremind', t('Close', 'Kapat'), { c: 'l', aria: t('Close the reminder', 'Hatırlatmayı kapat') }) : S.phase === 'work' ? b('drift', t('I drifted', 'Dağıldım'), { c: 'l' }) : ''}</div>` : '')
    + (S.toast ? `<div class="float toast"><div class="grow"><b>${esc(S.toast.title)}</b>${S.toast.sub ? `<small>${esc(S.toast.sub)}</small>` : ''}</div></div>` : '')
}
const names2 = () => t('Break', 'Mola')

// ---- What the buttons do
const find = (list, v) => S[list].find(x => x.id === +v)
const markdown = () => [`# ${days(0, { weekday: 'long', day: 'numeric', month: 'long' })}`, S.review, ...S.plan.map(p => `- ${p.title}: ${num(p.done)}/${p.est}`), '', ...[...today()].reverse().map(s => `- ${clockTime(s.at)} ${s.title}, ${mins(s.min)}${s.note ? `: ${s.note}` : ''}`)].filter(x => x !== undefined).join('\n')
const copy = text => navigator.clipboard?.writeText(text).then(() => { say(t('Copied', 'Kopyalandı')); render() }, () => { say(t('Your browser didn\'t allow copying', 'Tarayıcın kopyalamaya izin vermedi')); render() })
const act = {
  view: v => { S.view = v; $('#view').scrollTop = 0 },
  set: v => { const i = v.indexOf(':'), k = v.slice(0, i), x = v.slice(i + 1); S[k] = x === 'true' ? true : x === 'false' ? false : x },
  pickup: () => begin(S.last.title, { tag: S.last.tag, step: S.last.text }),
  slept: () => { S.slept = true; S.hint = t('Your answer joins the Long view. It speaks up after 10 bad nights.', 'Cevabın Uzun dönem\'e katılır. 10 kötü geceden sonra bir şey söyler.') },
  offer: v => { S.offer = false; S.checks = v === '1' },
  startplan: v => fromPlan(find('plan', v)), starttask: v => { const k = find('tasks', v); begin(k.title, { tag: k.tag, item: k.id, step: k.subs.find(s => !s[1])?.[0] || '' }) },
  tickplan: v => { const p = find('plan', v); p.off = !p.off }, delplan: v => { S.plan = S.plan.filter(p => p.id !== +v) },
  moveplan: v => { const i = S.plan.findIndex(p => p.id === +v); S.plan.splice(i - 1, 0, S.plan.splice(i, 1)[0]) }, tomorrow: v => { const p = find('plan', v); act.delplan(v); say(t('Moved to tomorrow', 'Yarına taşındı'), p.title) },
  tickstart: v => { const x = find('starts', v); x.on = !x.on }, delstart: v => { S.starts = S.starts.filter(x => x.id !== +v) },
  ticktask: v => { const k = find('tasks', v); k.off = !k.off }, ticksub: v => { const [k, i] = v.split(':'), s = find('tasks', k).subs[i]; s[1] = !s[1] },
  settle: v => { const [how, i] = v.split(':'); settle(+i, how) }, delsession: v => { S.sessions = S.sessions.filter(s => s.id !== +v) },
  five: () => begin(S.title, { five: true }), pause, resume, drift, finish, cancel: idle, skip: idle, extend: v => extend(+v), swap: () => { S.swap = !S.swap },
  box: () => { S.box = true }, close: () => { S.panel = ''; S.did = undefined }, rate: v => { S.rated = +v }, moved: () => { S.moved = true; if (S.game) S.coins += 3 },
  count: () => { S.left = Math.max(0, S.left - 17 * 60); S.panel = ''; resume() }, uncount: () => { S.panel = ''; resume() },
  focused: () => { S.yes++; S.asks++; S.panel = '' }, unfocused: () => { S.asks++; drift() }, undrift: () => { S.drifts.pop(); S.panel = '' },
  reason: v => { S.drifts.at(-1)[1] = v; S.reasons[v] = (S.reasons[v] || 0) + 1; S.panel = ''; S.hint = t('Counted. It shows up in Statistics, under "How you work".', 'Yazıldı. İstatistik\'te, "Çalışma profilin" altında görünür.') },
  unremind: () => { S.remind = false },
  wheel: () => { const all = [...S.plan.filter(p => !p.off), { title: chapter, tag: 'thesis' }, { title: tax, tag: '' }]; S.won = pick(all); S.turn = 1440 + Math.floor(Math.random() * 360); S.spin = !matchMedia('(prefers-reduced-motion:reduce)').matches; S.panel = 'wheel'; if (S.spin) setTimeout(() => { S.spin = false; if (S.panel === 'wheel') render() }, 2200) },
  startwon: () => S.won.id ? fromPlan(S.won) : begin(S.won.title, { tag: S.won.tag }), startcue: () => begin(S.starts[0]?.title || chapter, { tag: S.starts[0]?.tag || '' }),
  expstart: () => { S.exp = { len: S.trykind === 'len', day: 0 }; if (!S.exp.len) { S.music = Math.random() < .5 ? 'lofi' : ''; S.noise = '' } }, expstop: () => { S.exp = null },
  expend: () => { const w = { len: S.exp.len }; S.wins = [w, ...S.wins.filter(x => x.len !== w.len)]; S.exp = null }, use15: () => { S.work = 15; say(t('Sessions are now 15 minutes', 'Seanslar artık 15 dakika')) },
  copyday: () => copy(markdown()), copymonth: () => copy($('#report').innerText),
  freeze: () => { S.coins -= 50; S.freeze++ }, goal: v => S.rewards.forEach(r => { r.goal = r.id === +v }), buy: v => { const r = find('rewards', v); S.coins -= r.cost; r.n++; say(t('Enjoy it!', 'Afiyet olsun!'), r.name) },
  noboss: () => { S.boss = null }, listen: v => { S.listen = S.listen === v ? '' : v },
  // The row above the app: things you'd otherwise wait for
  jump: v => {
    S.box = false
    if (v === 'game') { S.game = !S.game; S.view = S.game ? 'game' : 'today'; if (S.game) S.hint = t('The game is on. Finish a session and see what it adds.', 'Oyun açık. Bir seans bitir, ne eklediğini gör.'); return }
    if (v === 'planned') { if (S.phase !== 'idle') idle(); S.panel = 'planned'; S.hint = t('A start you planned: the app sends a notification, one click and you\'re in.', 'Planladığın bir başlangıç: uygulama bildirim gönderir, tek tıkla başlarsın.'); return }
    if (v === 'end' && S.phase === 'break') { S.end = now(); return }
    if (v === 'end' && S.phase === 'over') return
    needWork(); S.panel = ''
    if (v === 'two') { if (left() > 121) jumpTo(121); S.asked = false; S.five = false }
    if (v === 'end') { S.asked = true; jumpTo(0) }
    if (v === 'away') { if (left() < 20 * 60) { S.len = 25 * 60; S.end = now() + 22 * 6e4 } pause(); S.shift += 17 * 6e4; S.panel = 'away'; S.hint = t('After 5 minutes without keyboard or mouse the timer pauses itself, and asks when you return.', '5 dakika klavyeye ve fareye dokunmazsan sayaç kendini durdurur, dönünce sorar.') }
    if (v === 'check') { S.panel = 'check'; S.hint = t('Up to four of these a day, and only if you agree.', 'Günde en çok dört kez, o da yalnız izin verirsen.') }
    if (v === 'remind') { S.mini = true; S.remind = true; S.after[0]++; S.hint = t('No sound, no pop-up: the mini timer shows what the work is for. You wrote that sentence.', 'Ses yok, araya giren pencere yok: mini sayaç bu işi ne için yaptığını gösterir. Cümleyi sen yazdın.') }
  }
}
const take = k => { const v = (S[k] || '').trim(); if (v) S[k] = ''; return v }
const forms = {
  go: () => begin(S.title), mind: () => { const v = take('mind'); capture(v) }, box: () => { const v = take('thought'); S.box = false; capture(v) },
  swap: () => { S.title = take('newtitle') || S.title; S.swap = false },
  resume: () => { S.resume = S.resume.trim(); S.panel = ''; if (S.resume) { S.last = { text: S.resume, title: S.title, tag: S.tag, at: now() }; S.hint = t('Kept. Next time this sentence is above the Start button. Now jump to the end.', 'Yerini tuttum. Bir dahaki sefere bu cümle Başlat düğmesinin üstünde. Şimdi sona atla.') } },
  note: () => { const s = S.sessions.find(x => x.id === S.saved), v = S.did; if (s) { if (v !== undefined) s.note = v.trim(); s.rating = S.rated; if (s.note) S.last = { text: s.note, title: s.title, tag: s.tag, at: now() } } act.close(); S.hint = t('It\'s in History and Journal now. Look at Statistics to see how you work.', 'Artık Geçmiş ve Günlük\'te. Nasıl çalıştığını İstatistik\'te görürsün.') },
  plan: () => { const v = take('newplan'); if (v) S.plan.push({ id: ++id, title: v, tag: S.newtag, done: 0, est: +S.newest }) }, start: () => { const v = take('newstart'); if (v) S.starts.push({ id: ++id, time: S.newtime, title: v, tag: '', on: true, days: +S.newdays }) },
  manual: () => { const v = take('newpast'), m = +S.newmin; if (v) S.sessions.unshift({ id: ++id, day: 0, title: v, tag: S.newtag, at: now() - m * 6e4, min: m, share: Math.round(m / 25 * 10) / 10, drifts: [], note: '', manual: true }) },
  task: () => { const v = take('newtask'); if (v) S.tasks.unshift({ id: ++id, title: v, tag: S.newtag, done: 0, est: 4, subs: [] }) }, sub: k => { const v = take('sub' + k); if (v) find('tasks', k).subs.push([v, false]) },
  boss: () => { const v = take('newboss'); if (v) S.boss = { name: v, target: TAGS[S.newtag][0], hp: 500, max: 500 } }, reward: () => { const v = take('newreward'); if (v) S.rewards.push({ id: ++id, name: v, cost: +S.newcost, n: 0 }) }
}
Object.assign(S, { newtag: '', newest: 2, newtime: '16:00', newdays: 0, newmin: 25, newcost: 50, trykind: 'sound' })

// ---- Drawing
const root = $('#demo'), lum = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(c => c <= .03928 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4).reduce((n, c, i) => n + c * [.2126, .7152, .0722][i], 0)
function render(focus) {
  const f = document.activeElement, key = f && root.contains(f) ? f.id ? '#' + CSS.escape(f.id) : f.dataset.a ? `[data-a="${f.dataset.a}"]${f.dataset.v ? `[data-v="${CSS.escape(f.dataset.v)}"]` : ''}` : '' : '', sel = f?.selectionStart, had = root.contains(f)
  const [, w, r] = THEMES[S.theme], ink = c => (lum(c) + .05) / .0619 > 1.05 / (lum(c) + .05) ? '#14201B' : '#fff'
  root.style.cssText = `--w:${w};--onw:${ink(w)};--r:${r};--onr:${ink(r)}`
  $('#nav').innerHTML = NAV().map(([k, n]) => `<button type="button" data-a="view" data-v="${k}"${S.view === k ? ' aria-current="page"' : ''}>${n}</button>`).join('')
  $('#page-title').textContent = NAV().find(n => n[0] === S.view)?.[1]
  $('#view').innerHTML = pages[S.view](); $('#pan').innerHTML = panel(); $('#floats').innerHTML = floats()
  if ($('#hint').textContent !== S.hint) $('#hint').textContent = S.hint
  $('[data-v="game"][data-a="jump"]').textContent = S.game ? t('Turn off the game', 'Oyunu kapat') : t('Turn on the game', 'Oyunu aç')
  const to = focus ? $(focus) : key && $(key) || had && $('#pan-title')
  if (to && to !== document.activeElement) { to.focus({ preventScroll: true }); if (sel != null && !focus) try { to.setSelectionRange(sel, sel) } catch {} }
  sound(); tick()
}
const opened = () => S.box ? '#thought' : S.panel === 'resume' ? '#resume' : S.panel ? '#float-title' : ''
function run(fn, v) { const was = opened(); fn(v); tick(); const is = opened(); render(is !== was ? is || '#pan-title' : '') }
document.addEventListener('click', e => { const x = e.target.closest('[data-a]'); if (!x || x.disabled) return; if (x.tagName === 'SUMMARY') e.preventDefault(); run(act[x.dataset.a], x.dataset.v) })
root.addEventListener('input', e => { const k = e.target.dataset.b; if (!k) return; const v = e.target.type === 'checkbox' ? e.target.checked : e.target.value; S[k] = ['work', 'rest', 'est'].includes(k) ? +v : v; if ('live' in e.target.dataset) { if (k === 'game' && !v && ['game', 'rewards'].includes(S.view)) S.view = 'today'; render() } })
root.addEventListener('submit', e => { e.preventDefault(); const [k, v] = e.target.dataset.f.split(':'); run(forms[k], v) })
document.addEventListener('keydown', e => {
  if (e.code === 'Space' && e.shiftKey && e.altKey) { e.preventDefault(); run(act.box) }
  if (e.key === 'Escape' && (S.box || S.panel)) run(() => { if (S.box) S.box = false; else if (S.panel === 'away') act.uncount(); else act.close() })
})
S.hint = t('Press Continue or Start, the way you would on your Mac.', 'Mac\'indeymiş gibi Devam et ya da Başlat\'a bas.')
root.hidden = false; render(); setInterval(tick, 250)
