var first = make();
var second = make();
console.log(first(1), first(2), second(5), make(value => value * 2)(3), make.length);
