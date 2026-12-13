var log = [];
function once(skip) {
	do {
		if (skip) break;
		log.push("ran");
	} while (false);
}
function viaAlias() {
	var indirect = eval;
	return indirect?.("typeof log");
}
once(0);
once(1);
log.push(viaAlias());
console.log(log.join());
