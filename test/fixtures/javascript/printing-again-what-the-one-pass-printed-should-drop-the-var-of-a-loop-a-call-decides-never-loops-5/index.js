function m() {
	console.log("m");
	return 0;
}
for (var i = 0; m(); i++) console.log(i);
i = 5;
console.log("end");
