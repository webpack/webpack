try {
	throw { name: "n" };
} catch ({ name: c, message: a = "none" }) {
	console.log(c, a);
}
class a {}
console.log((a, "end"));
