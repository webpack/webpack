var events = [];
function Target(value) { events.push("target:" + value); this.value = value; }
function Replacement(value) { events.push("replacement:" + value); this.value = value; }
function effect(value) { events.push(value); return value; }
var Alias = Target;
var result;
var out = {
 set Constructor(value) { events.push(value === Target); Alias = Replacement; },
 set instance(value) { result = value; events.push("instance"); }
};
events.push("before");
out.Constructor = Alias;
out.instance = new Alias(effect("first"), effect("extra"));
console.log(events.join(","), result.value, result instanceof Replacement);
