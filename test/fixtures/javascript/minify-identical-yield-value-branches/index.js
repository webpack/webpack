function* same() {
	return (yield "test") ? yield "value" : yield "value";
}
for (const answer of [true, false]) {
	const iterator = same();
	console.log(iterator.next().value);
	console.log(iterator.next(answer).value);
	console.log(iterator.next("result").value);
}
const thrown = same();
thrown.next();
try {
	thrown.throw(new Error("stop"));
} catch (error) {
	console.log(error.message);
}
