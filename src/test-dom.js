/* Click-through test in jsdom. Usage: node src/test-dom.js <folder that has node_modules/jsdom> */
var path = require("path"), fs = require("fs");
var JSDOM = require(path.join(process.argv[2] || ".", "node_modules", "jsdom")).JSDOM;
var html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
var n = 0, bad = 0;
function ok(c, msg){ n++; if(!c){ bad++; if(bad < 40) console.log("FAIL: " + msg); } }
var errors = [];
var dom = new JSDOM(html, {runScripts:"dangerously", pretendToBeVisual:true, url:"https://example.org/app/",
  beforeParse:function(w){ w.scrollTo = function(){}; w.Element.prototype.scrollIntoView = function(){}; w.addEventListener("error", function(e){ errors.push(e.message); }); }});
var w = dom.window, d = w.document;
function $(s){ return d.querySelector(s); }
function $$(s){ return Array.prototype.slice.call(d.querySelectorAll(s)); }
function click(el){ el.dispatchEvent(new w.MouseEvent("click", {bubbles:true})); }
function visible(id){ var s = d.getElementById(id); return s && !s.hidden; }

ok(!errors.length, "no script errors on load: " + errors.join(" | "));
var tabs = $$(".topic-btn");
ok(tabs.length >= 3, "tabs built (" + tabs.length + ")");
ok(visible("tab-start"), "opens on Start here");
ok($("#startRoot").textContent.length > 200, "start page has content");

/* every tab shows alone */
tabs.forEach(function(b){
  click(b);
  var id = "tab-" + b.getAttribute("data-topic");
  ok(visible(id), "tab shows: " + id);
  ok($$(".topic").filter(function(s){ return !s.hidden; }).length === 1, "only one tab visible after clicking " + id);
  ok(d.getElementById(id).textContent.trim().length > 50, "tab has content: " + id);
});

/* the study guide: walk every stop with Next, then jump with the select */
click($('.topic-btn[data-topic="guide"]'));
var sel = $("#guideSel"), stops = sel.options.length;
sel.value = sel.options[0].value; sel.dispatchEvent(new w.Event("change", {bubbles:true}));
for(var i = 0; i < stops; i++){
  var title = $("#guideRoot .ga-sec h2");
  ok(title && title.textContent.length > 3, "guide stop " + (i+1) + " has a title");
  ok($("#guideSel").selectedIndex === i, "select follows Next at stop " + (i+1));
  $$("#guideRoot details").forEach(function(det){ det.open = true; });
  var nexts = $$("#guideRoot [data-to]").filter(function(b){ return /›/.test(b.textContent); });
  if(i < stops - 1){ ok(nexts.length === 1, "a Next button at stop " + (i+1)); if(nexts[0]) click(nexts[0]); }
  else ok(nexts.length === 0, "no Next on the last stop");
}
var s2 = $("#guideSel"); s2.value = s2.options[1].value; s2.dispatchEvent(new w.Event("change", {bubbles:true}));
ok($("#guideSel").selectedIndex === 1, "select jumps to stop 2");

/* a practice button inside the guide starts a set for that section */
var pb = $("#guideRoot [data-go]");
if(pb){ click(pb); ok(visible("tab-practice"), "guide practice button opens Practice"); ok($$("#practiceQuiz .opt").length >= 2, "a question is on screen"); }

var hasPractice = !!d.querySelector(".topic-btn[data-topic=\"practice\"]");
if(hasPractice){
/* practice: run a full set, answering wrong on purpose every third question */
function runSet(label){
  var guard = 0, answered = 0;
  while(!$("#practiceQuiz .result") && guard++ < 400){
    var opts = $$("#practiceQuiz .opt");
    if(!opts.length){ ok(false, label + ": no options and no result"); break; }
    var right = null, wrong = null;
    /* find the right one by asking the engine's DOM after a click: click the first, read the marks */
    var target = opts[(answered % 3 === 2) ? opts.length - 1 : 0];
    click(target);
    ok($("#practiceQuiz .feedback").textContent.length > 5, label + ": feedback shown");
    ok($$("#practiceQuiz .opt.correct").length === 1, label + ": exactly one option marked correct");
    var nb = $("#practiceQuiz .next");
    ok(nb && !nb.hidden, label + ": Next appears");
    click(nb); answered++;
  }
  ok(!!$("#practiceQuiz .result"), label + ": results screen after " + answered + " questions");
  return answered;
}
click($('.topic-btn[data-topic="practice"]'));
var setRows = $$("#practiceSet .row");
ok(setRows.length === 3, "setup has section, length and kind");
var pSec = $("#pSec");
var secVals = Array.prototype.map.call(pSec.options, function(o){ return o.value; });
secVals.forEach(function(v){
  var ps = $("#pSec"); ps.value = v; ps.dispatchEvent(new w.Event("change", {bubbles:true}));
  var kinds = $$('#practiceSet .seg[data-q="kind"] button');
  kinds.forEach(function(kb, ki){
    var kbNow = $$('#practiceSet .seg[data-q="kind"] button')[ki]; click(kbNow);
    var lenBtn = $$('#practiceSet .seg[data-q="n"] button')[0]; click(lenBtn);
    var got = runSet(v + "/" + kbNow.getAttribute("data-v"));
    ok(got > 0 && got <= 10, v + "/" + kbNow.getAttribute("data-v") + ": a 10-length set has 1..10 questions (" + got + ")");
  });
});
var missBtn = $("#practiceQuiz .missed");
if(missBtn){ click(missBtn); ok($$("#practiceQuiz .opt").length >= 2, "Practice the misses starts a set"); }

}
/* start-page buttons */
click($('.topic-btn[data-topic="start"]'));
$$("#startRoot [data-go]").forEach(function(b, i){
  click($$("#startRoot [data-go]")[i] || b);
  ok(visible("tab-practice") && $$("#practiceQuiz .opt").length >= 2, "start button " + (i+1) + " starts practice");
  click($('.topic-btn[data-topic="start"]'));
});
$$("#startRoot [data-open]").forEach(function(b){ click(b); ok(visible("tab-guide"), "start button opens the guide"); click($('.topic-btn[data-topic="start"]')); });

if(fs.existsSync(path.join(__dirname, "test-dom-extra.js"))) require("./test-dom-extra.js")(w, d, ok, click);
ok(!errors.length, "no script errors during the run: " + errors.slice(0, 3).join(" | "));
console.log(n + " DOM checks, " + bad + " failed");
process.exit(bad ? 1 : 0);
