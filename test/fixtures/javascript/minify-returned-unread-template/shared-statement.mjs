var log = [];
function value(label) {
 return { toString: function () { log.push(label); return label; } };
}
(function (first, second) {
 log.push("shared");
 return `${first}${second}`;
})(value("a"), value("b"));
export const fence = 0;
log.push("shared");
export const rightFence = 0;
console.log(log.join(","));
