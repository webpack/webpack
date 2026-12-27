function find() {
	if (q.active) {
		q.wait();
		return;
	}
	var pos = -1;
	if (q.selected !== void 0)
		for (var i = 0; i < q.entries.length; i++) {
			if (q.entries[i] === q.selected) pos = i;
		}
	console.log(pos);
}
var q = { active: true, wait() { console.log("wait"); }, entries: [3, 4] };
find();
q.active = false;
find();
q.selected = 4;
find();
