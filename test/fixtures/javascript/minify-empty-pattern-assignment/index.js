var log = [];
// Taking apart a value that is neither `null` nor `undefined` runs nothing.
({} = 0);
({} = []);
({} = false);
({} = "");
({} = function () {});
// These throw, or run what they take apart.
try {
	({} = null);
	log.push("wrong: null");
} catch (error) {
	log.push(error.name);
}
try {
	({} = void 0);
	log.push("wrong: undefined");
} catch (error) {
	log.push(error.name);
}
({} = (log.push("effect"), {}));
({} = [log.push("element")]);
log.push(({} = 1));
console.log(JSON.stringify(log));
