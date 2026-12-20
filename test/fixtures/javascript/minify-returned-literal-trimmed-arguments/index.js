const decideZoomByAccuracy = (range) => {
	const isUnder = (accuracy) => range <= accuracy;
	if (isUnder(0)) return 15;
	if (isUnder(50)) return 15;
	if (isUnder(100)) return 15;
	return 11;
};
this.zoom = decideZoomByAccuracy(75);
console.log(this.zoom);
console.log(((unused) => 3)(console.log("argument")));
console.log(((value = console.log("default")) => 4)());
console.log(((...values) => values.length)(...[1, 2]));
