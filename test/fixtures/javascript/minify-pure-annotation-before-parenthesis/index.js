function run(value) {
	console.log(value);
	return { member: value };
}
function quiet() {
	return { member: 1 };
}
console.log(/*#__PURE__*/ (run("sequence"), 1));
/*#__PURE__*/ (run("read").member);
/*#__PURE__*/ (run("added") + 1);
/*#__PURE__*/ (run("tested") ? 1 : 2);
/*#__PURE__*/ ((run("nested")).member);
/*#__PURE__*/ (new run("constructed").member);
/*#__PURE__*/ (quiet());
/*#__PURE__*/ ((quiet()));
/*#__PURE__*/ (quiet()).member;
console.log(quiet.name.length);
var kept = /*#__PURE__*/ (quiet());
console.log(kept.member);
