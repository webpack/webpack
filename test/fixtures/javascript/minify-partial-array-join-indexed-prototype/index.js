var result;
try {
	Array.prototype[2] = "inherited";
	result = [unknown(), 1, , 2, 3, "foo", "bar"].join(",");
} finally { delete Array.prototype[2]; }
console.log(result);
