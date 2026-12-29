// _shared/downlevel/block-scoping.js compiled by Babel 7.29.21, preset-env 7.29.20 for ie 11.
var calls = [];
var _loop = function _loop(i) {
  if (i === 1) return 1;
  var j = i * 2;
  calls.push(function () {
    return [i, j++, j].join();
  });
};
for (var i = 0, n = 3; i < n; i++) {
  if (_loop(i)) continue;
}
{
  var _calls = "inner";
  {
    var _calls2 = "deep";
    console.log(_calls2);
  }
  console.log(_calls);
}
var find = function find() {
  var _loop2 = function _loop2(_i) {
      var read = function read() {
        return _i;
      };
      if (read() === 3) return {
        v: read
      };
    },
    _ret;
  for (var _i = 0; _i < 5; _i++) {
    _ret = _loop2(_i);
    if (_ret) return _ret.v;
  }
};
switch (1) {
  case 1:
    {
      var _x = "case";
      console.log(_x);
    }
  default:
    var x = "default";
    console.log(x);
}
var loop = 0;
var _loop3 = function _loop3() {
  var fresh;
  var k = loop++;
  if (k) fresh = k;
  calls.push(function () {
    return String(fresh);
  });
};
while (loop < 3) {
  _loop3();
}
console.log(calls.map(function (call) {
  return call();
}).join("|"), find()());
try {
  throw 1;
} catch (e) {
  var f = e;
  {
    var _e = 2;
    console.log(_e, f);
  }
}