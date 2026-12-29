// _shared/downlevel/for-of.js compiled by swc 1.15.47, target es5.
function _define_property(obj, key, value) {
    if (key in obj) {
        Object.defineProperty(obj, key, {
            value: value,
            enumerable: true,
            configurable: true,
            writable: true
        });
    } else obj[key] = value;
    return obj;
}
var _loop = function(_i1, _iter1) {
    var i = _iter1[_i1];
    calls.push(function() {
        return i;
    });
    i += 10;
};
var log = [];
var iterate = function iterate(fail) {
    return _define_property({}, Symbol.iterator, function() {
        var i = 0;
        return {
            next: function next() {
                return {
                    value: i,
                    done: i++ > 3
                };
            },
            return: function _return() {
                log.push("return" + fail);
                return {};
            }
        };
    });
};
var run = function run(kind) {
    var found = [];
    var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
    try {
        outer: for(var _iterator = iterate(kind)[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true){
            var value = _step.value;
            var _iteratorNormalCompletion1 = true, _didIteratorError1 = false, _iteratorError1 = undefined;
            try {
                for(var _iterator1 = "ab"[Symbol.iterator](), _step1; !(_iteratorNormalCompletion1 = (_step1 = _iterator1.next()).done); _iteratorNormalCompletion1 = true){
                    var other = _step1.value;
                    if (other === "b") continue outer;
                    if (kind === "break" && value === 2) break outer;
                    if (kind === "return" && value === 1) return found;
                    if (kind === "throw" && value === 1) throw new Error("thrown");
                    found.push(value + other);
                }
            } catch (err) {
                _didIteratorError1 = true;
                _iteratorError1 = err;
            } finally{
                try {
                    if (!_iteratorNormalCompletion1 && _iterator1.return != null) {
                        _iterator1.return();
                    }
                } finally{
                    if (_didIteratorError1) {
                        throw _iteratorError1;
                    }
                }
            }
        }
    } catch (err) {
        _didIteratorError = true;
        _iteratorError = err;
    } finally{
        try {
            if (!_iteratorNormalCompletion && _iterator.return != null) {
                _iterator.return();
            }
        } finally{
            if (_didIteratorError) {
                throw _iteratorError;
            }
        }
    }
    return found;
};
for(var _i = 0, _iter = [
    "all",
    "break",
    "return",
    "throw"
]; _i < _iter.length; _i++){
    var kind = _iter[_i];
    try {
        console.log(kind, run(kind).join());
    } catch (error) {
        console.log(error.message);
    }
}
var calls = [];
for(var _i1 = 0, _iter1 = [
    1,
    2,
    3
]; _i1 < _iter1.length; _i1++)_loop(_i1, _iter1);
console.log(calls.map(function(call) {
    return call();
}).join(), log.join());
