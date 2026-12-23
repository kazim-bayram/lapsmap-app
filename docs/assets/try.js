// The timer in the hero. Everything stays in this browser.
const $ = (id) => document.getElementById(id);
const box = $('try'), words = box.dataset, KEY = 'lapsmap', title = document.title, hint = $('kept').textContent;
let memory = null, timer;
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)); } catch { return memory; } };
const save = (v) => { memory = v; try { v ? localStorage.setItem(KEY, JSON.stringify(v)) : localStorage.removeItem(KEY); } catch {} };

function show(id, focus) {
  for (const p of ['ask', 'run', 'stop', 'back']) $(p).hidden = p !== id;
  clearInterval(timer);
  document.title = title;
  if (focus) $(focus).focus();
}

function ago(t) {
  const min = Math.round((Date.now() - t) / 60000), f = new Intl.RelativeTimeFormat(document.documentElement.lang, { numeric: 'auto' });
  if (min < 1) return words.now;
  if (min < 60) return f.format(-min, 'minute');
  return min < 1440 ? f.format(-Math.round(min / 60), 'hour') : f.format(-Math.round(min / 1440), 'day');
}

// The box for thoughts that pop up while you work. They wait until the timer stops.
function kept() {
  const n = load().thoughts?.length;
  $('kept').textContent = n ? words.kept.replace('{n}', n) : hint;
}

function minds() {
  const s = load(), all = s.thoughts ?? [], open = all.filter((t) => !t.end);
  $('minds').hidden = !all.length;
  $('minds').querySelector('ul').replaceChildren(...open.map((t) => {
    const li = document.createElement('li'), text = document.createElement('span');
    text.textContent = t.text;
    li.append(text, ...['done', 'drop'].map((end) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'plain'; b.textContent = words[end];
      b.setAttribute('aria-label', `${words[end]}: ${t.text}`);
      b.onclick = () => { t.end = end; save(s); minds(); ($('minds').querySelector('button') ?? $('again')).focus(); };
      return b;
    }));
    return li;
  }));
  $('sum').textContent = all.length && !open.length
    ? words.sum.replace('{n}', all.filter((t) => t.end === 'drop').length).replace('{m}', all.length) : '';
}

function run(focus) {
  const s = load();
  $('run-task').textContent = s.task;
  kept();
  show('run', focus && 'early');
  const tick = () => {
    const left = Math.ceil((s.end - Date.now()) / 1000);
    if (left <= 0) return stop(true);
    const t = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;
    $('clock').textContent = t;
    document.title = `${t} ${s.task}`;
  };
  timer = setInterval(tick, 250);
  tick();
}

function stop(focus) {
  save({ ...load(), end: 0 });
  $('stop-task').textContent = load().task;
  $('note').value = '';
  show('stop', focus && 'note');
  document.title = words.over;
}

function back(saved) {
  const s = load();
  $('back-task').textContent = `${s.task}, ${ago(s.at)}`;
  $('said').textContent = s.note;
  $('close').hidden = !saved;
  minds();
  show('back', saved && 'again');
}

const start = (task, thoughts = []) => { save({ task, thoughts, end: Date.now() + 5 * 60000 }); run(true); };
$('ask').addEventListener('submit', (e) => { e.preventDefault(); const t = $('task').value.trim(); t ? start(t) : $('task').focus(); });
$('early').addEventListener('click', () => stop(true));
$('stop').addEventListener('submit', (e) => {
  e.preventDefault();
  const note = $('note').value.trim();
  if (!note) return $('note').focus();
  save({ ...load(), note, at: Date.now() });
  back(true);
});
$('again').addEventListener('click', () => start(load().task, load().thoughts?.filter((t) => !t.end)));
$('think').addEventListener('submit', (e) => {
  e.preventDefault();
  const text = $('mind').value.trim(), s = load();
  if (text) { save({ ...s, thoughts: [...(s.thoughts ?? []), { text }] }); $('mind').value = ''; kept(); }
  $('mind').focus();
});
$('clear').addEventListener('click', () => { save(null); $('task').value = ''; show('ask', 'task'); });

const s = load();
if (s?.note) back(false); else if (s?.end > Date.now()) run(false); else if (s?.task) stop(false);
