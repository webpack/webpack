var events = [];
var direct = 0, getter = 1, keyed = 2;
function step() { direct++; getter++; keyed++; return true; }
function run(flag) {
 if (flag) return;
 else { var left = 2; while (step() && --left > 0) { direct += 10; getter += 10; keyed += 10; } }
}
run(true);
function pureCallee() { events.push("callee"); return function(value) { return value + 1; }; }
pureCallee()(direct);
var holder = { tag: "receiver", get method() { events.push("get:" + this.tag); return function(value) { events.push("argument:" + value); }; } };
holder.method(getter);
var receiver = { tag: "key-receiver", method: function(value) { events.push(this.tag + ":" + value); } };
receiver[(events.push("key"), "method")](keyed);
console.log(events.join(","), "after");
