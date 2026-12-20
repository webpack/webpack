var log = [];
function f4(a, b, c, k, x) { if (a(), !b(x[0] / 2 + "'") ? k() : 0, !c(x[0] / 2 + "'")) k() } f4(function(){}, function(){ return 0 }, function(){ return 0 }, function () { log.push("k") }, [4]);
function* g5(a, b, c, k) { if (a(), !b(yield /'x/) ? k() : 0, !c(1)) k() } var it = g5(function(){}, function(){ return 0 }, function(){ return 0 }, function () { log.push("k") }); it.next(); it.next();
console.log(log.join());
