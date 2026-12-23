var stored = [];
(function () {
 function self(value) { stored.push(self); console.log("self", self.name, self.length, value); }
 self("keep");
})();
console.log("retained", stored.pop().name);
(function () {
 function changed() { stored.push(() => changed); }
 changed();
 changed = function replacement() {};
 console.log("write", stored.pop()() === changed);
})();
(function () {
 function pinned() { stored.push(pinned); }
 pinned();
 eval("pinned = function replacement() {};");
 console.log("eval", stored.pop() === pinned, pinned.name);
})();
(function () {
 function repeated() { stored.push(repeated); }
 for (var i = 0; i < 2; i++) repeated();
})();
console.log("loop", stored.pop() === stored.pop());
(function () {
 function Construct() { this.self = Construct; }
 var value = new Construct();
 console.log("constructor", value.self.name, typeof value.self.prototype);
})();
(function () {
 function property() { stored.push(property); }
 var holder = { method: property };
 holder.method();
 console.log("property", stored.pop() === holder.method);
})();
