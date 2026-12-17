function deadExpression() {
	let flag;
	const unused = function () {
		flag = true;
	};
	if (!flag) console.log("dead expression");
}
deadExpression();
function deadDeclaration() {
	let flag;
	function unused() {
		flag = true;
	}
	if (!flag) console.log("dead declaration");
}
deadDeclaration();
function deadVar() {
	var count;
	var unused = () => {
		count++;
	};
	console.log(count);
}
deadVar();
function called() {
	let flag;
	const set = function () {
		flag = true;
	};
	set();
	if (!flag) console.log("never");
	console.log(flag);
}
called();
function passed(run) {
	let flag;
	function set() {
		flag = true;
	}
	run(set);
	console.log(flag);
}
passed((fn) => fn());
function alsoWritten() {
	let flag;
	const unused = () => {
		flag = 1;
	};
	flag = 2;
	console.log(flag);
}
alsoWritten();
