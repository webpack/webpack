var held = "2";
console.log(
	("a" | 1e21) | 0,
	true | 1e21 | NaN,
	1 | ("a" | 1e21),
	null ^ 1e21 ^ 3,
	"a" | 1e21 | 1 | held,
	held | 1e21 | 1
);
