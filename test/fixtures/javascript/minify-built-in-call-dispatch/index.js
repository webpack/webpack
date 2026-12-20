console.log(
	Boolean(0), Number("3"), String(1), String?.(2), new String("x").valueOf(),
	RegExp("a").test("a"), new RegExp("b").test("b"), typeof Symbol("x"),
	String(BigInt(2n)), Math.pow(3, 2), Math.max.apply(null, [1, 2]),
	Array.of(3), [1, 2].join("-"), [1]["concat"](2), "a"?.concat("b")
);
console.log((function (Boolean, Math) {
	return [Boolean(0), Math.pow(3, 2)];
})(String, { pow: Math.min }));
