// _shared/downlevel/destructuring.js compiled by swc 1.15.47, target es5.
function _array_like_to_array(arr, len) {
    if (len == null || len > arr.length) len = arr.length;
    for(var i = 0, arr2 = new Array(len); i < len; i++)arr2[i] = arr[i];
    return arr2;
}
function _array_with_holes(arr) {
    if (Array.isArray(arr)) return arr;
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
function _instanceof(left, right) {
    "@swc/helpers - instanceof";
    if (right != null && typeof Symbol !== "undefined" && right[Symbol.hasInstance]) {
        return !!right[Symbol.hasInstance](left);
    } else return left instanceof right;
}
function _iterable_to_array(iter) {
    if (typeof Symbol !== "undefined" && iter[Symbol.iterator] != null || iter["@@iterator"] != null) {
        return Array.from(iter);
    }
}
function _iterable_to_array_limit(arr, i) {
    var _i = arr == null ? null : typeof Symbol !== "undefined" && arr[Symbol.iterator] || arr["@@iterator"];
    if (_i == null) return;
    var _arr = [];
    var _n = true;
    var _d = false;
    var _s, _e;
    try {
        for(_i = _i.call(arr); !(_n = (_s = _i.next()).done); _n = true){
            _arr.push(_s.value);
            if (i && _arr.length === i) break;
        }
    } catch (err) {
        _d = true;
        _e = err;
    } finally{
        try {
            if (!_n && _i["return"] != null) _i["return"]();
        } finally{
            if (_d) throw _e;
        }
    }
    return _arr;
}
function _non_iterable_rest() {
    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _object_without_properties(source, excluded) {
    if (source == null) return {};
    var target = {}, sourceKeys, key, i;
    if (typeof Reflect !== "undefined" && Reflect.ownKeys) {
        sourceKeys = Reflect.ownKeys(Object(source));
        for(i = 0; i < sourceKeys.length; i++){
            key = sourceKeys[i];
            if (excluded.indexOf(key) >= 0) continue;
            if (!Object.prototype.propertyIsEnumerable.call(source, key)) continue;
            target[key] = source[key];
        }
        return target;
    }
    target = _object_without_properties_loose(source, excluded);
    if (Object.getOwnPropertySymbols) {
        sourceKeys = Object.getOwnPropertySymbols(source);
        for(i = 0; i < sourceKeys.length; i++){
            key = sourceKeys[i];
            if (excluded.indexOf(key) >= 0) continue;
            if (!Object.prototype.propertyIsEnumerable.call(source, key)) continue;
            target[key] = source[key];
        }
    }
    return target;
}
function _object_without_properties_loose(source, excluded) {
    if (source == null) return {};
    var target = {}, sourceKeys = Object.getOwnPropertyNames(source), key, i;
    for(i = 0; i < sourceKeys.length; i++){
        key = sourceKeys[i];
        if (excluded.indexOf(key) >= 0) continue;
        if (!Object.prototype.propertyIsEnumerable.call(source, key)) continue;
        target[key] = source[key];
    }
    return target;
}
function _sliced_to_array(arr, i) {
    return _array_with_holes(arr) || _iterable_to_array_limit(arr, i) || _unsupported_iterable_to_array(arr, i) || _non_iterable_rest();
}
function _to_array(arr) {
    return _array_with_holes(arr) || _iterable_to_array(arr) || _unsupported_iterable_to_array(arr) || _non_iterable_rest();
}
function _to_primitive(input, hint) {
    if (_type_of(input) !== "object" || input === null) return input;
    var prim = input[Symbol.toPrimitive];
    if (prim !== undefined) {
        var res = prim.call(input, hint || "default");
        if (_type_of(res) !== "object") return res;
        throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return (hint === "string" ? String : Number)(input);
}
function _to_property_key(arg) {
    var key = _to_primitive(arg, "string");
    return _type_of(key) === "symbol" ? key : String(key);
}
function _type_of(obj) {
    "@swc/helpers - typeof";
    return obj && typeof Symbol !== "undefined" && obj.constructor === Symbol ? "symbol" : typeof obj;
}
function _unsupported_iterable_to_array(o, minLen) {
    if (!o) return;
    if (typeof o === "string") return _array_like_to_array(o, minLen);
    var n = Object.prototype.toString.call(o).slice(8, -1);
    if (n === "Object" && o.constructor) n = o.constructor.name;
    if (n === "Map" || n === "Set") return Array.from(n);
    if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _array_like_to_array(o, minLen);
}
var log = [];
var _obj;
var source = (_obj = {
    get a () {
        log.push("a");
        return undefined;
    },
    b: {
        c: [
            1,
            null,
            3
        ]
    }
}, _define_property(_obj, "k" + 1, 5), _define_property(_obj, "z", 0), _obj);
var _key = "k" + 1, _source_a = source.a, a = _source_a === void 0 ? log.push("default") : _source_a, _source_b = source.b, _source_b_c = _to_array(_source_b.c), first = _source_b_c[0], tmp = _source_b_c[1], second = tmp === void 0 ? 9 : tmp, others = _source_b_c.slice(2), computed = source[_key], remaining = _object_without_properties(source, [
    "a",
    "b",
    _to_property_key(_key)
]);
console.log(a, first, second, others, computed, JSON.stringify(remaining));
var x = 1, y = 2;
var ref;
ref = [
    y,
    x
], x = ref[0], y = ref[1], ref;
var ref1, ref2;
ref1 = {
    x: x + 1
}, x = ref1.x, ref2 = ref1.q, y = ref2 === void 0 ? 7 : ref2, ref1;
var target = {};
var ref3;
ref3 = _sliced_to_array("uv", 2), target.p = ref3[0], target["r"] = ref3[1], ref3;
console.log(x, y, JSON.stringify(target));
var closes = _define_property({}, Symbol.iterator, function() {
    return {
        next: function next() {
            return {
                done: false,
                value: 4
            };
        },
        return: function _return() {
            log.push("closed");
            return {};
        }
    };
});
var _closes = _sliced_to_array(closes, 1), one = _closes[0];
for(var _i = 0, _iter = [
    [
        "m",
        {
            v: 1
        }
    ],
    [
        "n"
    ]
]; _i < _iter.length; _i++){
    var _iter__i = _sliced_to_array(_iter[_i], 2), key = _iter__i[0], tmp1 = _iter__i[1], _ref = tmp1 === void 0 ? {} : tmp1, _ref_v = _ref.v, v = _ref_v === void 0 ? "none" : _ref_v;
    console.log(one, key, v);
}
try {
    var missing = null.missing;
    console.log(missing);
} catch (error) {
    console.log(_instanceof(error, TypeError));
}
console.log(log.join());
