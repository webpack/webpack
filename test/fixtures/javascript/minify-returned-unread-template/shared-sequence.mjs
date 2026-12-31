var log = [];
function value(label) {
 return { toString: function () { log.push(label); return label; } };
}
(function (first, second) {
 log.push("s1"), log.push("s2");
 return `${first}${second}`;
})(value("a"), value("b"));
log.push("s1"), log.push("s2");
console.log(log.join(","));
