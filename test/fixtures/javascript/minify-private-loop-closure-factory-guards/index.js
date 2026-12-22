(function() {
  var callbacks = [];
  function make(value) { return function() { return value; }; }
  for (var i = 0; i < 3; i++) callbacks.push(make(i));
  console.log(callbacks[0](), callbacks[1](), callbacks[2](), callbacks[0].name, callbacks[0] === callbacks[1]);
})();
(function() {
  var events = [], i = 1, record = {}, key = { toString: function() { events.push('key'); i = 2; return 'x'; } };
  function make(value) { return function() { return value; }; }
  for (var once = 0; once < 1; once++) record[key] = make((events.push('arg:' + i), i));
  console.log(events.join(','), record.x(), record.x.name);
})();
(function() {
  var callbacks = [];
  function make(value) { return function() { return eval('value'); }; }
  for (var i = 0; i < 3; i++) callbacks.push(make(i));
  console.log(callbacks[0](), callbacks[1](), callbacks[2]());
})();
(function() {
  var callbacks = [];
  function make(value) { return () => arguments.callee; }
  for (var i = 0; i < 2; i++) callbacks.push(make(i));
  console.log(callbacks[0]() === callbacks[1]());
})();
var calls = 0, cell;
Object.defineProperty(this, 'factory', { configurable: true, get: function() { return function() { calls++; return 'substitute'; }; }, set: function(value) { cell = value; } });
var factory = function(value) { return function() { return value; }; };
for (var count = 0; count < 2; count++) {
  var result = factory(count);
  console.log(typeof result, typeof result === 'function' ? result() : result);
}
console.log(calls, typeof cell);
