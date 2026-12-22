function replacement(key) {
  var expression = /[=:]/g;
  var lookup = { '=': '=0', ':': '=2' };
  return key.replace(expression, function(match) { return lookup[match]; });
}
var key = { get replace() { console.log('get'); return function(expression, fn) { console.log(expression.lastIndex); expression.lastIndex = 5; return fn('='); }; } };
console.log(replacement(key), replacement(key));
function reused(text) { var expression = /a/g; return expression.test(text) + ':' + expression.lastIndex + ':' + expression.test(text); }
console.log(reused('aba'));
function captured() { var expression = /a/g; return function(text) { return expression.test(text); }; }
var test = captured(); console.log(test('a'), test('a'));
function looped() { var expression = /a/g; for (var i = 0; i < 2; i++) console.log(expression.test('a')); }
looped();
function pinned() { var expression = /a/g; eval('expression.lastIndex = 1'); return expression.test('a'); }
console.log(pinned());
function written() { var expression = /a/g; expression = /b/g; return expression.test('b'); }
console.log(written());
function constructor() { var expression = new RegExp('a', 'g'); console.log('created'); return expression.test('a'); }
console.log(constructor());
