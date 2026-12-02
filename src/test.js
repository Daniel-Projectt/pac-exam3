/* Tests for the study-guide app. Runs the page's script in Node (no browser) and checks the data
   and the question builders. Usage: node src/test.js  (build.sh runs it)                         */
var fs = require("fs"), path = require("path"), vm = require("vm");
var D = path.join(__dirname, "..");
var html = fs.readFileSync(path.join(D, "index.html"), "utf8");
var js = html.slice(html.indexOf("<script>") + 8, html.lastIndexOf("</script>"));
var mod = {exports:{}};
vm.runInNewContext(js, {module:mod, console:console, Math:Math, JSON:JSON, String:String, Object:Object, Array:Array, parseInt:parseInt});
var X = mod.exports, APP = X.APP, QB = X.QB;
var n = 0, bad = 0;
function ok(c, msg){ n++; if(!c){ bad++; if(bad < 60) console.log("FAIL: " + msg); } }
function strip(s){ return String(s).replace(/<[^>]+>/g, "").replace(/&[a-z]+;/g, "x").trim(); }

/* page */
ok(html.replace(/"undefined"/g, "").indexOf("undefined") < 0, "the page contains the word undefined");
ok(/section\[hidden\]/.test(html), "section[hidden]{display:none} is in the CSS");
ok(/var CACHE = "[a-z0-9]+-v\d+"/.test(fs.readFileSync(path.join(D, "sw.js"), "utf8")), "sw.js has a versioned cache");
ok(fs.existsSync(path.join(D, "manifest.webmanifest")), "manifest exists");
var SLANG = /\b(bruh|cooked|goat|cheeks|lol|lmao|ate that|slay|fr fr|no cap)\b/i;
ok(!SLANG.test(js), "no slang in the script");
X.VERDICTS.forEach(function(v){ v.t.concat([v.a]).forEach(function(t){ ok(!SLANG.test(t), "verdict slang: " + t); }); });

/* sections */
ok(APP.sections.length >= 3, "has sections");
var ids = {};
APP.sections.forEach(function(s){
  ok(s.id && !ids[s.id], "unique section id " + s.id); ids[s.id] = 1;
  ok(s.title && s.nav, "section has title and nav: " + s.id);
  (s.terms || []).forEach(function(t){ ok(t.length === 2 && t[0] && t[1], "term pair in " + s.id + ": " + t[0]); });
  (s.concepts || []).forEach(function(k){ ok(k.h && k.a, "concept in " + s.id + ": " + k.h); });
  (s.review || []).forEach(function(r){ ok(r.length === 2 && strip(r[1]).length > 10, "review answered in " + s.id + ": " + strip(r[0]).slice(0, 50)); });
  (s.checks || []).forEach(function(c){ ok(c.o.length >= 3 && c.a >= 0 && c.a < c.o.length && c.e, "check " + c.n); });
});

/* question bank */
var seen = {}, tfTrue = 0, tfAll = 0, mc = 0, longest = 0, perSec = {};
QB.forEach(function(b, i){
  var tag = "QB[" + i + "] " + strip(b.q).slice(0, 60);
  ok(ids[b.s], tag + " has a known section");
  ok(b.q && b.e, tag + " has question and explanation");
  ok(!seen[strip(b.q)], tag + " is not a duplicate"); seen[strip(b.q)] = 1;
  perSec[b.s] = (perSec[b.s] || 0) + 1;
  if(b.t === "tf"){ ok(typeof b.a === "boolean", tag + " tf answer is boolean"); tfAll++; if(b.a) tfTrue++; }
  else {
    ok(b.t === "mc", tag + " kind is mc or tf");
    ok(b.w && b.w.length === 3, tag + " has 3 wrong answers");
    var all = [strip(b.a)].concat((b.w || []).map(strip));
    ok(all.every(function(x, j){ return x && all.indexOf(x) === j; }), tag + " options are distinct");
    mc++;
    var la = strip(b.a).length, lw = Math.max.apply(null, (b.w || [""]).map(function(w){ return strip(w).length; }));
    if(la > lw * 1.15 && la - lw > 6) longest++;
    ok(!/\b(all of the above|none of the above)\b/i.test(all.join(" ")), tag + " no all/none of the above");
  }
});
console.log("questions: " + QB.length + " (" + mc + " multiple choice, " + tfAll + " true/false, " + tfTrue + " true); right answer clearly longest in " + longest + " of " + mc);
if(mc) ok(longest / Math.max(1, mc) <= 0.2, "the right answer is clearly the longest in at most 20% of multiple choice (" + longest + "/" + mc + ")");
if(tfAll >= 6) ok(tfTrue / tfAll >= 0.3 && tfTrue / tfAll <= 0.7, "true/false is balanced (" + tfTrue + "/" + tfAll + ")");
APP.sections.forEach(function(s){
  var has = (perSec[s.id] || 0) + (s.checks || []).length;
  if(!s.noQuiz && (APP.hideTabs || []).indexOf("practice") < 0) ok(has >= 4 || (APP.kinds || []).some(function(k){ return !k.when || k.when(s.id); }), "section " + s.id + " has practice (" + has + ")");
});

/* question builders */
if((APP.hideTabs || []).indexOf("practice") < 0){
var secs = ["all"].concat(X.SEC_IDS);
secs.forEach(function(sec){
  X.kindsFor(sec).forEach(function(k){
    [10, 15, 25, 0].forEach(function(len){
      var qs = X.practiceQuestions({sec:sec, n:len, kind:k[0]});
      ok(qs.length > 0, "questions for " + sec + "/" + k[0] + "/" + len);
      if(len) ok(qs.length <= len, "no more than asked: " + sec + "/" + k[0] + "/" + len);
      var keys = {};
      qs.forEach(function(q){
        ok(q.text && q.opts && q.opts.length >= 2 && q.explain && q.miss, "built question complete (" + sec + "/" + k[0] + "): " + strip(q.text || "").slice(0, 40));
        ok(q.opts.filter(function(o){ return o.ok; }).length === 1, "exactly one right option: " + strip(q.text).slice(0, 50));
        var texts = q.opts.map(function(o){ return strip(o.html); });
        ok(texts.every(function(t, j){ return texts.indexOf(t) === j; }), "options distinct: " + strip(q.text).slice(0, 50) + " | " + texts.join(" / "));
        ok(!keys[q.key + strip(q.text)], "no repeat inside one set: " + strip(q.text).slice(0, 50)); keys[q.key + strip(q.text)] = 1;
        if(sec !== "all" && q.s) ok(q.s === sec, "question stays in its section " + sec);
      });
    });
  });
});
var full = X.practiceQuestions({sec:"all", n:15, kind:"all"});
var spreadSecs = {}; full.forEach(function(q){ spreadSecs[q.s] = 1; });
ok(Object.keys(spreadSecs).length >= Math.min(X.SEC_IDS.length, 5), "a 15-question mixed set visits most sections (" + Object.keys(spreadSecs).length + ")");

}
if(fs.existsSync(path.join(__dirname, "test-extra.js"))) require("./test-extra.js")(X, ok, strip, html);

console.log(n + " checks, " + bad + " failed");
process.exit(bad ? 1 : 0);
