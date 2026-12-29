// _shared/downlevel/logical-assignment.js compiled by swc 1.15.47, target es5.
var log = [];
var box = {
    get v () {
        log.push("get");
        return this.x;
    },
    set v (y){
        log.push("set" + y);
        this.x = y;
    }
};
var of = function of() {
    log.push("of");
    return box;
};
for(var _i = 0, _iter = [
    null,
    0,
    1
]; _i < _iter.length; _i++){
    var start = _iter[_i];
    var _of, _v, _of1, _v1, _of2, _ref, _box, _y;
    box.x = start;
    (_v = (_of = of()).v) !== null && _v !== void 0 ? _v : _of.v = "n";
    console.log(box.x);
    box.x = start;
    (_of1 = of())[_v1 = "v"] || (_of1[_v1] = "o");
    console.log(box.x);
    box.x = start;
    (_of2 = of()).v && (_of2.v = "a");
    console.log(box.x);
    var local = start;
    local !== null && local !== void 0 ? local : local = log.push("local");
    local || (local = "or");
    local && (local = local + 1);
    if (local !== null && local !== void 0 ? local : local = 0) console.log(local);
    console.log((_ref = (_y = (_box = box).y) !== null && _y !== void 0 ? _y : _box.y = start) !== null && _ref !== void 0 ? _ref : "none");
}
console.log(log.join());
