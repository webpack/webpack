try {
	throw { get x() { console.log("read"); } };
} catch ({ x = (0, function() {}), y = console.log("default"), z = 3 }) {
	console.log(z);
}
try {
	throw {};
} catch ({ x = 4, y = x }) {
	console.log(y);
}
