var NaN;
console.log(undefined, Infinity, Infinity * undefined);
console.log(2, 3, Infinity * undefined);
function show(NaN) {
 console.log(NaN, undefined, Infinity, Infinity * undefined);
 console.log(undefined, Infinity, Math.max(1, Infinity * undefined));
}
show(7);
console.log(undefined, Infinity, Infinity * undefined);
