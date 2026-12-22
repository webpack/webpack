function check(Component) { var value = Component.prototype; return !!(value && value.flag); }
let events = [];
function source(value) { return { get prototype() { events.push("prototype"); return value; } }; }
console.log(check(source(null)));
console.log(check(source({ get flag() { events.push("flag"); return 7; } })));
try { check({ get prototype() { events.push("throw"); throw Error("getter"); } }); } catch (error) { console.log(error.message); }
console.log(events.join(","));
function observed(Component) { var value = Component.prototype; globalThis.read = () => value; return !!(value && value.flag); }
console.log(observed(source({flag: 1})), globalThis.read().flag);
function twice(Component) { var value = Component.prototype; return !!(value && value.flag); }
console.log(twice(source({flag: 2})), twice(source({flag: 0})));
