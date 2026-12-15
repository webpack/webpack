(function (first, second) {
    var saved = arguments[0];
    first = "changed";
    arguments[1] = 7;
    console.log(first, second, saved, arguments[0], arguments[1]);
})("original", 2);
var readers = [];
(function (value) {
    function read() { return value; }
    readers.push(read);
    value = 3;
})(2);
console.log(readers[0]());
function record(value) { console.log(value); return value; }
(function (value = record("default effect")) {} )();
