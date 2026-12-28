/* 老安 AI chat box, LAT Academy · by 老安 Ian. Add to a page with: <script src="chat/laoan-ai.js" defer></script>
   No account, no key, no cost. Answers live in kb.json next to this file. */
(() => {
if (document.getElementById('laoan-ai')) return;
const BASE = document.currentScript.src.replace(/[^/]*$/, '');
const CSS = ":host{all:initial;color-scheme:inherit;--c:light-dark(#fffdf9,#1d2322);--ink:light-dark(#2b2f2d,#eceae5);--soft:light-dark(#5f6963,#a9b2ad);--line:light-dark(#e2ddd6,#35403c);--bot:light-dark(#eef0eb,#28302e);--teal:#3f4c47;--me:#55655e;--acc:#a65f4e;color:var(--ink);font:16px/1.5 Outfit,\"Noto Sans SC\",system-ui,sans-serif}\n*{box-sizing:border-box;min-width:0}[hidden]{display:none!important}\nbutton{font:inherit;color:inherit;cursor:pointer}p{margin:0}\n:focus-visible{outline:3px solid #d9b27a;outline-offset:2px}\n.fab{position:fixed;right:max(16px,env(safe-area-inset-right));bottom:max(16px,env(safe-area-inset-bottom));z-index:8;width:62px;height:62px;padding:0;border:3px solid #fff;border-radius:50%;background:#e9d9cc;box-shadow:0 6px 20px rgba(30,40,36,.3);transition:transform .15s,translate .2s;translate:0 var(--lift,0px)}\n.fab:hover{transform:scale(1.06)}.fab svg,.av svg{display:block;width:100%;height:100%}\n.tease{translate:0 var(--lift,0px);position:fixed;right:max(88px,calc(env(safe-area-inset-right) + 88px));bottom:max(24px,env(safe-area-inset-bottom));z-index:8;display:flex;align-items:center;max-width:min(270px,calc(100vw - 104px));background:var(--c);border:1px solid var(--line);border-radius:14px 14px 4px 14px;box-shadow:0 6px 20px rgba(30,40,36,.18)}\n.tease button{background:none;border:0;min-height:44px}.tt{padding:8px 4px 8px 14px;text-align:start;font-size:15px;line-height:1.35}.tx{width:40px;flex:none;font-size:20px;color:var(--soft)}\n.panel{position:fixed;right:max(16px,env(safe-area-inset-right));bottom:calc(max(16px,env(safe-area-inset-bottom)) + 74px);z-index:12;display:flex;flex-direction:column;width:390px;max-width:calc(100vw - 32px);height:min(620px,calc(100vh - 180px));background:var(--c);border:1px solid var(--line);border-radius:18px;overflow:hidden;box-shadow:0 18px 50px rgba(20,28,25,.32)}\nheader{display:flex;align-items:center;gap:10px;padding:10px 8px 10px 14px;background:var(--teal);color:#fff;flex:none}\nheader>div{flex:1}header b{display:block;font-size:17px;line-height:1.2}header small{display:block;font-size:13px;line-height:1.3;opacity:.85}.av{width:42px;height:42px;flex:none}\n.subs{background:none;border:1px solid rgba(255,255,255,.5);border-radius:99px;padding:0 12px;min-height:36px;font-size:14px;white-space:nowrap}.x{background:none;border:0;width:44px;height:44px;font-size:26px;line-height:1;flex:none}\n.log{flex:1;overflow-y:auto;overscroll-behavior:contain;padding:14px;display:flex;flex-direction:column;gap:12px}\n.m{max-width:92%;border-radius:14px;padding:10px 13px;overflow-wrap:anywhere;flex:none}\n.bot{align-self:flex-start;background:var(--bot);border-end-start-radius:4px;display:flex;flex-direction:column;align-items:flex-start;gap:9px}.pre{white-space:pre-line}\n.me{align-self:flex-end;background:var(--me);color:#fff;border-end-end-radius:4px}\n.tag{font-size:13px;color:var(--soft)}.th{border-inline-start:3px solid var(--acc);padding-inline-start:10px}.k{font-size:14px;color:var(--soft);margin-bottom:6px}\n.chips{display:flex;flex-wrap:wrap;gap:7px}.chips button{min-height:40px;padding:6px 13px;border:1px solid light-dark(#b9c2bb,#4c5a54);border-radius:12px;background:var(--c);font-size:15px;line-height:1.3;text-align:start}.chips button:hover{border-color:var(--acc)}\n.wab{display:inline-flex;align-items:center;min-height:44px;padding:0 18px;border-radius:99px;background:var(--acc);color:#fff;font-weight:600;text-decoration:none}\n.still,.src{color:inherit;font-size:14.5px;text-underline-offset:3px;padding-block:4px}\nform{display:flex;gap:8px;padding:10px 12px 6px;border-top:1px solid var(--line);flex:none}\ninput{flex:1;height:46px;border:1px solid light-dark(#b9c2bb,#4c5a54);border-radius:99px;padding:0 16px;font:inherit;font-size:16px;background:transparent;color:inherit}input::placeholder{color:var(--soft);opacity:1}\nform button{width:46px;height:46px;flex:none;border:0;border-radius:50%;background:var(--acc);color:#fff;display:grid;place-items:center}form svg{width:20px;height:20px}\n.note{font-size:13px;line-height:1.35;color:var(--soft);padding:0 16px 10px;flex:none}\n@media(max-width:600px){.fab{width:56px;height:56px}.tease{right:80px;bottom:max(20px,env(safe-area-inset-bottom))}\n:host(.on) .fab{display:none}\n.panel{inset-inline:8px;right:8px;width:auto;max-width:none;bottom:calc(8px + max(var(--kb,0px),env(safe-area-inset-bottom)));height:min(640px,calc(var(--vh,100vh) - 84px))}}\n@media(prefers-reduced-motion:reduce){.fab{transition:none}}\n\n.nq{font-weight:700}\n.chips .mo{border-style:dashed;color:var(--soft)}\n.gs{display:flex;flex-direction:column;gap:12px}\n";
const FACE = "<svg aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><circle cx=\"50\" cy=\"50\" r=\"50\" fill=\"#e9d9cc\"/><clipPath id=\"lc\"><circle cx=\"50\" cy=\"50\" r=\"50\"/></clipPath><g clip-path=\"url(#lc)\"><path d=\"M12 104c0-17 13-25 27-27h22c14 2 27 10 27 27z\" fill=\"#5f7686\"/><path d=\"M39 76l11 13 11-13-3-6H42z\" fill=\"#fffdf9\"/><path d=\"M47 84h6l2 5-3 15h-4l-3-15z\" fill=\"#2f4256\"/><path d=\"M39 76l-6 4 11 15 6-6zM61 76l6 4-11 15-6-6z\" fill=\"#4c6170\"/><path d=\"M42 64h16v9c0 4-4 7-8 7s-8-3-8-7z\" fill=\"#e6bd9f\"/><ellipse cx=\"24.5\" cy=\"50\" rx=\"4.5\" ry=\"6\" fill=\"#eec7aa\"/><ellipse cx=\"75.5\" cy=\"50\" rx=\"4.5\" ry=\"6\" fill=\"#eec7aa\"/><path d=\"M25 42c0-17 11-25 25-25s25 8 25 25v7c0 14-11 25-25 25S25 63 25 49z\" fill=\"#f4d3ba\"/><path d=\"M24 47c-4-13-2-25 6-31 7-8 20-11 31-7 12 1 19 13 15.500 38-1.500-6-3-10-5.500-13-1-4-4-8-8-10-7 5-17 8-28 8-5 3-8 8-11 15z\" fill=\"#2b2624\"/><path d=\"M35 25c8-2 20-4 27-12-3 9-13 14-27 12zM31 20c6-6 13-8 20-8-7 2-14 5-20 8z\" fill=\"#4a403c\"/><path d=\"M31 41.500c3-2.600 8-2.800 11-1M58 40.500c3-1.800 8-1.600 11 1\" stroke=\"#2b2624\" stroke-width=\"2.600\" stroke-linecap=\"round\" fill=\"none\"/><circle cx=\"37\" cy=\"51\" r=\"9.500\" fill=\"#fff\" fill-opacity=\".18\" stroke=\"#221e1c\" stroke-width=\"2.600\"/><circle cx=\"63\" cy=\"51\" r=\"9.500\" fill=\"#fff\" fill-opacity=\".18\" stroke=\"#221e1c\" stroke-width=\"2.600\"/><path d=\"M46.500 50c2-2 5-2 7 0M27.500 49.500l-3-1M72.500 49.500l3-1\" stroke=\"#221e1c\" stroke-width=\"2.600\" stroke-linecap=\"round\" fill=\"none\"/><g class=\"eyes\"><circle cx=\"37.500\" cy=\"51.500\" r=\"3.400\" fill=\"#221e1c\"/><circle cx=\"62.500\" cy=\"51.500\" r=\"3.400\" fill=\"#221e1c\"/><circle cx=\"38.600\" cy=\"50.300\" r=\"1\" fill=\"#fff\"/><circle cx=\"63.600\" cy=\"50.300\" r=\"1\" fill=\"#fff\"/></g><path d=\"M50 54v4c0 1.500-2 1.500-2.500 1.200\" stroke=\"#d9a583\" stroke-width=\"1.800\" stroke-linecap=\"round\" fill=\"none\"/><ellipse cx=\"32\" cy=\"62\" rx=\"4\" ry=\"2.300\" fill=\"#eea58f\" opacity=\".5\"/><ellipse cx=\"68\" cy=\"62\" rx=\"4\" ry=\"2.300\" fill=\"#eea58f\" opacity=\".5\"/><path d=\"M43 64.500c4 4.500 10 4.500 14 0\" stroke=\"#9c4b3f\" stroke-width=\"2.400\" stroke-linecap=\"round\" fill=\"none\"/></g></svg>", FACE2 = FACE.replace(/lc(?=[")])/g, 'lc2');
const SEND = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M5 12h14M13 6l6 6-6 6\"/></svg>";
/* 老安 AI answer engine: matches a question to the prepared answers. Runs in the page, sends nothing anywhere. */
function makeEngine(KB, T2S, GLOSS) {
  const simp = s => s.replace(/[\u3400-\u9fff]/g, c => T2S[c] || c);
  /* chemistry symbols and a few short names count only in their proper capitals: Mg is magnesium, UM is a university */
  const SYM = { MR: 'marginal revenue', Mg: 'magnesium', Al: 'aluminium', Na: 'sodium', Cl: 'chlorine', Cr: 'chromium', Cu: 'copper', Zn: 'zinc', Fe: 'iron', Ba: 'barium', Ca: 'calcium', Br: 'bromine', Li: 'lithium', Si: 'silicon', Ag: 'silver', Pb: 'lead', Mn: 'manganese', Ni: 'nickel', Co: 'cobalt', Be: 'beryllium', Sr: 'strontium', Rb: 'rubidium', Ar: 'argon', Ne: 'neon', Ti: 'titanium', UM: 'universiti malaya', SIT: 'singapore institute of technology', NP: 'ngee ann polytechnic', SP: 'singapore polytechnic', TP: 'temasek polytechnic', RP: 'republic polytechnic', NYP: 'nanyang polytechnic' };
  const pre = s => String(s).normalize('NFKC').replace(/(?<![A-Za-z0-9])([A-Z][A-Za-z]{1,2})(?=[0-9]*[+\-⁺⁻−]|(?![A-Za-z0-9]))/g, (m, a) => Object.hasOwn(SYM, a) ? ' ' + SYM[a] + ' ' : m);
  const norm = s => simp(String(s).normalize('NFKC').toLowerCase()).replace(/[’‘]/g, "'").replace(/\s+/g, ' ').trim();
  const STOP = new Set('a an the is are was were be been do does did what whats how why when which who where can could should would will i me my you your we to of in on for and or it its this that these those please help explain tell about with from as at by if not so mean means meaning difference between define definition describe give need know understand question vs than have has get got there their they any some use used find work out calculate happen happens one same say biology chemistry physics maths math mathematics accounting economics business igcse level subject student students question questions solve look'.split(' '));
  const ZSTOP = /请问|什么是|是什么|什么|怎么样|怎么|怎样|如何|为什么|为何|哪里|哪个|哪些|多少|可以|能不能|帮我|解释|一下|老师|我想问|想问|有什么|不一样|一不一样|一样吗|不同|区别|分别|差别|差在|差很多|怎么分|搞混|的|了|吗|呢|啊|吧|和|与|跟|是|有|会|要|我|你|在/g;
  const SYN = { temp: 'temperature', eq: 'equation', formulae: 'equation', formulas: 'equation', formula: 'equation', calc: 'calculate', diff: 'difference' };
  const stem = w => { w = SYN[w] || w; if (w.length < 5 || w === 'meaning') return w; w = w.replace(/ies$/, 'y').replace(/sses$/, 'ss').replace(/([^su])s$/, '$1'); if (w.length > 6) w = w.replace(/(ing|ed)$/, ''); return w.length > 4 ? w.replace(/e$/, '') : w; };
  const toks = s => {
    s = norm(s); const out = [];
    for (const w of s.match(/[a-z][a-z0-9'+-]*|[0-9]{4}/g) || []) if (!STOP.has(w) && w.length > 1) out.push(stem(w));
    for (const z of s.replace(ZSTOP, ' ').match(/[\u3400-\u9fff]+/g) || []) { if (z.length === 1) out.push(z); for (let i = 0; i < z.length - 1; i++) out.push(z.slice(i, i + 2)); }
    return [...new Set(out)];
  };
  /* concepts: every subject term, with its English and Chinese names, becomes one id, so 有丝分裂 matches mitosis */
  const Z = /[\u3400-\u9fff]/, words = s => s.match(/[a-z0-9]+|[α-ω]/g) || [], ek = s => words(s).map(w => w.length < 4 ? w : stem(w)).join(' ');
  const EN = new Map(), ZH = new Map(), own = new Map(); let nc = 0, zmax = 2;
  const add = (term, id) => {
    const t = norm(term); if (!t) return;
    if (Z.test(t)) { const m = /^[\u3400-\u9fff0-9a-z]+$/.test(t) ? t : t.replace(/[^\u3400-\u9fff0-9a-z]/g, ''); if (!ZH.has(m)) ZH.set(m, id); zmax = Math.max(zmax, m.length); }
    else { const k = ek(t); if ((k.length > 1 || /[α-ω]/.test(k)) && !STOP.has(k) && !EN.has(k)) EN.set(k, id); }
  };
  (GLOSS || []).forEach(l => { const id = nc++; l.split(',').forEach(x => add(x, id)); });
  /* one university = one concept, whatever a student calls it */
  const INST = new Map(), GEN = [1, 2, 3, 11, 12, 21, 22, 30, 31, 32];
  KB.forEach(s => { if (s.id === 'uni') s.t.forEach(t => { if (!GEN.includes(t.n)) { const id = nc++; t.k.forEach(x => add(x, id)); INST.set(id, t); } }); });
  KB.forEach(s => s.t.forEach(t => [...t.k, ...t.en.split(/, | and |: /), ...t.zh.split(/、|与|：/)].forEach(x => { const m = norm(x); if (!(Z.test(m) ? ZH.has(m) : EN.has(ek(m)))) add(x, nc++); })));
  /* lookups that stop early, so 1000+ answers index quickly on a phone */
  const trie = new Map(), first = new Map();
  ZH.forEach((id, t) => { let n = trie; for (const c of t) { let m = n.get(c); if (!m) n.set(c, m = new Map()); n = m; } n.id = id; });
  EN.forEach((id, t) => { const w = t.split(' '); first.set(w[0], Math.max(first.get(w[0]) || 0, w.length)); });
  const memo = new Map(), st = w => { let x = memo.get(w); if (x === undefined) memo.set(w, x = w.length < 4 ? w : stem(w)); return x; };
  /* ids: the longest terms, in order; every: also the shorter terms inside them; rest: the words left over */
  function terms(raw) {
    const s = norm(pre(raw)), ids = new Map(), every = new Set(), cut = [];
    const ws = [...s.matchAll(/[a-z0-9]+|[α-ω]/g)], ks = ws.map(m => st(m[0]));
    for (let i = 0, free = 0; i < ws.length; i++) {
      let best = 0, bid; const mx = first.get(ks[i]); if (!mx) continue;
      let k = ks[i]; for (let n = 1; n <= mx && i + n <= ws.length; n++) {
        if (n > 1) { if (/[\u3400-\u9fff.;:?!]/.test(s.slice(ws[i + n - 2].index, ws[i + n - 1].index))) break; k += ' ' + ks[i + n - 1]; }
        const id = EN.get(k); if (id !== undefined) { every.add(id); best = n; bid = id; }
      }
      if (best && i >= free) { ids.set(bid, Math.max(ids.get(bid) || 0, best * 3)); cut.push([ws[i].index, ws[i + best - 1].index + ws[i + best - 1][0].length]); free = i + best; }
    }
    for (let i = 0, free = 0; i < s.length; i++) {
      let n = trie, best = 0, bid; for (let e = i; e < s.length && (n = n.get(s[e])); e++) if (n.id !== undefined) { best = e - i + 1; bid = n.id; if (best > 1) every.add(bid); }
      if (best && i >= free) { ids.set(bid, Math.max(ids.get(bid) || 0, best)); every.add(bid); cut.push([i, i + best]); free = i + best; }
    }
    let rest = s; if (cut.length) { cut.sort((a, b) => a[0] - b[0]); rest = ''; let p = 0; for (const [a, b] of cut) { if (a > p) rest += s.slice(p, a) + ' '; p = Math.max(p, b); } rest += s.slice(p); }
    return { ids, every, get rest() { return toks(rest); } };
  }
  const WHY = /\bwhy\b|为什么|为何|how come|reason|原因/, CMP = /differen|compare|\bvs\b|versus|distinguish|\bsame\b|区别|区分|不同|分别|差别|差在|怎么分|一样|搞混|不一样|还是/, CALC = /calculat|work out|\bfind\b|how many|how much|怎么算|怎么求|多少|几倍|几个|计算/;
  const intent = s => [WHY, CMP, CALC].map(r => r.test(s));
  const topics = [], qas = [], same = new Map();
  KB.forEach(s => s.t.forEach(t => {
    const T = { s, t }; topics.push(T);
    T.title = terms(t.en + ' ; ' + t.zh).every; T.head = new Set(T.title); t.k.forEach(k => terms(k).every.forEach(c => T.head.add(c)));
    T.full = new Set([...t.k, ...t.en.split(/, | and |: /), ...t.zh.split(/、|与|和|：/)].map(k => EN.get(ek(norm(k))) ?? ZH.get(norm(k))).filter(x => x !== undefined)); T.lead = new Set([...terms(t.en).ids.keys(), ...terms(t.zh).ids.keys()]); T.ids = new Set(T.head); terms(t.te + ' ; ' + t.tz).every.forEach(c => T.ids.add(c));
    t.q.forEach(q => {
      const a = { T, q, i: intent(norm(q.qe + ' ' + q.qz)) };
      const form = (e, z) => { const x = terms(e), y = terms(z); return { l: [x.rest, y.rest], core: new Set([...x.ids.keys(), ...y.ids.keys()]), qc: new Set([...x.every, ...y.every]) }; };
      a.v = [form(q.qe, q.qz), ...(q.k || []).map(x => Z.test(x) ? form('', x) : form(x, ''))]; // the question, plus other ways students ask it
      [q.qe, q.qz, ...(q.k || [])].forEach(x => { const n = norm(x); same.set(n, [...new Set([...(same.get(n) || []), a])]); }); a.ac = terms(q.ae + ' ; ' + q.az).every; a.all = new Set([...a.v.flatMap(v => [...v.l[0], ...v.l[1]]), ...toks(q.ae + ' ' + q.az)]); qas.push(a);
    });
  }));
  const df = {}, cf = {}; qas.forEach(a => { new Set(a.v.flatMap(v => [...v.l[0], ...v.l[1]])).forEach(w => df[w] = (df[w] || 0) + 1); new Set([...a.v.flatMap(v => [...v.qc]), ...a.ac]).forEach(c => cf[c] = (cf[c] || 0) + 1); });
  const N = qas.length, idf = w => Math.log(1 + N / (df[w] || .5)), ci = c => Math.log(1 + N / ((cf[c] || .5) + 2));
  const sum = (it, f) => { let t = 0; for (const x of it) t += f(x); return t; };
  const ALC = EN.get('a level');
  /* ranking: every word, term and character pair of a question, in both languages, weighed by how rare it is */
  const FILL = /请问|想问|什么|怎么|怎样|如何|为何|哪里|哪个|哪些|哪种|多少|可以|能不能|可不可以|是不是|要不要|有没有|帮我|解释|一下|老师|不一样|区别|差别|差在|搞混|搞不懂|不懂|不明白|老是|一直|可是|但是|不过|然后|到底|其实|应该|需要|这种|那种|这个|那个|这题|怎|咩|嘅|點|点样|唔|的|了|吗|嗎|呢|啊|吧|和|与|跟|同|是|有|会|要|我|你|在|就|才|都|也|很|把|被|用|去|来|做/g;
  const feats = raw => {
    const o = new Set(), s = pre(raw), n = norm(s); terms(raw).every.forEach(c => c !== ALC && o.add(c));
    for (const w of n.match(/[a-z][a-z0-9'+-]*|[0-9]{4}/g) || []) if (!STOP.has(w) && w.length > 1) o.add('e' + stem(w));
    for (const z of n.replace(FILL, ' ').match(/[\u3400-\u9fff]+/g) || []) for (let i = 0; i < z.length - 1; i++) o.add(z.slice(i, i + 2));
    return o;
  };
  let DOC = null;
  const index = () => {
    const nq = new Map(), th = new Map(); topics.forEach(T => { const m = new Map(), ad = (x, w) => feats(x).forEach(f => m.set(f, Math.max(m.get(f) || 0, w))); ad(T.t.te + ' ; ' + T.t.tz, .4); ad(T.t.k.join(' ; ') + ' ; ' + T.t.en + ' ; ' + T.t.zh, 1); th.set(T, m); });
    const D = qas.map(a => { const m = new Map(th.get(a.T)), ad = (x, w) => feats(x).forEach(f => m.set(f, Math.max(m.get(f) || 0, w))); ad(a.q.ae + ' ; ' + a.q.az, 1); [...(a.q.k || []), a.q.qe + ' ; ' + a.q.qz].forEach(x => ad(x, 3)); m.forEach((_, f) => nq.set(f, (nq.get(f) || 0) + 1)); return { a, m }; });
    const w = f => Math.log(1 + D.length / ((nq.get(f) || .3) + .5)) * (nq.has(f) || Z.test(f) === false ? 1 : .5);
    let av = 0; D.forEach(d => { d.l = 0; d.m.forEach((v, f) => d.l += (v >= 3 ? 1 : .15) * w(f)); av += d.l / D.length; }); D.forEach(d => d.l = .6 + .5 * d.l / av);
    return DOC = { D, w };
  };
  function rank(raw, bias) {
    const { D, w } = DOC || index(), f = [...feats(raw)].map(x => [x, w(x)]), tot = sum(f, x => x[1]) || 1;
    return D.map(d => { let s = 0, q = 0, h = 0, n = 0; for (const [x, i] of f) { const v = d.m.get(x); if (v) { s += i * v / (v + d.l) * 1.6; n++; if (v >= 3) { q += i; h++; } } } s *= bias(d.a.T); return { a: d.a, s, c: s / tot, cq: q / tot, h, n }; }).sort((x, y) => y.s - x.s);
  }
  const allw = new Set(qas.flatMap(a => [...a.all]).concat(topics.flatMap(T => toks(T.t.te + ' ' + T.t.tz))));
  const NAMES = [['addm', /add(itional)?\.? ?math|附加数学|0606|4037/], ['math', /math|数学|0580/], ['uni', /^(升学|大学|留学|申请大学|university|universities|uni|college|study abroad|apply to university)$/], ['bio', /biology|\bbio\b|生物|0610/], ['chem', /chemistry|\bchem\b|化学|0620/], ['phys', /physics|物理|0625/], ['econ', /economics|\becon\b|经济学|^经济$|2281/], ['acc', /accounting|\baccounts\b|会计|7707|0452/], ['bus', /^business$|business studies|igcse business|o level business|商科|^商业$|商业(科|这科)|7081/], ['fle', /first language|第一语言|0500/], ['esl', /second language|\besl\b|第二语言|051[01]/]];
  const PLACE = [/singapore|新加坡|狮城|\bsg\b/, /australia|\baus\b|澳洲|澳大利亚|\b(sydney|melbourne|brisbane|perth|canberra|adelaide)\b|悉尼|雪梨|墨尔本|布里斯班/, /malaysia|马来西亚|大马/, /hong ?kong|\bhk\b|香港/], at = n => Math.ceil(n / 10);
  const ASPECT = [/deadline|\bclos(e|es|ing)\b|\bdue\b|last (day|date)|cut.?off date|\bwhen\b|application (date|period)|\bdates?\b|截止|什么时候|几时|何时|几月|申请(时间|日期)|开放申请/, /how (do|can|to|should|does)\b.*\bappl|application (process|steps?)|\bapply online|(怎么|怎样|如何|点样)(去)?申请|申请(流程|步骤|方法|方式)/, /application fee|申请费/, /tuition|\bfees?\b(?<!application fee)|\bcosts?\b|how much|expensive|学费|多少钱|费用|很贵|贵吗/, /ielts|toefl|english|雅思|托福|英语|英文/, /\buec\b|统考|独中/, /\bstpm\b/, /\ba[ -]?levels?\b/, /\bib\b|international baccalaureate|国际文凭/, /polytechnic|\bpoly\b|理工学院/, /gaokao|高考/, /hkdse|\bdse\b|文凭试/, /scholarship|奖学金/, /hostel|accommodation|dorm|住宿|宿舍/, /visa|student'?s? pass|签证|准证/];
  const COURSES = [/medicin|medical|\bmbbs\b|doctor|医/, /\blaw\b|法律|法学/, /engineer|工程/, /nurs|护理/, /computer|computing|\bcs\b|计算机|电脑|资讯/, /business|commerce|商科|商学/, /account|会计/, /econom|经济/, /pharmac|药剂|药学/, /dent|牙/, /architect|建筑/, /psycholog|心理/, /(?<!computer )scien(?!ce and tech)|理科/, /\barts\b|文科|文学院/, /finance|banking|金融|银行/], COURSE = new RegExp(COURSES.map(r => r.source).join('|'), 'g');
  const AL = /\ba[ -]?levels?\b|\bas[ -]levels?\b|高级水准|高中/, ADV = /^a(bio|chem|phys|math|econ|acc|bus)$/, base = id => ADV.test(id) ? id.slice(1) : id;
  function ask(raw, subject) {
    const q = norm(raw), named = (NAMES.find(n => n[1].test(q)) || [])[0];
    if (/^(hi|hello|hey|yo|你好|您好|嗨|哈啰|哈喽|在吗|早安|good (morning|afternoon|evening))[\s!！.。~]*$/.test(q)) return { kind: 'hi' };
    if (/^(ok|okay|thanks?|thank you|thx|谢谢|感谢|好的|明白了)[\s!！.。~]*(you|you so much|a lot|啦|了)?[\s!！.。~]*$/.test(q)) return { kind: 'thanks' };
    if (/who are you|(are you|you are|you're) (a |an )?(real|human|robot|bot|ai|ian)|你是谁|你是(真人|机器人|老安|ai)|真人吗/.test(q)) return { kind: 'who' };
    if (/kill myself|suicid|want to die|hurt myself|self.?harm|自杀|想死|不想活|自残|伤害自己/.test(q)) return { kind: 'care' };
    const al = AL.test(q) && named !== 'uni' && KB.find(s => s.id === 'a' + named) ? 'a' + named : named;
    if (/^(how (do|can|to|should)\b.*\bwrite|(怎么|怎样|如何)写|(英文|英语)?作文怎么写).{0,24}(essay|composition|作文|文章)?[?？]?$/.test(q) && /essay|composition|作文/.test(q) && toks(q.replace(/essays?|composition|write|english|good|better|英文|英语|作文|写/g, ' ')).length === 0) return { kind: 'choose', opts: [['fle', 6], ['fle', 7], ['esl', 4]].map(([s, n]) => topics.find(T => T.s.id === s && T.t.n === n)) };
    const at1 = PLACE.findIndex(p => p.test(q)) + 1;
    if (at1 && /living (cost|expense)|cost of living|living in|生活费|租房|rent/.test(q)) return { kind: 'none' };
    const r = find(raw, q, subject || al);
    if (at1 && r.kind === 'none' && /visa|student'?s? pass|签证|准证/.test(q)) return { kind: 'topic', T: topics.find(x => x.s.id === 'uni' && x.t.n === [2, 12, 22, 32][at1 - 1]) };
    if (named && !subject && r.kind === 'none' && toks(raw).length <= 4) return { kind: 'subject', s: KB.find(s => s.id === al) };
    return r;
  }
  const HI = .5, GAP = 1.2, LO = .35, MIN = 8;
  function find(raw, q, subject) {
    const twins = (same.get(q) || []), exact = twins.find(a => a.T.s.id === subject) || twins[0];
    if (!subject && new Set(twins.map(a => base(a.T.s.id))).size > 1) return { kind: 'choose', opts: twins.map(a => a.T) };
    if (exact) return { kind: 'answer', T: exact.T, q: exact.q };
    const own = T => /^(lat|exam)$/.test(T.s.id);
    const X = terms(raw), ql = X.rest, inst = /tuition grant|学费津贴|助学金|\bbond\b|三年合约|\biang\b|\bupu\b|留(在|下|港).*(工作|找工|做工)|stay.*work|打工|part.?time/.test(q) ? [] : [...terms(pre(raw).replace(/(怎么|怎麼|怎样|怎樣|如何)?申[请請](去)?/g, ' ')).ids.keys()].filter(c => INST.has(c)), place = PLACE.findIndex(p => p.test(q)) + 1,
      qc = [...X.ids.keys()].filter(c => (X.ids.get(c) > 1 || ql.length < 4) && (c !== ALC || inst.length)), qi = intent(q), nums = /\d/.test(q.replace(/\b(20\d\d|0[4-9]\d\d|0?51[01])\b/g, ''));
    if (!inst.length && !place && (/\b(oxford|oxbridge|harvard|yale|stanford|princeton|mit|ucla|ucl|lse|ntnu|nccu|imperial college|king'?s college|warwick|durham|manchester|edinburgh|glasgow|toronto|mcgill|ubc|tsinghua|peking university|tu ?delft|eth zurich|waseda|kyushu|caltech|berkeley|ivy league|ucas)\b|cambridge (uni|college|interview)|牛津|哈佛|剑桥大学|剑桥的大学|麻省|斯坦福|耶鲁|台大|台湾大学|清华|北大|北京大学|政大|成大|东大|东京大学|早稻田|帝国理工|伦敦大学/.test(q) || /大学|\buni(versity|versities)?\b|留学/.test(q) && /\buk\b|\busa?\b|england|britain|taiwan|japan|canada|new zealand|korea|germany|英国|美国|台湾|日本|加拿大|新西兰|韩国|德国|中国/.test(q) && !/中国(学生|人)|台湾(学生|人)/.test(q))) return { kind: 'none', d: null };
    const uniq = /大学|升学|留学|universit|\buni\b|ielts|雅思|visa|签证/.test(q);
    // one university named: go by what is asked about it (dates, fees, English, which exam)
    if (inst.length === 1) {
      const T = topics.find(x => x.t === INST.get(inst[0])), has = (r, x) => r.test(x), sees = x => ASPECT.map(r => has(r, x)), want = sees(q), qt = a => norm(a.qe + ' ' + a.qz);
      const course = (q.match(COURSE) || []).map(m => COURSES.findIndex(r => r.test(m))), fits = a => course.every(i => COURSES[i].test(norm(a.qe + a.qz + a.ae + a.az)));
      if (want.some(Boolean)) {
        const rank = f => T.t.q.map(a => { const g = sees(f(a)); return { a, hit: want.filter((v, i) => v && g[i]).length, more: g.filter((v, i) => v && !want[i]).length, fit: fits(a) }; }).filter(x => x.hit).sort((x, y) => y.hit - x.hit || y.fit - x.fit || x.more - y.more)[0];
        const m = rank(qt); if (m) return { kind: m.hit === want.filter(Boolean).length && m.fit ? 'answer' : 'near', T, q: m.a };
        const n = rank(a => norm(a.ae + ' ' + a.az)); return n ? { kind: 'near', T, q: n.a } : { kind: 'theory', T };
      }
      if (/requirement|entry|\benter\b|get in(to)?\b|grade|result|score|admission|qualif|要求|成绩|几分|分数|录取|入学|条件|门槛|考进|怎么进/.test(q) && !course.length) return { kind: 'topic', T };
    }
    const Wc = sum(qc, ci), Wl = sum(ql, idf), zq = Z.test(q) ? 1 : 0;
    const adv = AL.test(q) || ADV.test(subject || '');
    const sub = T => own(T) ? 1 : T.s.id === 'uni' ? (subject === 'uni' ? 1.12 : inst.length ? 1.2 : uniq || place ? 1 : .6) * (inst.length ? (inst.some(c => INST.get(c) === T.t) ? 1 : .3) : place && at(T.t.n) !== place ? .3 : 1) : (subject ? (base(T.s.id) === base(subject) ? 1.12 : .88) : 1) * (ADV.test(T.s.id) ? (adv ? 1.1 : .94) : (adv ? .94 : 1)) * (inst.length ? .5 : 1);
    const one = (a, v) => {
      const covQ = Wc ? sum(qc, c => v.qc.has(c) ? ci(c) : 0) / Wc : 0, cov = Wc ? sum(qc, c => v.qc.has(c) || a.ac.has(c) ? ci(c) : a.T.head.has(c) ? .7 * ci(c) : 0) / Wc : 0;
      const rec = v.core.size ? sum(v.core, c => X.ids.has(c) ? ci(c) : 0) / (sum(v.core, ci) || 1) : 0;
      const V = v.l[zq], lx = Wl && V.length ? sum(ql, w => V.includes(w) ? idf(w) ** 2 : 0) / (Math.sqrt(sum(ql, w => idf(w) ** 2)) * Math.sqrt(sum(V, w => idf(w) ** 2))) : 0;
      const la = Wl ? sum(ql, w => a.all.has(w) ? idf(w) : 0) / Wl : 0;
      const it = qi.some((x, i) => x && a.i[i]) ? .08 : qi.some(Boolean) && a.i.some(Boolean) ? -.06 : 0;
      const con = Wc ? .55 * covQ + .15 * cov + .3 * rec : 0;
      const w = Wc ? (Wl ? .72 : .95) : 0, s = (w * con + (1 - w) * Math.min(1, lx * .8 + la * .35) + it) * sub(a.T);
      return { a, s, cov, covQ, rec, lx, la };
    };
    const qs = qas.map(a => a.v.map(v => one(a, v)).reduce((x, y) => y.s > x.s ? y : x)).sort((x, y) => y.s - x.s);
    const b = qs[0], rival = b && qs.find(x => base(x.a.T.s.id) !== base(b.a.T.s.id) && x.s > b.s * .95 && x.covQ >= .9);
    const prove = /\bprove|证明/.test(q);
    // same words but a different kind of question, or most of the question unrecognised: not a real answer
    const digits = s => (s.match(/\d+/g) || []), qd = digits(q), sums = x => { const d = digits(x.a.q.qe); return nums && (d.length ? !d.every(n => qd.includes(n)) : /[a-z]\s*[\^²³]|[=+]/.test(q) && x.la < .5); }; // a sum with other numbers is not this sum
    const loose = x => prove && !/\bprove|证明/.test(norm(x.a.q.qe + x.a.q.qz)) || sums(x) && qc.length < 2 || x.rec < .34 && x.lx < .2 && x.covQ < 1.1 && x.a.v[0].core.size > 2 || ql.length > 0 && x.lx < .12 && (x.la < .3 && qc.length === 1 && !(qi[0] && x.a.i[0] && ql.length < 4) && !(ql.length < 2 && qi.some((v, i) => v && x.a.i[i])) || (qi[1] && !x.a.i[1]) || (qi[0] && !x.a.i[0] && x.rec < .6));
    const stray = x => qc.length === 1 && ql.length > 2 && !(qi.some((v, i) => v && x.a.i[i]) && ql.length < 4) && x.lx < .1 && x.la < .15; // one shared word, nothing else in common
    const len = ql.length, alien = ql.filter(w => !allw.has(w)).length / Math.max(1, len), wantsDef = /^(what('s| is| are| does)|define|meaning of)\b|什么是|是什么|意思|定义/.test(q);
    const ts = !Wc ? [] : topics.map(T => ({ T, h: sum(qc, c => T.head.has(c) ? ci(c) : 0) / Wc, v: sum(qc, c => T.ids.has(c) ? ci(c) : 0) / Wc, n: sum(qc, c => T.title.has(c) ? ci(c) : 0) / Wc })).map(x => ({ ...x, s: (.6 * x.h + .2 * x.v + .2 * x.n) * sub(x.T) })).sort((x, y) => y.s - x.s);
    // about university in general: ask which one
    if (uniq && !inst.length && !place && qc.length && b && [b.a.T, ts[0] && ts[0].T].some(T => T && T.s.id === 'uni')) return { kind: 'subject', s: KB.find(x => x.id === 'uni'), d: b };
    // a bare term, or "what is X": the topic's own summary, unless a prepared answer defines X
    if (ts.length && qc.length === 1) { // one bare term: the topic that owns it, the basic level first
      const c = qc[0], own1 = x => (x.T.full.has(c) ? .3 : 0) + (x.T.lead.has(c) ? .15 : 0) + (!adv && !ADV.test(x.T.s.id) ? x.T.full.has(c) ? .3 : .1 : 0);
      ts.forEach(x => { x.s1 = x.h >= .99 ? x.s + own1(x) * sub(x.T) : x.s - 1; }); if (ts.some(x => x.s1 > .3)) ts.sort((x, y) => y.s1 - x.s1);
    }
    const t = ts[0];
    if (t && t.h >= .99 && qc.length === 1 && !qi.some(Boolean) && !nums && len <= (wantsDef ? 1 : 0)) {
      const def = qs.find(x => x.a.v[0].core.has(qc[0]) && x.covQ >= .99 && x.rec >= .99 && x.s > .6 && /what (is|are|does)\b.*\b(mean)?|什么是|是什么|意思/.test(norm(x.a.q.qe + ' ' + x.a.q.qz)) && !x.a.i.some(Boolean) && !x.a.v[0].l[0].length);
      if (def && def.a.T.s === t.T.s) return { kind: 'answer', T: def.a.T, q: def.a.q, d: def };
      const ss = [...new Map(ts.filter(x => (x.s1 ?? x.s) >= (t.s1 ?? t.s) * .97).map(x => [base(x.T.s.id), x.T]).reverse()).values()].reverse().filter((T, i, o) => o.length > 1);
      if (ss.length && !subject) return { kind: 'choose', opts: ss.slice(0, 4) };
      return { kind: 'topic', T: t.T, d: b };
    }
    // a question about "a university" that depends on which one: let them pick
    const pick = x => x.a.T.s.id === 'uni' && !inst.length && !(place && GEN.includes(x.a.T.t.n));
    const R = rank(raw, T => own(T) ? .85 : T.s.id === 'uni' ? sub(T) : (ADV.test(T.s.id) ? (adv ? 1.12 : .97) : (adv ? .9 : 1)) * (subject && base(T.s.id) === base(subject) ? 1.08 : 1)), r0 = R[0], r1 = R[1];
    if (r0 && own(r0.a.T) && r0.c >= .4 && r0.h && t && own(t.T) && t.h >= .6 && !uniq) return r0.cq >= .4 && r0.s >= r1.s * 1.12 ? { kind: 'answer', T: r0.a.T, q: r0.a.q, d: r0 } : { kind: 'topic', T: r0.a.T, d: b };
    if (!inst.length && /\blat\b|老安|你们/.test(q) && /how much|price|fees?\b|cost|charge|学费|收费|价钱|价格|多少钱|费用/.test(q)) return { kind: 'topic', T: topics.find(x => x.s.id === 'lat' && x.t.n === 2), d: b };
    if (!inst.length && !/考试|exam/.test(q) && /你们.{0,6}(教|上课|开课|课程|老师|小组|报名)|报名|试听|试课|trial (class|lesson)|老安是谁|\blat\b.{0,4}(在哪|是什么)|(how|want) (do i |can i )?(to )?(join|enrol|enroll|sign up)|where is lat\b/.test(q)) { const T = topics.find(x => x.s.id === 'lat' && x.t.n === 1); return R.length && r0.a.T === T && r0.cq >= .5 ? { kind: 'answer', T, q: r0.a.q, d: r0 } : { kind: 'topic', T, d: b }; }
    if (b && pick(b) && b.s >= .5) return { kind: 'subject', s: b.a.T.s, d: b };
    if (prove && !(b && /\bprove|证明/.test(norm(b.a.q.qe + b.a.q.qz)))) return { kind: 'none', d: b };
    // rank all prepared questions: clearly the same one, answer; unsure, show the closest and let the student choose; else say so
    if (!r0 || !r0.s) return { kind: 'none', d: b };
    const gap = r0.s / (r1.s || .01), other = sums({ a: r0.a, la: 0 }), d = { ...b, c: r0.c, cq: r0.cq, h: r0.h, n: r0.n, rs: r0.s, gap };
    // the wording and the subject terms agree with one prepared question
    if (b && Wc && b.cov >= .66 && b.covQ >= .5 && b.s >= .62 && !loose(b) && !(nums && ql.length > 2 && b.lx < .3) && R.slice(0, 3).some(x => x.a === b.a) && !(rival && !subject && b.lx < .5)) return { kind: 'answer', T: b.a.T, q: b.a.q, d };
    const lower = !adv && ADV.test(r0.a.T.s.id) && R.find(x => !ADV.test(x.a.T.s.id)), odd = r0.n < 4 && qi[2] && !r0.a.i[2]; // a basic question must not open an A Level answer, nor "how do I calculate" an answer that explains
    if (r0.c >= HI && r0.cq >= .35 && r0.h > 1 && r0.s >= 11 && (gap >= GAP || gap >= 1.1 && r0.c >= .7) && !(lower && lower.s > r0.s * .8) && !odd) return { kind: other ? 'near' : 'answer', T: r0.a.T, q: r0.a.q, d };
    if (r0.c >= LO && r0.s >= MIN && (r0.h > 1 || r0.h && r0.n > 2 || r0.n > 3)) { const o = R.slice(0, 4).filter((x, i) => i < 1 || x.s >= r0.s * .6), near2 = o.filter(x => base(x.a.T.s.id) === base(r0.a.T.s.id)).length; if (r0.c >= .5 || near2 > 1 && r0.cq >= .25 || near2 > 2) { const same = o.length > 1 && o[0].a.T === o[1].a.T && !own(r0.a.T); return { kind: 'maybe', T: r0.a.T, opts: o.filter(x => !same || base(x.a.T.s.id) === base(r0.a.T.s.id)).map(x => ({ s: x.a.T.s, t: x.a.T.t, q: x.a.q })), same, d }; } }
    // nothing close, but the topic is plain: its theory
    if (t && !prove && !own(t.T) && (t.v >= .75 && t.h >= .5 && (qc.length > 1 || t.h > .99 && (len <= 2 && (zq || !alien) || len <= 3 && alien < .34)) || t.h >= .5 && t.n >= .4 && qc.length > 1) && !(len > 2 && alien > .5)) return t.T.s.id === 'uni' && !inst.length && !place ? { kind: 'subject', s: t.T.s, d: b } : { kind: 'theory', T: t.T, d: b };
    return { kind: 'none', d: b };
  }
  return { ask, norm, topics, KB };
}

const WA = '60167500010', root = document.documentElement;
const lang = () => root.dataset.l === 'zh' ? 'zh' : 'en';
const TX = {
  en: { sub: 'Automatic assistant · LAT Academy', open: 'Ask 老安 AI a question', close: 'Close chat', ph: 'Type your question…', send: 'Send', subs: 'Subjects', log: 'Chat with 老安 AI', tease: 'Stuck on a question? Ask 老安 AI',
    hi: "Hi! I'm 老安 AI, LAT Academy's automatic assistant. I answer from prepared IGCSE, O Level and A Level questions and university entry pages, so I'm not 老安 in person.\n\nPick a subject, or just type your question.",
    again: 'Pick a subject, or just type your question.', pick: s => `${s}: which topic? You can also type your question.`, back: 'Here is the theory behind it:', maybe: "I don't have exactly this question. Did you mean one of these?", noq: 'None of these? Send us your question on WhatsApp.', which: 'That word comes up in more than one subject. Which one do you mean?',
    theory: "I don't have a ready answer to that exact question. Here is the theory behind it:", bg: "I don't have a ready answer to that exact question. Here is some background:", near: "I don't have a ready answer to that exact question. This is the closest one I have:", more: 'For more detail, ask us directly on WhatsApp.', still: 'Still not clear? Ask us on WhatsApp', wa: 'Ask on WhatsApp', rel: 'You might also want to ask:', all: n => `Show ${n} more`, wait: 'Getting the answers ready…',
    none: "I don't recognise that topic, so I won't guess. Send it to us on WhatsApp and we'll look at it, or pick a subject.", src: 'Source: Cambridge International', off: (d, y) => `Official page, checked ${d}${y === 'not stated' ? '' : ' · ' + y}`, sure: 'Requirements, fees and dates change every year. Check the official page again before you apply.', past: 'A date in this answer has already passed. Check the official page for the next intake.',
    uni: 'Which university or place? If yours is not here, ask us on WhatsApp.', gO: 'IGCSE and O Level', gA: 'A Level', gU: 'University and more', places: ['Singapore', 'Australia', 'Malaysia', 'Hong Kong'], thanks: "You're welcome. Good luck with your revision!",
    who: "I'm an automatic assistant, not a person. My answers were prepared by LAT Academy. To talk to a person, use WhatsApp.",
    care: "I'm really sorry you're feeling this way. I'm only an automatic assistant, so please tell someone now: an adult you trust, or your local emergency number if you may be in danger. You deserve real support.",
    err: "The answers didn't load. Please check your connection and try again, or ask us on WhatsApp.", note: 'Your question stays on this page until you press WhatsApp. Check important answers with your teacher.', msg: (q, s) => `Hi LAT Academy! I asked 老安 AI on your website${s ? ` (${s})` : ''}: "${q}" Can you explain more?` },
  zh: { sub: 'LAT Academy 自动小助手', open: '问老安 AI', close: '关闭聊天', ph: '输入你的问题…', send: '发送', subs: '选科目', log: '和老安 AI 聊天', tease: '有题目不会？问老安 AI',
    hi: '你好！我是老安 AI，LAT Academy 的自动小助手。我用准备好的 IGCSE、O Level、A Level 和大学升学资料回答，不是老安本人。\n\n选一科，或直接输入问题。',
    again: '选一科，或直接输入问题。', pick: s => `${s}：想问哪个题目？也可以直接打字。`, back: '先讲背后的理论：', maybe: '这一题我没有完全一样的答案。你想问的是不是这几题？', noq: '都不是的话，把你的问题用 WhatsApp 发给我们。', which: '这个词好几科都有，你问的是哪一科？',
    theory: '这一题我没有现成的答案，先讲背后的理论：', bg: '这一题我没有现成的答案，先给你一点背景：', near: '这一题我没有现成的答案，先看最接近的这一题：', more: '想知道更多详情，直接 WhatsApp 问我们。', still: '还是不懂？WhatsApp 问我们', wa: 'WhatsApp 问我们', rel: '你可能也想问：', all: n => `再看 ${n} 题`, wait: '正在准备答案…',
    none: '我认不出这个题目，不想乱猜。把问题用 WhatsApp 发给我们，我们帮你看；或先选一科。', src: '来源：Cambridge International', off: (d, y) => `官网资料，${d} 查${y === 'not stated' ? '' : ' · ' + y}`, sure: '入学要求、学费和日期每年都会变，申请前请再看一次官网。', past: '这个答案里有日期已经过了，下一次的日期请看官网。',
    uni: '你想问哪一间大学或哪个地区？这里没有的，可以用 WhatsApp 问我们。', gO: 'IGCSE 和 O Level', gA: 'A Level', gU: '升学和其他', places: ['新加坡', '澳大利亚', '马来西亚', '香港'], thanks: '不客气，复习加油！',
    who: '我是自动小助手，不是真人。答案由 LAT Academy 事先准备。想和真人聊，请用 WhatsApp。',
    care: '听到你这样，我很难过。我只是自动小助手，请现在就告诉一个你信任的大人；如果有危险，请马上打当地的紧急电话。你值得有人好好陪你。',
    err: '答案没有加载成功。请检查网络再试一次，或用 WhatsApp 问我们。', note: '你打的问题只留在这个页面，按了 WhatsApp 才会发给我们。重要的答案请再和老师确认。', msg: (q, s) => `Hi LAT Academy！我在网站上问了老安 AI${s ? `（${s}）` : ''}：“${q}”，想请你们再解释一下。` }
};
/* on phones, leave room under the footer so the round button never covers the last line */
const room = document.createElement('style'); room.textContent = '@media(max-width:600px){footer{padding-bottom:88px!important}}'; document.head.appendChild(room);
const host = document.createElement('div'); host.id = 'laoan-ai'; document.body.appendChild(host);
const R = host.attachShadow({ mode: 'open' });
R.innerHTML = `<style>${CSS}</style>
<div class="tease" hidden><button type="button" class="tt"></button><button type="button" class="tx" aria-label="×">×</button></div>
<button type="button" class="fab" aria-expanded="false" aria-controls="panel">${FACE}</button>
<section class="panel" id="panel" role="dialog" aria-modal="false" hidden>
  <header><span class="av">${FACE2}</span><div><b>老安 AI</b><small class="sub"></small></div><button type="button" class="subs"></button><button type="button" class="x">×</button></header>
  <div class="log" role="log" aria-live="polite" tabindex="0"></div>
  <form><input id="laoan-q" type="text" maxlength="300" autocomplete="off" enterkeyhint="send"><button type="submit">${SEND}</button></form>
  <p class="note"></p>
</section>`;
const $ = s => R.querySelector(s), fab = $('.fab'), panel = $('.panel'), log = $('.log'), inp = $('input'), tease = $('.tease');
let E = null, L = lang(), subj = null, started = false, loading = null;
const name = s => L === 'zh' ? s.zh : s.en;
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
const waURL = t => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
const label = () => { const T = TX[lang()]; fab.setAttribute('aria-label', T.open); $('.x').setAttribute('aria-label', T.close); $('.sub').textContent = T.sub; $('.subs').textContent = T.subs; inp.placeholder = T.ph; inp.setAttribute('aria-label', T.ph); $('form button').setAttribute('aria-label', T.send); $('.note').textContent = T.note; $('.tt').textContent = T.tease; panel.setAttribute('aria-label', T.log); log.setAttribute('aria-label', T.log); };
const load = () => E ? Promise.resolve(E) : (loading = loading || fetch(BASE + 'kb.json?v=dba10709').then(r => { if (!r.ok) throw Error(r.status); return r.json(); }).then(d => E = makeEngine(d.kb, d.t2s, d.gloss)).catch(e => { loading = null; throw e; }));
const scroll = n => { const top = n.offsetTop - log.offsetTop - 10; log.scrollTop = Math.min(top, log.scrollHeight); };
const say = parts => { const b = el('div', 'm bot'); parts.forEach(p => p && b.appendChild(typeof p === 'string' ? el('p', '', p) : p)); log.appendChild(b); return b; };
const mine = t => { const b = el('div', 'm me', t); log.appendChild(b); return b; };
const chips = a => { const d = el('div', 'chips'); a.forEach(([t, f]) => { const b = el('button', '', t); b.type = 'button'; b.onclick = f; d.appendChild(b); }); return d; };
const wa = (q, s, cls, t) => { const a = el('a', cls, t); a.href = waURL(TX[L].msg(q, s)); a.target = '_blank'; a.rel = 'noopener'; return a; };
const group = (title, c) => { const d = el('div'); d.append(el('p', 'k', title), c); return d; };
const subjBtn = s => [name(s), () => { subj = s.id; scroll(mine(name(s))); topicList(s); }];
const kindOf = s => /^(uni|exam|lat)$/.test(s.id) ? 'gU' : /^a(bio|chem|phys|math|econ|acc|bus)$/.test(s.id) ? 'gA' : 'gO';
const subjChips = () => { const d = el('div', 'gs'); ['gO', 'gA', 'gU'].forEach(g => { const a = E.KB.filter(s => kindOf(s) === g); if (a.length) d.append(group(TX[L][g], chips(a.map(subjBtn)))); }); return d; };
const topicBtn = s => t => [L === 'zh' ? t.zh : t.en, () => { subj = s.id; const m = mine(L === 'zh' ? t.zh : t.en); topic({ s, t }, name(s) + ' · ' + (L === 'zh' ? t.zh : t.en)); scroll(m); }];
const topicList = s => s.id !== 'uni' ? say([TX[L].pick(name(s)), chips(s.t.map(topicBtn(s)))])
  : say([TX[L].uni, ...TX[L].places.map((p, i) => group(p, chips(s.t.filter(t => Math.ceil(t.n / 10) === i + 1).map(topicBtn(s))))), wa(name(s), '', 'wab', TX[L].wa)]);
const facts = q => { // university facts: where they come from, when they were checked, and whether a date has passed
  if (!q.s) return []; const a = el('a', 'src', TX[L].off(q.s[1], q.s[2])); a.href = q.s[0]; a.target = '_blank'; a.rel = 'noopener';
  return [a, el('p', 'k', q.x && new Date().toISOString().slice(0, 10) > q.x ? TX[L].past : TX[L].sure)];
};
const src = t => { if (!t.l) return null; const a = el('a', 'src', TX[L].src); a.href = t.l; a.target = '_blank'; a.rel = 'noopener'; return a; };
const rel = (T, not, max = 4) => {
  const all = T.t.q, at = all.indexOf(not), qs = (at < 0 ? all : [...all.slice(at + 1), ...all.slice(0, at)]).filter(q => q !== not); if (!qs.length) return null;
  const item = q => [L === 'zh' ? q.qz : q.qe, () => { subj = T.s.id; const m = mine(L === 'zh' ? q.qz : q.qe); answer(T, q); scroll(m); }];
  const d = el('div'), c = chips(qs.slice(0, max).map(item)); d.append(el('p', 'k', TX[L].rel), c);
  if (qs.length > max) { const z = L, b = el('button', 'mo', TX[L].all(qs.length - max)); b.type = 'button'; b.onclick = () => { const l = L; L = z; b.replaceWith(...chips(qs.slice(max).map(item)).childNodes); L = l; }; c.appendChild(b); }
  return d;
};
const tag = T => el('span', 'tag', name(T.s) + ' · ' + (L === 'zh' ? T.t.zh : T.t.en));
const answer = (T, q, asked) => say([tag(T), asked && el('p', 'nq', L === 'zh' ? q.qz : q.qe), L === 'zh' ? q.az : q.ae, ...facts(q), src(T.t), wa(asked || (L === 'zh' ? q.qz : q.qe), name(T.s), 'still', TX[L].still), rel(T, q)]);
const topic = (T, asked) => say([tag(T), L === 'zh' ? T.t.tz : T.t.te, src(T.t), rel(T, null, 8), wa(asked, name(T.s), 'still', TX[L].still)]);
const theory = (T, asked) => say([tag(T), T.s.id === 'uni' ? TX[L].bg : TX[L].theory, el('p', 'th', L === 'zh' ? T.t.tz : T.t.te), src(T.t), TX[L].more, wa(asked, name(T.s), 'wab', TX[L].wa), rel(T)]);
const near = (T, q, asked) => say([tag(T), TX[L].near, el('p', 'nq', L === 'zh' ? q.qz : q.qe), el('p', 'th', L === 'zh' ? q.az : q.ae), ...facts(q), src(T.t), TX[L].more, wa(asked, name(T.s), 'wab', TX[L].wa), rel(T, q)]);
const maybe = (r, asked) => say([r.same && tag(r.T), TX[L].maybe, chips(r.opts.map(o => [(r.same ? '' : name(o.s) + ' · ') + (L === 'zh' ? o.q.qz : o.q.qe), () => { subj = o.s.id; const m = mine(L === 'zh' ? o.q.qz : o.q.qe); answer(o, o.q); scroll(m); }])),
  ...(r.same && r.T.s.id !== 'uni' ? [TX[L].back, el('p', 'th', L === 'zh' ? r.T.t.tz : r.T.t.te), src(r.T.t)] : []), TX[L].noq, wa(asked, r.same ? name(r.T.s) : '', 'wab', TX[L].wa)]);
function reply(q) {
  const r = E.ask(q, subj), T = TX[L];
  if (r.T && (r.kind !== 'maybe' || r.same)) { subj = /^(lat|exam)$/.test(r.T.s.id) ? subj : r.T.s.id; }
  if (r.kind === 'answer') answer(r.T, r.q, [r.q.qe, r.q.qz].some(x => E.norm(x) === E.norm(q)) ? '' : q);
  else if (r.kind === 'maybe') maybe(r, q);
  else if (r.kind === 'near') near(r.T, r.q, q);
  else if (r.kind === 'topic') topic(r.T, q);
  else if (r.kind === 'theory') theory(r.T, q);
  else if (r.kind === 'choose') say([T.which, chips(r.opts.map(o => [name(o.s) + ' · ' + (L === 'zh' ? o.t.zh : o.t.en), () => { subj = o.s.id; const m = mine(name(o.s)); const n = E.ask(q, o.s.id); n.kind === 'answer' && n.T.s === o.s ? answer(n.T, n.q, q) : n.kind === 'maybe' && n.T.s === o.s && n.same ? maybe(n, q) : n.kind === 'near' && n.T.s === o.s ? near(n.T, n.q, q) : /^(lat|exam)$/.test(o.s.id) ? topic(o, q) : theory(o, q); scroll(m); }]))]);
  else if (r.kind === 'subject') { subj = r.s.id; topicList(r.s); }
  else if (r.kind === 'hi') say([T.again, subjChips()]);
  else if (r.kind === 'thanks') say([T.thanks]);
  else if (r.kind === 'who') say([T.who, wa(q, '', 'wab', T.wa)]);
  else if (r.kind === 'care') say([T.care]);
  else say([T.none, wa(q, '', 'wab', T.wa), subjChips()]);
}
const fail = q => say([TX[L].err, wa(q || '…', '', 'wab', TX[L].wa)]);
async function open() {
  panel.hidden = false; fab.setAttribute('aria-expanded', 'true'); host.classList.add('on'); hideTease(true);
  if (!started) { started = true; L = lang(); const m = say([TX[L].hi]); m.firstChild.classList.add('pre'); try { await load(); m.appendChild(subjChips()); } catch (e) { started = false; m.remove(); fail(); } }
  if (matchMedia('(hover:hover)').matches) inp.focus();
}
const shut = () => { panel.hidden = true; fab.setAttribute('aria-expanded', 'false'); host.classList.remove('on'); fab.focus(); };
fab.onclick = () => panel.hidden ? open() : shut(); $('.x').onclick = shut;
$('.subs').onclick = () => { subj = null; L = lang(); if (E) scroll(say([TX[L].again, subjChips()])); };
panel.addEventListener('keydown', e => { if (e.key === 'Escape') { e.stopPropagation(); shut(); } });
$('form').addEventListener('submit', async e => {
  e.preventDefault(); const q = inp.value.trim(); if (!q) return; inp.value = '';
  L = /[\u3400-\u9fff]/.test(q) ? 'zh' : /[a-z]{3}/i.test(q) ? 'en' : lang();
  const m = mine(q), wait = E ? null : say([TX[L].wait]); scroll(m); try { await load(); wait && wait.remove(); reply(q); } catch (err) { wait && wait.remove(); fail(q); } scroll(m);
});
new MutationObserver(() => { label(); setTimeout(dodge, 60); L = lang(); }).observe(root, { attributes: true, attributeFilter: ['data-l'] });
/* small invitation, once per visit, after the visitor has scrolled a little */
const seen = () => { try { return sessionStorage.getItem('laoan-seen'); } catch (e) { return null; } };
const hideTease = keep => { tease.hidden = true; if (keep) try { sessionStorage.setItem('laoan-seen', '1'); } catch (e) {} };
const onScroll = () => { if (scrollY < innerHeight * .8) return; removeEventListener('scroll', onScroll); if (!seen() && panel.hidden) { tease.hidden = false; setTimeout(() => hideTease(true), 9000); } };
addEventListener('scroll', onScroll, { passive: true });
$('.tt').onclick = open; $('.tx').onclick = () => hideTease(true);
/* keep the panel above the phone keyboard */
if (window.visualViewport) { const vv = visualViewport, fit = () => { host.style.setProperty('--vh', vv.height + 'px'); host.style.setProperty('--kb', Math.max(0, innerHeight - vv.height - vv.offsetTop) + 'px'); }; vv.addEventListener('resize', fit); vv.addEventListener('scroll', fit); fit(); }
/* never sit on top of a button: when the page stops moving, slide the face up out of the way */
const dodge = () => {
  if (!panel.hidden) return; const w = fab.offsetWidth, r = innerWidth - (parseFloat(getComputedStyle(fab).right) || 16) - (innerWidth - root.clientWidth), base = innerHeight - (parseFloat(getComputedStyle(fab).bottom) || 16);
  const bs = [...document.querySelectorAll('a.btn,button,summary,input,main a,footer a')].map(e => e.getBoundingClientRect()).filter(b => b.width && b.right > r - w - 6 && b.left < r + 6 && b.bottom > 0 && b.top < innerHeight);
  let y = 0; for (let i = 0; i < 6; i++) { const b = bs.find(b => b.bottom > base - w - y - 6 && b.top < base - y + 6); if (!b) break; y = base - b.top + 10; }
  host.style.setProperty('--lift', (y > innerHeight * .4 ? 0 : -y) + 'px');
};
let dt; const later = () => { clearTimeout(dt); dt = setTimeout(dodge, 160); };
addEventListener('scroll', later, { passive: true }); addEventListener('resize', later); addEventListener('load', later); later();
label();
})();
