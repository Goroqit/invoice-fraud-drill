"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

const html = fs.readFileSync(__dirname + "/index.html","utf8");
const script = html.match(/<script>([\s\S]+)<\/script>/)[1];
class Control {
  constructor() { this.children = []; this.handlers = {}; this.hidden = true; this.textContent = ""; }
  append(el) { this.children.push(el); }
  replaceChildren() { this.children = []; }
  addEventListener(name, fn) { this.handlers[name] = fn; }
  focus() { this.focused = true; }
  click() { this.handlers.click(); }
}
const controls = Object.fromEntries(["progress","question","choices","feedback","record","restart"].map(id => [id,new Control()]));
vm.runInNewContext(script,{document:{getElementById:id => controls[id],createElement:() => new Control()}});
const c = controls;
const press = i => c.choices.children[i].click();

assert.equal(c.progress.textContent,"Decision 1 of 3");
assert.equal(c.record.hidden,true);
assert.equal(c.choices.children.length,3);
press(0);
assert.equal(c.progress.textContent,"Decision 1 of 3");
assert.match(c.feedback.textContent,/payment out/);
press(1);
assert.equal(c.progress.textContent,"Decision 2 of 3");
assert.equal(c.question.focused,true);
press(1);
assert.equal(c.progress.textContent,"Decision 2 of 3");
assert.match(c.feedback.textContent,/independent contact/);
press(0);
assert.equal(c.progress.textContent,"Decision 3 of 3");
press(0);
assert.equal(c.progress.textContent,"Decision 3 of 3");
assert.match(c.feedback.textContent,/traceable decision/);
press(2);
assert.equal(c.progress.textContent,"Drill complete");
assert.equal(c.record.hidden,false);
assert.equal(c.choices.children.length,0);
c.restart.click();
assert.equal(c.progress.textContent,"Decision 1 of 3");
assert.equal(c.record.hidden,true);
assert.equal(c.feedback.textContent,"");
assert.doesNotMatch(html,/<(?:iframe|form|img|link)\b|<script\s+src=/i);
assert.doesNotMatch(script,/\b(?:fetch|XMLHttpRequest|localStorage|sessionStorage|WebSocket)\b/);
console.log("PASS: all three retry paths, successful completion, restart, and no network or storage APIs.");
