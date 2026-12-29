// _shared/downlevel/class-fields.js compiled by swc 1.15.47, target es5.
function _assert_this_initialized(self) {
    if (self === void 0) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    return self;
}
function _call_super(_this, derived, args) {
    derived = _get_prototype_of(derived);
    return _possible_constructor_return(_this, _is_native_reflect_construct() ? Reflect.construct(derived, args || [], _get_prototype_of(_this).constructor) : derived.apply(_this, args));
}
function _class_call_check(instance, Constructor) {
    if (!(instance instanceof Constructor)) throw new TypeError("Cannot call a class as a function");
}
function _defineProperties(target, props) {
    for(var i = 0; i < props.length; i++){
        var descriptor = props[i];
        descriptor.enumerable = descriptor.enumerable || false;
        descriptor.configurable = true;
        if ("value" in descriptor) descriptor.writable = true;
        Object.defineProperty(target, descriptor.key, descriptor);
    }
}
function _create_class(Constructor, protoProps, staticProps) {
    if (protoProps) _defineProperties(Constructor.prototype, protoProps);
    if (staticProps) _defineProperties(Constructor, staticProps);
    return Constructor;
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
function _get_prototype_of(o) {
    _get_prototype_of = Object.setPrototypeOf ? Object.getPrototypeOf : function getPrototypeOf(o) {
        return o.__proto__ || Object.getPrototypeOf(o);
    };
    return _get_prototype_of(o);
}
function _inherits(subClass, superClass) {
    if (typeof superClass !== "function" && superClass !== null) {
        throw new TypeError("Super expression must either be null or a function");
    }
    subClass.prototype = Object.create(superClass && superClass.prototype, {
        constructor: {
            value: subClass,
            writable: true,
            configurable: true
        }
    });
    if (superClass) _set_prototype_of(subClass, superClass);
}
function _is_native_reflect_construct() {
    try {
        var result = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {}));
    } catch (_) {}
    return (_is_native_reflect_construct = function() {
        return !!result;
    })();
}
function _possible_constructor_return(self, call) {
    if (call && (_type_of(call) === "object" || typeof call === "function")) return call;
    return _assert_this_initialized(self);
}
function _set_prototype_of(o, p) {
    _set_prototype_of = Object.setPrototypeOf || function setPrototypeOf(o, p) {
        o.__proto__ = p;
        return o;
    };
    return _set_prototype_of(o, p);
}
function _type_of(obj) {
    "@swc/helpers - typeof";
    return obj && typeof Symbol !== "undefined" && obj.constructor === Symbol ? "symbol" : typeof obj;
}
var _computedKey;
var log = [];
var note = function note(x) {
    log.push(x);
    return x;
};
_computedKey = note("key");
var _computedKey1 = _computedKey;
var Base = function Base() {
    "use strict";
    var _this = this;
    _class_call_check(this, Base);
    _define_property(this, "a", note("a"));
    _define_property(this, _computedKey1, 1);
    _define_property(this, "arrow", function() {
        return _this.a;
    });
};
_define_property(Base, "s", note("static"));
(function() {
    Base.block = Base.s + "block";
    note("block");
})();
var Child = /*#__PURE__*/ function(Base) {
    "use strict";
    _inherits(Child, Base);
    function Child(x) {
        _class_call_check(this, Child);
        var _this;
        note("before");
        _this = _call_super(this, Child), _define_property(_this, "b", _this.a + "b"), _define_property(_this, "a", undefined);
        note("after");
        _this.x = x;
        return _this;
    }
    return Child;
}(Base);
var child = new Child(5);
console.log(Object.keys(child).join(), child.b, child.a, child.arrow.call(null), Base.block, log.join());
var Setter = /*#__PURE__*/ function() {
    "use strict";
    function Setter() {
        _class_call_check(this, Setter);
    }
    _create_class(Setter, [
        {
            key: "v",
            set: function set(x) {
                log.push("setter");
            }
        }
    ]);
    return Setter;
}();
var Defines = /*#__PURE__*/ function(Setter) {
    "use strict";
    _inherits(Defines, Setter);
    function Defines() {
        _class_call_check(this, Defines);
        var _this;
        _this = _call_super(this, Defines, arguments), _define_property(_this, "v", 1);
        return _this;
    }
    return Defines;
}(Setter);
console.log(Object.keys(new Defines()).join(), Child.s);
