for (let a of [5, 6]) (a = 1), console.log(a);
for (let a in { x: 1 }) (a = 2), console.log(a);
var fns = [];
for (let a of [5, 6]) {
	a = a + 1;
	fns.push(() => a);
}
console.log(fns.map((fn) => fn()).join());
try {
	for (let v of Object.keys([v])) console.log(v);
} catch (error) {
	console.log(error.name);
}
