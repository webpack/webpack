function pure() {}
function operand(name) {
	console.log(name);
	return {
		[Symbol.toPrimitive](hint) {
			console.log(name + ":" + hint);
			if (variant === "throw") throw new Error("coercion");
			if (variant === "symbol") return Symbol(name);
			if (variant === name + "-bigint") return BigInt(1);
			if (variant === "fraction") return 0.5;
			if (variant === "negative") return -1;
			if (variant === "infinity") return Infinity;
			return name === "a" ? 0 : 2;
		}
	};
}
function a() { return operand("a"); }
function b() { return operand("b"); }
function c() { return operand("c"); }
