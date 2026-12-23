var events = [];
function traverse(node) {
  var step = function(object) { var next = object.data; return next && next.a != next.b; };
  for (; step(node);) node = node.data;
  return node;
}
var tail = { data: null, a: 1, b: 1, value: 'end' };
var link = { data: tail, a: { valueOf: function() { events.push('valueOf'); return 1; } }, b: 2 };
var head = { get data() { events.push('data'); return link; } };
console.log(traverse(head) === link, events.join(','));
function collect(values) {
  var saved = [], run = function(value) {
    var cell = value;
    saved.push({ read: function() { return cell; }, receiver: function() { return this.base + cell; } });
  };
  for (var i = 0; i < values.length; i++) run(values[i]);
  return saved;
}
var cells = collect([2, 5]);
console.log(cells[0].read(), cells[1].read(), cells[0].receiver.call({ base: 10 }), cells[1].receiver.call({ base: 20 }));
function identities() {
  var call = function() { return arguments.callee; }, out = [];
  for (var i = 0; i < 2; i++) out.push(call());
  return out[0] === out[1];
}
console.log(identities());
