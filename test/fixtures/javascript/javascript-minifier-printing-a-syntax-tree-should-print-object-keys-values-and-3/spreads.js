console.log(
	"order",
	Object.keys({ ...{ 2: "two", 1: "one", beta: 1, alpha: 2 } }).join("|")
);
console.log("prototype", Object.keys({ ...{ __proto__: null, a: 1 } }).join());
console.log("array", Object.keys([, "x", , "y"]).join("/"));
console.log("string", Object.keys("ab").join("-"));
console.log("values", Object.values([1, 2]).join("|"));
console.log("entries", Object.entries([1, 2]).join("|"));
