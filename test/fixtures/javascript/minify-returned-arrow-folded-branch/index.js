function unset(value) {
	var hook;
	return () => (hook ? hook(value) : value);
}
console.log(unset(3)());

function set(value) {
	var hook = (number) => number + 1;
	return () => (hook ? hook(value) : value);
}
console.log(set(4)());

function localEffect(value) {
	var hook;
	return () => ((console.log("test"), hook) ? hook(value) : value);
}
console.log(localEffect(5)());
