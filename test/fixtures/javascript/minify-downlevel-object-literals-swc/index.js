// _shared/downlevel/object-literals.js compiled by swc 1.15.47, target es5.
function _define_enumerable_properties(obj, descs) {
    for(var key in descs){
        var desc = descs[key];
        desc.configurable = desc.enumerable = true;
        if ("value" in desc) desc.writable = true;
        Object.defineProperty(obj, key, desc);
    }
    if (Object.getOwnPropertySymbols) {
        var objectSymbols = Object.getOwnPropertySymbols(descs);
        for(var i = 0; i < objectSymbols.length; i++){
            var sym = objectSymbols[i];
            var desc = descs[sym];
            desc.configurable = desc.enumerable = true;
            if ("value" in desc) desc.writable = true;
            Object.defineProperty(obj, sym, desc);
        }
    }
    return obj;
}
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
var log = [];
var key = function key(x) {
    log.push(x);
    return x;
};
var a = 1;
var base = {
    hi: function hi() {
        return "base" + this.v;
    }
};
var _obj, _mutatorMap = {};
var object = (_obj = {
    a: a
}, _define_property(_obj, key("k"), key("v")), _mutatorMap[key("g")] = _mutatorMap[key("g")] || {}, _mutatorMap[key("g")].get = function() {
    return this.a;
}, _mutatorMap["g"] = _mutatorMap["g"] || {}, _mutatorMap["g"].set = function(v) {
    this.a = v;
}, _define_property(_obj, "method", function method() {
    return this.a;
}), _define_property(_obj, "quoted-name", 2), _define_property(_obj, "async", 3), _define_property(_obj, "v", 7), _define_enumerable_properties(_obj, _mutatorMap), _obj);
var child = {
    __proto__: base,
    v: 1,
    hi: function hi() {
        return "own" + this.v;
    }
};
object.g = 5;
console.log(JSON.stringify(object), object.method(), child.hi(), Object.keys(child).join(), log.join());
