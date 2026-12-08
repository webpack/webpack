var log = [];
(function () {
	var styled = make("styled");
	styled.ready = true;
	var styledAlias = styled;
	log.push(styledAlias.name, styledAlias.ready, styled.name);
})();
(function () {
	function base() {}
	base.kind = "function";
	var baseAlias = base;
	log.push(baseAlias.kind, typeof baseAlias, base.kind);
})();
(function (param) {
	var paramAlias = param;
	log.push(paramAlias.name, paramAlias === param, param.name);
})(make("param"));
(function (once) {
	var onceAlias = once;
	log.push(onceAlias.name, onceAlias.name.length);
})(make("once"));
(function () {
	log.push(typeof early);
	var early = later;
	var later = make("later");
	log.push(early, later.name);
})();
(function () {
	var target = make("hoisted");
	target.seen = 1;
	function readsFirst() {
		return typeof alias;
	}
	log.push(readsFirst());
	var alias = target;
	log.push(alias.name, target.seen);
})();
(function () {
	var target = make("block");
	target.seen = 1;
	var alias = target;
	{
		let target = 2;
		log.push(alias.name, target);
	}
	log.push(target.seen, alias.seen);
})();
function make(name) {
	return { name: name };
}
console.log(log.join(","));
