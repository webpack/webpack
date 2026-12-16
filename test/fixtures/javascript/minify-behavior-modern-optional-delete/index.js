var object = { a: 1, b: 2 };
console.log(delete object?.a, object.a, object.b);
console.log(delete object?.["b"], object.b);
var absent = null;
console.log(delete absent?.a);
