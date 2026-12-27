var count = 0;
function tick() {
	console.log(count);
	return count++ % 2;
}
function show() {
	console.log("odd");
}
tick();
show();
tick() && show();
tick() && show();
tick() && show();
tick();
