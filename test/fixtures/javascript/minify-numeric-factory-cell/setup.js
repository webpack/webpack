Function.prototype[Symbol.toPrimitive] = function (hint) {
 console.log("key", hint, this.length, this(2));
 return "method";
};
