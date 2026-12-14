const $ = id => document.getElementById(id);
let selected = null, draft = new Set();
let pool = defaults, count = 5, duration = 60, deck = [], index = -1, running = false, left = 0, end = 0, resume = false;
try {
    const s = JSON.parse(localStorage.getItem('upBGK27'));
    if (s && Array.isArray(s.pool) && s.pool.every(x => typeof x === 'string') && s.count >= 1 && s.count <= s.pool.length && [30, 45, 60, 90, 120].includes(s.duration))
        ({ pool, count, duration } = s);
}
catch { }
try {
    const s = JSON.parse(localStorage.getItem('upBGK27'));
    // İlk sürümde 10 soru vardı. Eski ayarlara yeni soruları ekle.
    if (s && !s.version)
        pool = [...new Set([...pool, ...defaults.slice(10)])];
    if (Array.isArray(s?.selected) && s.selected.length && s.selected.every(q => pool.includes(q)))
        selected = s.selected;
}
catch { }
const arrow = '<svg viewBox="0 0 24 24"><path d="M3 12h17m-7-7 7 7-7 7"/></svg>';

function active() { return index >= 0 && index < deck.length; }
// Sayaç arka planda da geçen süreyi hesaba katar.

function tick() {
    if (!active())
        return;
    if (running)
        left = Math.max(0, end - performance.now());
    if (!left)
        running = false;
    let s = Math.ceil(left / 1000);
    $('timer').textContent = [Math.floor(s / 60), s % 60].map(n => String(n).padStart(2, '0')).join(':');
    $('timer').classList.toggle('urgent', s <= 10);
    $('line').style.width = Math.min(100, left / (duration * 10)) + '%';
    $('pause').title = running ? 'Duraklat' : left ? 'Devam et' : 'Süreyi yeniden başlat';
    $('pause').setAttribute('aria-label', $('pause').title);
    let icon = running ? 'Ⅱ' : left ? '▶' : '↻';
    if ($('pause').textContent !== icon)
        $('pause').textContent = icon;
    $('tag').textContent = 'Soru ' + (index + 1) + ' / ' + deck.length + (left ? '' : '  •  Süre doldu');
}

function toggle() { if (running) {
    tick();
    running = false;
}
else {
    if (!left)
        left = duration * 1000;
    end = performance.now() + left;
    running = true;
} tick(); }

function render() {
    running = false;
    let game = active(), first = index < 0;
    $('controls').hidden = !game;
    $('info').hidden = game;
    $('start').hidden = game;
    $('body').className = first ? 'intro' : '';
    $('progress').replaceChildren();
    $('line').style.width = '0';
    $('subtitle').textContent = '';
    $('question').style.fontSize = '';
    if (game) {
        $('question').textContent = deck[index];
        if (deck[index].length > 70)
            $('question').style.fontSize = 'clamp(26px,min(4.3vw,7.5vh),65px)';
        $('back').disabled = index === 0;
        $('next').innerHTML = (index === deck.length - 1 ? 'Bitir' : 'Sonraki soru') + arrow;
        deck.forEach((_, i) => { let mark = document.createElement('i'); if (i <= index)
            mark.className = 'lit'; $('progress').append(mark); });
        left = duration * 1000;
        toggle();
    }
    else {
        $('tag').textContent = first ? 'BGK ’27  /  Tanışma oyunu' : 'Tur tamamlandı';
        $('question').innerHTML = first ? 'Let’s Connect<em>!</em>' : 'Yeni insanlar, yeni ortak noktalar!';
        $('subtitle').textContent = first ? 'Bir soru, bir sürü hikâye. Hadi tanışalım!' : 'Birlikte keşfettiğimiz için teşekkürler.';
        $('start').innerHTML = (first ? 'İlk soruyu çek' : 'Yeniden oyna') + arrow;
        document.querySelector('.meta').innerHTML = '<b>' + (selected ? selected.length + ' seçili' : count + ' rastgele') + ' soru</b> &nbsp; • &nbsp; Her soru ' + duration + ' saniye';
    }
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches)
        $('body').animate([{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }], { duration: 280 });
}
$('start').onclick = () => { deck = (selected || pool).slice(); for (let i = deck.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
} deck = deck.slice(0, selected ? selected.length : count); index = 0; render(); };
$('next').onclick = () => { if (active()) {
    index++;
    render();
} };
$('back').onclick = () => { if (active() && index > 0) {
    index--;
    render();
} };
$('pause').onclick = toggle;
$('extra').onclick = () => { tick(); if (!left) {
    left = 15000;
    toggle();
}
else {
    left += 15000;
    end += 15000;
    tick();
} };
$('full').onclick = async () => { try {
    if (document.fullscreenElement)
        await document.exitFullscreen();
    else
        await document.documentElement.requestFullscreen();
}
catch {
    alert('Tam ekran için F11 tuşunu kullanabilirsin.');
} };
// Ayarlar kaydedilene kadar değişiklikleri taslakta tut.

function questions() { return [...new Set($('pool').value.split(/\r?\n/).map(x => x.trim()).filter(Boolean))]; }

function options(n) { let size = questions().length; $('count').replaceChildren(); for (let i = 1; i <= size; i++)
    $('count').add(new Option(i, i)); $('count').value = Math.min(n || 1, size); }
let manual = false;

function summary() {
    const n = manual ? draft.size : Number($('count').value), secs = n * Number($('duration').value);
    $('total').textContent = draft.size + ' / ' + questions().length + ' soru seçildi';
    $('estimate').textContent = n ? ('Toplam ' + Math.floor(secs / 60) + ' dk ' + (secs % 60 ? secs % 60 + ' sn ' : '') + ' · Sorular karışık sırayla gelir.') : 'En az bir soru seç.';
    $('save').disabled = !n;
}

function list() {
    const term = $('search').value.trim().toLocaleLowerCase('tr');
    $('list').replaceChildren();
    for (const q of questions()) {
        if (!q.toLocaleLowerCase('tr').includes(term))
            continue;
        const label = document.createElement('label'), box = document.createElement('input');
        box.type = 'checkbox';
        box.checked = draft.has(q);
        box.onchange = () => { if (box.checked)
            draft.add(q);
        else
            draft.delete(q); summary(); };
        label.append(box, q);
        $('list').append(label);
    }
    if (!$('list').children.length)
        $('list').textContent = 'Eşleşen soru yok.';
    $('list').scrollTop = 0;
    summary();
}

function mode(m) {
    manual = m;
    $('picker').hidden = !m;
    $('amount').hidden = m;
    $('manual').setAttribute('aria-pressed', m);
    $('random').setAttribute('aria-pressed', !m);
    list();
}
$('manual').onclick = () => mode(true);
$('random').onclick = () => mode(false);
$('search').oninput = list;
$('clear').onclick = () => { draft.clear(); list(); };
$('duration').onchange = $('count').onchange = summary;

function fill(p, n, d, sel) {
    $('pool').value = p.join('\n');
    options(n);
    $('duration').value = d;
    $('warn').textContent = '';
    $('search').value = '';
    $('editor').open = false;
    draft = new Set(sel || []);
    mode(!!sel);
}
$('pool').oninput = () => { options(Number($('count').value)); draft = new Set([...draft].filter(q => questions().includes(q))); list(); };
$('settings').onclick = () => { resume = running; if (running)
    toggle(); fill(pool, count, duration, selected); $('save').textContent = active() ? 'Kaydet ve başa dön' : 'Kaydet'; $('modal').showModal(); };
$('reset').onclick = () => fill(defaults, 5, 60);
$('cancel').onclick = () => $('modal').close();
$('modal').onclose = () => { if (resume && active() && left)
    toggle(); };
$('form').onsubmit = e => {
    e.preventDefault();
    let p = questions();
    if (!p.length || p.some(x => x.length > 180) || p.length > 50) {
        $('warn').textContent = '1–50 soru gir. Her soru en fazla 180 karakter olabilir.';
        return;
    }
    selected = manual ? [...draft] : null;
    pool = p;
    count = Number($('count').value);
    duration = Number($('duration').value);
    try {
        localStorage.setItem('upBGK27', JSON.stringify({ pool, count, duration, selected, version: 2 }));
    }
    catch { }
    resume = false;
    $('modal').close();
    index = -1;
    render();
};
document.onkeydown = e => {
    if ($('modal').open || e.altKey || e.ctrlKey || e.metaKey || e.repeat)
        return;
    if (e.key === 'ArrowRight')
        (active() ? $('next') : $('start')).click();
    if (e.key === 'ArrowLeft' && active())
        $('back').click();
    if (e.code === 'Space' && active() && !e.target.closest('button')) {
        e.preventDefault();
        toggle();
    }
};
setInterval(() => { if (running)
    tick(); }, 100);
render();
