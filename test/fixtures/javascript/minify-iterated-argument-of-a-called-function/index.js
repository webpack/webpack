var log = [];
var step = 1;
var count = 0;
(function (text) {
	for (var key in text) count++;
})(step++ + "object");
log.push(count);
count = 0;
(function (text) {
	for (var item of text) count++;
})(step++ + "object");
log.push(count);
var keys = "";
(function (text) {
	for (var key in text) keys += key;
})("x" + step++);
log.push(keys);
(function (text) {})(step++ + "unread");
log.push(step);
console.log(log.join(","));
