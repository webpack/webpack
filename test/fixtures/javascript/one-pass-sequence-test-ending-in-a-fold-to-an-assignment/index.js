var c = 0;
function run(p) {
	(0, 1 && (p >>>= 0)) ? g() : h((c = 1));
	return p;
}
function g() {}
function h() {}
console.log(run(2), c);
