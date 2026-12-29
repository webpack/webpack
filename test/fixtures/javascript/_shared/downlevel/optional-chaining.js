const log = [];
const target = { n: 0, deep: { list: [1, 2], call(x) { log.push(x); return this === target.deep; } }, get got() { log.push("get"); return this.deep; } };
for (const value of [target, null, undefined, { deep: null }]) {
	const key = "deep";
	if (value?.deep?.call?.("tested")) log.push("then"); else log.push("else");
	value?.got?.call("unread");
	log.push(value?.[key]?.list?.[1], delete value?.n, typeof value?.deep, !value?.deep, (value?.deep)?.list.length);
}
const early = (value) => { if (value?.deep?.list) return "early"; value?.missing?.(log.push("never")); return "late"; };
console.log(early(target), early(null), JSON.stringify(log));
