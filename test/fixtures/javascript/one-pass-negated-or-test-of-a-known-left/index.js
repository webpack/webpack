var c = 1;
function run(y, z) {
	var x = !(1 >= ((c = 0), "24") || y) ? 0 : z,
		w = 1;
	var list = [!(1 >= ((c = 2), "24") || y) ? 0 : z, w];
	!(1 >= ((c = 3), "24") || y) ? list.push("t") : list.push("f");
	return [x, w, c, list];
}
console.log(run(true, 2), run(false, 3));
