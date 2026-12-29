// _shared/downlevel/default-and-rest-parameters.js compiled by swc 1.15.47, target es5.
function _array_like_to_array(arr, len) {
    if (len == null || len > arr.length) len = arr.length;
    for(var i = 0, arr2 = new Array(len); i < len; i++)arr2[i] = arr[i];
    return arr2;
}
function _array_with_holes(arr) {
    if (Array.isArray(arr)) return arr;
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
function _unsupported_iterable_to_array(o, minLen) {
    if (!o) return;
    if (typeof o === "string") return _array_like_to_array(o, minLen);
    var n = Object.prototype.toString.call(o).slice(8, -1);
    if (n === "Object" && o.constructor) n = o.constructor.name;
    if (n === "Map" || n === "Set") return Array.from(n);
    if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _array_like_to_array(o, minLen);
}
var log = [];
var next = function next(x) {
    log.push(x);
    return x;
};
function defaults() {
    var _0 = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : void 0, _1 = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : void 0, _2 = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : void 0;
    for(var _len = arguments.length, _3 = new Array(_len > 3 ? _len - 3 : 0), _key = 3; _key < _len; _key++){
        _3[_key - 3] = arguments[_key];
    }
    var _ref = [
        _0,
        _1,
        _2,
        _3
    ], _ref1 = _to_array(_ref), tmp = _ref1[0], a = tmp === void 0 ? next(1) : tmp, _rest = _ref1.slice(1), _rest1 = _to_array(_rest), tmp1 = _rest1[0], _ref2 = tmp1 === void 0 ? {} : tmp1, _rest2 = _rest1.slice(1), _ref_b = _ref2.b, b = _ref_b === void 0 ? next(2) : _ref_b, others = _object_without_properties(_ref2, [
        "b"
    ]), _rest3 = _to_array(_rest2), tmp2 = _rest3[0], _ref3 = _to_array(tmp2 === void 0 ? [] : tmp2), tmp3 = _ref3[0], c = tmp3 === void 0 ? a : tmp3, tail = _ref3.slice(1), _rest4 = _rest3.slice(1), _rest5 = _sliced_to_array(_rest4, 1), rest = _rest5[0];
    return [
        a,
        b,
        others,
        c,
        tail,
        rest
    ];
}
console.log(JSON.stringify([
    defaults(),
    defaults(undefined, {
        b: null,
        d: 4
    }, [
        undefined,
        5,
        6
    ], 7, 8),
    defaults(null, {
        b: 0
    }, [
        9
    ])
]));
var early = function early(a) {
    var b = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : a ? "set" : "unset";
    if (b === "unset") return a;
    return b;
};
console.log(early(0), early(1), early(0, "x"), log.join());
function shadow(x) {
    var y = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : function() {
        return x;
    };
    var x = 2;
    return [
        x,
        y()
    ];
}
console.log(shadow(1).join());
