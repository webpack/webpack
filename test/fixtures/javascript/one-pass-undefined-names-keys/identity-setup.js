(function () {
 var print = console.log.bind(console);
 var saved = Array.prototype.toString;
 var arrays = [];
 Array.prototype.toString = function () {
  arrays.push(this);
  return saved.call(this);
 };
 console.capture = function (label, value) {
  print(label, String(value), this === console);
 };
 console.report = function () {
  print("identities", arrays.length, arrays[0] !== arrays[1]);
  Array.prototype.toString = saved;
 };
})();
