var log = [];
function f0(a, b, c, k, x, o) { if (a(), !b(x / 2 + "'") ? k() : 0, !c(x / 2 + "'")) k() } f0(function(){}, function(){ return 0 }, function(){ return 0 }, function () { log.push("k") }, 4, {});
function f1(a, b, c, k, x, o) { if (a(), !b(o.in / 2 + "'") ? k() : 0, !c(o.in / 2 + "'")) k() } f1(function(){}, function(){ return 0 }, function(){ return 0 }, function () { log.push("k") }, 4, { in: 6 });
function f2(a, b, c, k, x, o) { if (a(), !b((x) / 2 + "'") ? k() : 0, !c((x) / 2 + "'")) k() } f2(function(){}, function(){ return 0 }, function(){ return 0 }, function () { log.push("k") }, 4, {});
var aña = 4; function f3(a, b, c, k) { if (a(), !b(aña / 2 + "'") ? k() : 0, !c(aña / 2 + "'")) k() } f3(function(){}, function(){ return 0 }, function(){ return 0 }, function () { log.push("k") });
console.log(log.join());
