/* ================================================================ the study-guide engine
   One engine for every exam page. The data file sets APP:
     APP.id        localStorage prefix
     APP.start     {intro, tables:[{h, rows:[[a,b]]}], go:[[label,"sec/n/kind"]], html}
     APP.sections  [{id, nav, title, intro, head:{pages,question,goals}, html, terms:[[t,d]],
                     concepts:[{h,p,a,ex}], review:[[q,a]], checks:[{n,q,o:[..],a,e}], flags:[..]}]
     APP.cross     optional {title, theme, items:[[q,a]]} — shown as the last stop of the guide
     QB            [{s, t:"mc"|"tf", q, a, w:[..], e, ap}]
     APP.kinds     extra practice kinds [{id, label, make(sec, n)}] (questions built in code)
     APP.mixKinds  ids of extra kinds that also feed "Mixed"
     APP.tabs      extra tabs [{id, label, intro, render(root)}]                                 */

/* ---------------------------------------------------------------- helpers */
function $(s,r){ return (r||document).querySelector(s); }
function $$(s,r){ return Array.prototype.slice.call((r||document).querySelectorAll(s)); }
function shuffle(a){ a=a.slice(); for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)), t=a[i]; a[i]=a[j]; a[j]=t; } return a; }
function pick(a,n){ return shuffle(a).slice(0,n); }
function strip(s){ return String(s).replace(/<[^>]+>/g,""); }
var store = {
  get:function(k){ try{ return localStorage.getItem(APP.id+"."+k); }catch(e){ return null; } },
  set:function(k,v){ try{ localStorage.setItem(APP.id+"."+k, v); }catch(e){} }
};
var CORNERS = ['tl','tr','bl','br'].map(function(c){ return '<svg class="c '+c+'" aria-hidden="true"><use href="#corner"/></svg>'; }).join('');
function divider(){ return '<div class="divider"><span>&#9670;</span></div>'; }
var SEC = {}; APP.sections.forEach(function(s){ SEC[s.id] = s; });
var SEC_IDS = APP.sections.map(function(s){ return s.id; });
function secName(id){ return SEC[id] ? (SEC[id].nav || SEC[id].title) : ""; }

/* ---- verdicts by grade: warm, plain, never a joke at the reader's expense ---- */
var VERDICTS = [
  {min:100, a:"Nothing left to fix here. Try a longer set or another section next.", t:["Flawless.","Perfect — every one.","Nothing to correct."]},
  {min:85,  a:"Strong. The misses below are the whole job now.", t:["Strong.","Very well done.","Excellent work."]},
  {min:70,  a:"A solid base, with a few real gaps. Read the misses, then take it again.", t:["Good work.","A solid pass.","Coming along nicely."]},
  {min:50,  a:"About half. A pass through the study guide for these sections, then test again, will lift this quickly.", t:["Halfway there.","A fair start.","Keep going."]},
  {min:0,   a:"It is easier to test once the material is in place — read the study guide first, then come back.", t:["A first pass.","Early days.","Begin with the study guide."]}
];
function verdictFor(p){
  for(var i=0;i<VERDICTS.length;i++){ if(p >= VERDICTS[i].min){ var v = VERDICTS[i]; return {t:pick(v.t,1)[0], a:v.a}; } }
  return {t:VERDICTS[4].t[0], a:VERDICTS[4].a};
}

/* ---------------------------------------------------------------- questions */
function fromQB(b, i){
  var q = {key:"q"+i, s:b.s, ap:!!b.ap, kind:b.t, text:b.q, explain:b.e};
  if(b.t === "tf"){
    q.opts = [{html:"True", ok:b.a === true, cls:"tf"}, {html:"False", ok:b.a === false, cls:"tf"}];
    q.miss = strip(b.q) + " — <b>" + (b.a ? "True" : "False") + "</b>";
  } else {
    q.opts = shuffle([{html:b.a, ok:true}].concat(b.w.map(function(w){ return {html:w, ok:false}; })));
    q.miss = strip(b.q) + " — <b>" + b.a + "</b>";
  }
  return q;
}
var CHECKS = [];
APP.sections.forEach(function(s){ (s.checks || []).forEach(function(c){ CHECKS.push({s:s.id, c:c}); }); });
function fromCheck(x, i){
  var c = x.c;
  return {key:"c"+i, s:x.s, kind:"mc", pc:c.n, fixed:true, text:c.q,
    opts:c.o.map(function(o, j){ return {html:o, ok:j === c.a}; }),
    explain:c.e, miss:strip(c.q) + " — <b>" + c.o[c.a] + "</b>"};
}
function inSec(sec){ return function(s){ return sec === "all" || s === sec; }; }
function kindDef(id){ return (APP.kinds || []).filter(function(k){ return k.id === id; })[0]; }
/* spread a pool across sections so a short set still visits every one */
function spread(pool, n){
  var by = {}, order = [];
  shuffle(pool).forEach(function(q){ if(!by[q.s]){ by[q.s] = []; order.push(q.s); } by[q.s].push(q); });
  order = shuffle(order);
  var out = [], k = 0;
  while(out.length < n && order.some(function(s){ return by[s].length; })){
    var s = order[k % order.length]; if(by[s].length) out.push(by[s].shift()); k++;
  }
  return shuffle(out);
}
function practiceQuestions(cfg){
  var sec = cfg.sec || "all", n = cfg.n === 0 ? 0 : (cfg.n || 10), kind = cfg.kind || "all";
  var ok = inSec(sec), pool = [];
  if(kind === "pc"){
    CHECKS.forEach(function(x, i){ if(ok(x.s)) pool.push(fromCheck(x, i)); });
    return n ? pool.slice(0, n) : pool;
  }
  var kd = kindDef(kind);
  if(kd){ pool = kd.make(sec, n || 9999) || []; return n ? shuffle(pool).slice(0, n) : shuffle(pool); }
  QB.forEach(function(b, i){
    if(!ok(b.s)) return;
    if(kind === "mc" && b.t !== "mc") return;
    if(kind === "tf" && b.t !== "tf") return;
    if(kind === "ap" && !b.ap) return;
    pool.push(fromQB(b, i));
  });
  if(kind === "all"){
    CHECKS.forEach(function(x, i){ if(ok(x.s) && Math.random() < 0.5) pool.push(fromCheck(x, i)); });
    (APP.mixKinds || []).forEach(function(id){
      var d = kindDef(id); if(!d || (d.when && !d.when(sec))) return;
      var extra = d.make(sec, 6) || [];
      pool = pool.concat(sec === "all" ? pick(extra, Math.max(2, Math.round((n || 20) / 6))) : extra);
    });
  }
  if(!n) return shuffle(pool);
  return sec === "all" ? spread(pool, n) : shuffle(pool).slice(0, n);
}
function kindsFor(sec){
  var ok = inSec(sec), list = [["all","Mixed"]];
  if(QB.some(function(b){ return ok(b.s) && b.t === "mc"; })) list.push(["mc","Multiple choice"]);
  if(QB.some(function(b){ return ok(b.s) && b.t === "tf"; })) list.push(["tf","True / false"]);
  if(QB.some(function(b){ return ok(b.s) && b.ap; })) list.push(["ap","Apply it"]);
  (APP.kinds || []).forEach(function(k){ if(!k.when || k.when(sec)) list.push([k.id, k.label]); });
  if(CHECKS.some(function(x){ return ok(x.s); })) list.push(["pc", APP.pcLabel || "His practice check"]);
  return list;
}

/* ---- the pure parts can be tested outside a browser ---- */
if(typeof window === "undefined"){
  module.exports = {APP:APP, QB:QB, SEC:SEC, SEC_IDS:SEC_IDS, CHECKS:CHECKS, VERDICTS:VERDICTS,
    fromQB:fromQB, fromCheck:fromCheck, practiceQuestions:practiceQuestions, kindsFor:kindsFor, verdictFor:verdictFor};
  return;
}

/* ---------------------------------------------------------------- flashcards */
function makeCards(root){
  root.innerHTML =
    '<div class="flashWrap"><div class="flash"><div class="flashInner">'+
      '<div class="face front card-corners">'+CORNERS+'<div class="fc"></div></div>'+
      '<div class="face back card-corners">'+CORNERS+'<div class="fc"></div></div>'+
    '</div></div>'+
    '<div class="progress"><i style="width:0"></i></div><p class="counter"></p>'+
    '<div class="toolbar tight"><button class="btn prev" type="button">&lsaquo; Prev</button><button class="btn primary flip" type="button">Flip</button><button class="btn next" type="button">Next &rsaquo;</button></div></div>';
  var deck = [], idx = 0;
  var flash = $(".flash", root), fF = $(".face.front .fc", root), fB = $(".face.back .fc", root), bar = $(".progress i", root), counter = $(".counter", root);
  function render(){
    if(!deck.length) return;
    var d = deck[idx]; fF.innerHTML = d.front; fB.innerHTML = d.back;
    counter.textContent = (idx+1) + " of " + deck.length;
    bar.style.width = ((idx+1) / deck.length * 100) + "%";
  }
  function unflip(){
    if(!flash.classList.contains("flipped")) return;
    flash.classList.add("noanim"); flash.classList.remove("flipped");
    void flash.offsetWidth; flash.classList.remove("noanim");
  }
  function go(step){ unflip(); idx = (idx + step + deck.length) % deck.length; render(); }
  function flip(){ flash.classList.toggle("flipped"); }
  flash.addEventListener("click", flip);
  $(".flip", root).addEventListener("click", flip);
  $(".next", root).addEventListener("click", function(){ go(1); });
  $(".prev", root).addEventListener("click", function(){ go(-1); });
  return {
    load:function(d){ deck = d; idx = 0; unflip(); render(); },
    keys:function(e){
      if(e.key === "ArrowRight"){ go(1); return true; }
      if(e.key === "ArrowLeft"){ go(-1); return true; }
      if(e.key === " " || e.key === "Spacebar"){ flip(); return true; }
      return false;
    }
  };
}

/* ---------------------------------------------------------------- quiz */
function makeQuiz(root, gen){
  var qs = [], qi = 0, score = 0, missed = [], answered = false, started = false;
  function start(list){
    qs = (list || gen()).map(function(q){ var c = {}; for(var k in q) c[k] = q[k]; delete c.got;
      if(c.kind !== "tf" && !c.fixed) c.opts = shuffle(c.opts); return c; });
    qi = 0; score = 0; missed = []; started = true; render();
  }
  function shell(){
    if(!$(".dots", root)) root.innerHTML = '<div class="quizWrap"><div class="dots"></div><div class="qbody"></div></div>';
    return $(".qbody", root);
  }
  function dots(){
    var d = $(".dots", root); d.innerHTML = "";
    if(qs.length > 40) return;
    qs.forEach(function(q, i){
      var s = document.createElement("i");
      if(q.got === true) s.className = "ok"; else if(q.got === false) s.className = "no"; else if(i === qi) s.className = "on";
      d.appendChild(s);
    });
  }
  function tagFor(q){
    var t = q.tag || (q.ap ? "Apply it" : (q.kind === "tf" ? "True or false" : "Multiple choice"));
    return '<span class="qtag">'+t+'</span>' + (q.pc ? '<span class="qtag real">Study guide &middot; '+q.pc+'</span>' : '');
  }
  function render(){
    var body = shell(); dots();
    if(!qs.length){ body.innerHTML = '<p class="hint">No questions of this kind here yet. Pick another kind or section.</p>'; return; }
    if(qi >= qs.length){ results(); return; }
    var q = qs[qi]; answered = false;
    body.innerHTML =
      '<div class="qcard card-corners">'+CORNERS+
        '<div class="qnum">Question '+(qi+1)+' of '+qs.length+(q.s && SEC[q.s] ? ' &middot; '+secName(q.s) : '')+'</div>'+
        '<div style="text-align:center;margin-top:10px">'+tagFor(q)+'</div>'+
        '<p class="qtext">'+q.text+'</p>'+
        '<div class="opts'+(q.kind === "tf" ? " two" : "")+'"></div><p class="feedback"></p>'+
        '<div class="qfoot"><button class="btn primary next" type="button" hidden>Next &rsaquo;</button></div>'+
      '</div>';
    var wrap = $(".opts", body);
    q.opts.forEach(function(o, i){
      var b = document.createElement("button");
      b.type = "button"; b.className = "opt " + (o.cls || "");
      b.innerHTML = '<span class="k">'+(i+1)+'</span>' + o.html;
      b.addEventListener("click", function(){ answer(o, b); });
      wrap.appendChild(b);
    });
    $(".next", body).addEventListener("click", function(){ qi++; render(); });
  }
  function answer(o, node){
    if(answered) return;
    var q = qs[qi], body = $(".qbody", root);
    $$(".opt", body).forEach(function(b, i){ b.disabled = true; if(q.opts[i].ok) b.classList.add("correct"); });
    if(!o.ok) node.classList.add("wrong");
    q.got = !!o.ok; answered = true;
    if(o.ok){ score++; $(".feedback", body).innerHTML = "<b>Correct.</b> " + q.explain; }
    else { missed.push(q); $(".feedback", body).innerHTML = "<b>Not this one.</b> " + q.explain; }
    dots();
    var nb = $(".next", body); nb.hidden = false; nb.textContent = (qi === qs.length-1) ? "See results" : "Next"; nb.focus();
  }
  function results(){
    var body = $(".qbody", root);
    var pct = qs.length ? Math.round(score / qs.length * 100) : 0, v = verdictFor(pct);
    var html = '<div class="result card-corners">'+CORNERS+'<div class="big">'+score+'/'+qs.length+'</div><div class="rsub">'+pct+' percent</div>'+
      '<h3 style="font-family:var(--serif);font-weight:400;font-size:26px;margin:16px 0 0">'+v.t+'</h3><p class="verdict">'+v.a+'</p>';
    var rows = SEC_IDS.map(function(id){
      var mine = qs.filter(function(q){ return q.s === id; }); if(!mine.length) return "";
      var ok = mine.filter(function(q){ return q.got; }).length;
      return '<tr><td>'+secName(id)+'</td><td style="text-align:right;font-variant-numeric:tabular-nums">'+ok+' / '+mine.length+'</td></tr>';
    }).join("");
    if(rows) html += '<div style="max-width:440px;margin:22px auto 0"><table class="ga-tbl"><tbody>'+rows+'</tbody></table></div>';
    if(missed.length) html += '<div class="misslist">' + missed.map(function(q){ return '<div><span class="g">'+q.miss+'</span><span class="t">'+q.explain+'</span></div>'; }).join("") + '</div>';
    html += '<div class="toolbar" style="margin:26px 0 0"><button class="btn primary again" type="button">New set</button>'+
            (missed.length ? '<button class="btn missed" type="button">Practice the misses</button>' : '')+'</div></div>';
    body.innerHTML = html;
    $(".again", body).addEventListener("click", function(){ start(null); });
    if($(".missed", body)){ var m = missed.slice(); $(".missed", body).addEventListener("click", function(){ start(m); }); }
    dots();
  }
  return {
    start:start,
    ensure:function(){ if(!started) start(null); },
    keys:function(e){
      var body = $(".qbody", root); if(!body) return false;
      if(/^[1-9]$/.test(e.key)){ var b = $$(".opt", body)[parseInt(e.key,10)-1]; if(b && !b.disabled){ b.click(); return true; } }
      else if(e.key === "Enter"){ var nb = $(".next", body); if(nb && !nb.hidden){ nb.click(); return true; } }
      return false;
    }
  };
}

/* ---------------------------------------------------------------- the three main views */
function segHtml(attr, val, list){
  return '<div class="seg" data-q="'+attr+'">'+list.map(function(o){ return '<button type="button" data-v="'+o[0]+'" aria-pressed="'+(String(o[0]) === String(val))+'">'+o[1]+'</button>'; }).join("")+'</div>';
}
function tableHtml(rows, head){
  return '<div class="tblwrap"><table class="ga-tbl">'+(head ? '<thead><tr>'+head.map(function(h){ return '<th>'+h+'</th>'; }).join("")+'</tr></thead>' : '')+
    '<tbody>'+rows.map(function(r){ return '<tr>'+r.map(function(c, i){ return '<td'+(i === 0 && r.length === 2 ? ' class="k"' : '')+'>'+c+'</td>'; }).join("")+'</tr>'; }).join("")+'</tbody></table></div>';
}
function wireGo(root){
  $$("[data-go]", root).forEach(function(b){
    b.addEventListener("click", function(){ var p = b.getAttribute("data-go").split("/"); startPractice({sec:p[0], n:parseInt(p[1], 10), kind:p[2]}); });
  });
  $$("[data-open]", root).forEach(function(b){
    b.addEventListener("click", function(){ guideAt = b.getAttribute("data-open"); store.set("guide", guideAt); showTab("guide"); });
  });
}

function renderStart(){
  var S = APP.start, root = $("#startRoot");
  root.innerHTML = '<div class="ga-sec"><h2>'+(S.title || "Start here")+'</h2>'+divider()+
    '<p class="lead-in">'+S.intro+'</p>'+(S.html || '')+
    (S.tables || []).map(function(t){ return '<h3>'+t.h+'</h3>'+(t.note ? '<p class="lead-in">'+t.note+'</p>' : '')+tableHtml(t.rows, t.head); }).join("")+
    (S.after || '')+
    '<div class="ga-go">'+(S.go || []).map(function(g, i){ return '<button class="btn'+(i === 0 ? ' primary' : '')+'" type="button" '+(g[1].indexOf("open:") === 0 ? 'data-open="'+g[1].slice(5)+'"' : 'data-go="'+g[1]+'"')+'>'+g[0]+'</button>'; }).join("")+'</div></div>';
  wireGo(root);
  if(APP.afterStart) APP.afterStart(root);
}

function sectionHtml(s){
  var h = '<div class="ga-sec" id="sec-'+s.id+'"><h2>'+s.title+'</h2>'+divider();
  if(s.head) h += '<div class="ga-box">'+(s.head.pages ? '<h4>'+s.head.pages+'</h4>' : '')+
    (s.head.question ? '<p><b>Central question:</b> '+s.head.question+'</p>' : '')+(s.head.goals ? '<p><b>Learning goals:</b> '+s.head.goals+'</p>' : '')+'</div>';
  if(s.intro) h += '<p class="lead-in">'+s.intro+'</p>';
  if(s.html) h += s.html;
  if(s.terms && s.terms.length) h += '<h3>'+(s.termsTitle || "Key terms")+'</h3>'+tableHtml(s.terms);
  if(s.concepts && s.concepts.length) h += '<h3>'+(s.conceptsTitle || "Core concepts")+'</h3>'+s.concepts.map(function(k, i){
    return '<div class="ga-box"><h4>'+(s.noNumbers ? '' : (i+1)+'. ')+k.h+(k.p ? ' <span>('+k.p+')</span>' : '')+'</h4><p>'+k.a+'</p>'+(k.ex ? '<p class="ex"><b>Example.</b> '+k.ex+'</p>' : '')+'</div>';
  }).join("");
  if(s.htmlAfter) h += s.htmlAfter;
  if(s.review && s.review.length) h += '<h3>'+(s.reviewTitle || "Review and application")+'</h3><p class="lead-in">Say your answer first, then open it.</p>'+
    s.review.map(function(r){ return '<details class="ga-rv"><summary>'+r[0]+'</summary><div class="ga-a">'+r[1]+'</div></details>'; }).join("");
  if(s.checks && s.checks.length) h += '<h3>'+(APP.pcTitle || "Practice check")+'</h3>'+s.checks.map(function(p){
    return '<details class="ga-rv"><summary><b>'+p.n+'</b>&nbsp; '+p.q+'</summary><div class="ga-a"><ol type="A">'+p.o.map(function(o, j){ return '<li'+(j === p.a ? ' class="ok"' : '')+'>'+o+'</li>'; }).join("")+'</ol><p><b>Answer: '+"ABCDE"[p.a]+'.</b> '+p.e+'</p></div></details>';
  }).join("");
  if(s.flags && s.flags.length) h += '<div class="ga-box flag"><h4>Check the reading</h4>'+s.flags.map(function(f){ return '<p>'+f+'</p>'; }).join("")+'</div>';
  if(HIDE.indexOf("practice") < 0 && (QB.some(function(b){ return b.s === s.id; }) || CHECKS.some(function(x){ return x.s === s.id; })))
    h += '<div class="ga-go"><button class="btn primary" type="button" data-go="'+s.id+'/0/all">Practice: '+(s.nav || s.title)+'</button></div>';
  return h + '</div>';
}
var STOPS = SEC_IDS.concat(APP.cross ? ["x"] : []);
var guideAt = store.get("guide"); if(STOPS.indexOf(guideAt) < 0) guideAt = STOPS[0];
function stopName(id){ return id === "x" ? APP.cross.title : secName(id); }
function renderGuide(){
  var root = $("#guideRoot");
  var at = STOPS.indexOf(guideAt), prev = STOPS[at-1], next = STOPS[at+1];
  var body;
  if(guideAt === "x"){
    var X = APP.cross;
    body = '<div class="ga-sec"><h2>'+X.title+'</h2>'+divider()+(X.theme ? '<p class="lead-in">'+X.theme+'</p>' : '')+(X.html || '')+
      (X.items || []).map(function(r){ return '<details class="ga-rv"><summary>'+r[0]+'</summary><div class="ga-a">'+r[1]+'</div></details>'; }).join("")+'</div>';
  } else body = sectionHtml(SEC[guideAt]);
  root.innerHTML =
    '<div class="ga-pick"><span class="label">Section</span><select id="guideSel" aria-label="Section">'+STOPS.map(function(id, i){ return '<option value="'+id+'"'+(id === guideAt ? ' selected' : '')+'>'+(i+1)+'. '+stopName(id)+'</option>'; }).join("")+'</select></div>'+
    '<p class="ga-count">'+(at+1)+' of '+STOPS.length+'</p>'+body+
    '<div class="ga-nav">'+(prev ? '<button class="btn" type="button" data-to="'+prev+'">&lsaquo; '+stopName(prev)+'</button>' : '<span></span>')+
    (next ? '<button class="btn" type="button" data-to="'+next+'">'+stopName(next)+' &rsaquo;</button>' : '')+'</div>';
  var go = function(v){ guideAt = v; store.set("guide", v); renderGuide(); var t = $("#tab-guide"); if(t && t.scrollIntoView) t.scrollIntoView({block:"start"}); };
  $("#guideSel").addEventListener("change", function(){ go(this.value); });
  $$("[data-to]", root).forEach(function(b){ b.addEventListener("click", function(){ go(b.getAttribute("data-to")); }); });
  wireGo(root);
  if(APP.afterGuide) APP.afterGuide(root, guideAt);
}

var pCfg = {sec:"all", n:15, kind:"all"};
try{ var sv = JSON.parse(store.get("practice") || "null"); if(sv && sv.sec) pCfg = sv; }catch(e){}
var quiz = null;
function renderSetup(){
  var set = $("#practiceSet");
  if(STOPS.indexOf(pCfg.sec) < 0 && pCfg.sec !== "all") pCfg.sec = "all";
  var kinds = kindsFor(pCfg.sec);
  if(!kinds.some(function(k){ return k[0] === pCfg.kind; })) pCfg.kind = "all";
  set.innerHTML =
    '<div class="row"><span class="label">Section</span><select id="pSec" aria-label="Section"><option value="all">All sections</option>'+
      SEC_IDS.map(function(id){ return '<option value="'+id+'"'+(id === pCfg.sec ? ' selected' : '')+'>'+secName(id)+'</option>'; }).join("")+'</select></div>'+
    '<div class="row"><span class="label">Length</span>'+segHtml("n", pCfg.n, [[10,"10"],[15,"15"],[25,"25"],[0,"All"]])+'</div>'+
    '<div class="row"><span class="label">Kind</span>'+segHtml("kind", pCfg.kind, kinds)+'</div>';
  $("#pSec").addEventListener("change", function(){ pCfg.sec = this.value; startPractice(pCfg); });
  $$('#practiceSet .seg').forEach(function(seg){
    seg.addEventListener("click", function(e){
      var b = e.target.closest ? e.target.closest("button[data-v]") : null; if(!b) return;
      var k = seg.getAttribute("data-q"), v = b.getAttribute("data-v");
      pCfg[k] = k === "n" ? parseInt(v, 10) : v; startPractice(pCfg);
    });
  });
}
function startPractice(cfg){
  if(cfg) pCfg = {sec:String(cfg.sec), n:cfg.n, kind:cfg.kind};
  store.set("practice", JSON.stringify(pCfg));
  renderSetup();
  if(!quiz) quiz = makeQuiz($("#practiceQuiz"), function(){ return practiceQuestions(pCfg); });
  quiz.start(null);
  if(currentTab !== "practice") showTab("practice", true);
}

/* ---------------------------------------------------------------- tabs */
var HIDE = APP.hideTabs || [];
var TABS = ["start","guide","practice"].filter(function(t){ return HIDE.indexOf(t) < 0; }).concat((APP.tabs || []).map(function(t){ return t.id; }));
var currentTab = "start", rendered = {}, KEYS = {};
KEYS.practice = function(e){ return quiz ? quiz.keys(e) : false; };
(APP.tabs || []).forEach(function(t){ if(t.keys) KEYS[t.id] = t.keys; });
function showTab(id, noRender){
  currentTab = id;
  $$(".topic-btn").forEach(function(b){ b.setAttribute("aria-selected", String(b.getAttribute("data-topic") === id)); });
  $$(".topic").forEach(function(s){ s.hidden = (s.id !== "tab-"+id); });
  if(id === "start" && !rendered.start){ renderStart(); rendered.start = 1; }
  if(id === "guide") renderGuide();
  if(id === "practice" && !noRender){ if(!quiz) startPractice(pCfg); }
  (APP.tabs || []).forEach(function(t){ if(t.id === id && !rendered[id]){ t.render($("#"+id+"Root")); rendered[id] = 1; } });
  store.set("tab", id);
}
(function buildShell(){
  var nav = $(".topics"), main = $("main");
  var labels = [["start","Start here"],["guide","The study guide"],["practice","Practice"]].concat((APP.tabs || []).map(function(t){ return [t.id, t.label]; }));
  labels = labels.filter(function(l){ return HIDE.indexOf(l[0]) < 0; });
  if(APP.tabOrder) labels.sort(function(a, b){ return APP.tabOrder.indexOf(a[0]) - APP.tabOrder.indexOf(b[0]); });
  nav.innerHTML = labels.map(function(l){ return '<button class="topic-btn" role="tab" type="button" data-topic="'+l[0]+'" aria-selected="false">'+l[1]+'</button>'; }).join("");
  var intros = APP.intros || {};
  main.innerHTML =
    '<section class="topic" id="tab-start" hidden>'+(intros.start ? '<p class="intro">'+intros.start+'</p>' : '')+'<div id="startRoot"></div></section>'+
    '<section class="topic" id="tab-guide" hidden>'+(intros.guide ? '<p class="intro">'+intros.guide+'</p>' : '')+'<div id="guideRoot"></div></section>'+
    '<section class="topic" id="tab-practice" hidden>'+(intros.practice ? '<p class="intro">'+intros.practice+'</p>' : '')+
      '<p class="hint">Keys <kbd>1</kbd>&ndash;<kbd>4</kbd> answer, <kbd>Enter</kbd> moves on.</p><div class="qset" id="practiceSet"></div><div id="practiceQuiz"></div></section>'+
    (APP.tabs || []).map(function(t){ return '<section class="topic" id="tab-'+t.id+'" hidden>'+(t.intro ? '<p class="intro">'+t.intro+'</p>' : '')+'<div id="'+t.id+'Root"></div></section>'; }).join("");
  $$(".topic-btn").forEach(function(b){
    b.addEventListener("click", function(){ showTab(b.getAttribute("data-topic")); var t = $(".topics"); if(t && window.scrollTo) window.scrollTo({top:t.offsetTop - 8, behavior:"smooth"}); });
  });
})();
document.addEventListener("keydown", function(e){
  var t = e.target, tag = (t && t.tagName) || "";
  if(/INPUT|TEXTAREA|SELECT/.test(tag)) return;
  if(tag === "BUTTON" && (e.key === " " || e.key === "Enter")) return;
  var h = KEYS[currentTab];
  if(!h){ var td = (APP.tabs || []).filter(function(x){ return x.id === currentTab; })[0]; h = td && td.keys; }
  if(h && h(e)) e.preventDefault();
});
(function(){
  var t = store.get("tab");
  showTab(t && TABS.indexOf(t) >= 0 ? t : "start");
})();

/* ---- offline copy: the service worker keeps the page on the phone ---- */
if("serviceWorker" in navigator && /^https?:/.test(location.protocol)){
  navigator.serviceWorker.register("sw.js").catch(function(){});
}
