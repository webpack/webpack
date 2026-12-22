var e = 'outer';
var First = class First { static prop = e; static Nested = class extends First {}; };
console.log(First.prop, Object.getPrototypeOf(First.Nested.prototype) === First.prototype);
var Second = class Second { static Nested = class extends Second {}; };
console.log(Object.getPrototypeOf(Second.Nested.prototype) === Second.prototype);
var events = [];
function key(name) { return { toString: function() { events.push(name); return name; } }; }
try { var Invalid = class Invalid { static [key('prototype')] = class extends Invalid {}; }; } catch (error) { console.log(error.name); }
var Instance = class Instance { [key('instance')]() {} static Nested = class extends Instance {}; };
console.log(typeof new Instance().instance, Object.getPrototypeOf(Instance.Nested.prototype) === Instance.prototype, events.join(','));
try { var DeadZone = class DeadZone { static Nested = class DeadZone extends DeadZone {}; }; } catch (error) { console.log(error.name); }
