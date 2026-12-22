function make(value) {
  return function(other) {
    if (false) console.log(value);
    var unused = console.log(value);
    return other;
  };
}
var first = make('first');
var second = make('second');
console.log(first('L'), first('R'), second('S'));
function cached(value) {
  var body = function(other) {
    if (false) console.log(value);
    console.log(value);
    return other;
  };
  return [body, body];
}
var pair = cached('retained');
console.log(pair[0]('A'), pair[1]('B'));
