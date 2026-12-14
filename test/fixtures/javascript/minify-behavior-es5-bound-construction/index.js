function Value(first, second) { this.total = first + second; }
Value.prototype.kind = "value";
var ignored = { total: 100 };
var Bound = Value.bind(ignored, 2);
var result = new Bound(3);
console.log(result.total, result.kind, result instanceof Value, result instanceof Bound, ignored.total);
function ReturnObject(value) { this.value = 1; return { value: value }; }
function ReturnPrimitive(value) { this.value = value; return 1; }
var ObjectBound = ReturnObject.bind(ignored, 6);
var PrimitiveBound = ReturnPrimitive.bind(ignored, 7);
console.log(new ObjectBound().value, new PrimitiveBound().value, ignored.total);
var Twice = Bound.bind(null, 4);
console.log(new Twice().total);
