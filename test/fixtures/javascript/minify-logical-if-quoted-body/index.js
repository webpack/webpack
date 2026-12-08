var log = [];
function quoted(a) {
	if (!a) log.push(`line\n${a}`);
	if (!a) log.push(`brace${"}"}`, "q\"uote");
	if (!a) log.push(`half${a / 2}`);
	if (!a) log.push(`outer${`inner${a}`}`, `${/}`/.test(a)}`);
}
quoted(0);
quoted(1);
console.log(JSON.stringify(log));
