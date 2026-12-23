(function () {
    var __proto__ = null;
    var o = { __proto__ };
    console.log(
        Object.getPrototypeOf(o) === Object.prototype,
        Object.prototype.hasOwnProperty.call(o, "__proto__"),
        o.__proto__ === null
    );
})();