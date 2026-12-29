// _shared/downlevel/block-scoping.js compiled by swc 1.15.47, target es5.
function _type_of(obj) {
    "@swc/helpers - typeof";
    return obj && typeof Symbol !== "undefined" && obj.constructor === Symbol ? "symbol" : typeof obj;
}
var _loop = function(i, n) {
    if (i === 1) return "continue";
    var j = i * 2;
    calls.push(function() {
        return [
            i,
            j++,
            j
        ].join();
    });
}, _loop1 = function() {
    var fresh = void 0;
    var k = loop++;
    if (k) fresh = k;
    calls.push(function() {
        return String(fresh);
    });
};
var calls = [];
for(var i = 0, n = 3; i < n; i++)_loop(i, n);
{
    var calls1 = "inner";
    {
        var calls2 = "deep";
        console.log(calls2);
    }
    console.log(calls1);
}var find = function find() {
    var _loop = function(i) {
        var read = function read() {
            return i;
        };
        if (read() === 3) return {
            v: read
        };
    };
    for(var i = 0; i < 5; i++){
        var _ret = _loop(i);
        if (_type_of(_ret) === "object") return _ret.v;
    }
};
switch(1){
    case 1:
        {
            var x = "case";
            console.log(x);
        }
    default:
        var x1 = "default";
        console.log(x1);
}
var loop = 0;
while(loop < 3)_loop1();
console.log(calls.map(function(call) {
    return call();
}).join("|"), find()());
try {
    throw 1;
} catch (e) {
    var f = e;
    {
        var _$e = 2;
        console.log(_$e, f);
    }
}
