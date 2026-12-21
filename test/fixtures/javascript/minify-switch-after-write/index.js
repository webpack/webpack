function update(item) {
	if (item) {
		item.ready = true;
		switch (item.kind) {
			case 0: return "none";
			case 1: return "one";
			default: return "many";
		}
	}
}
console.log(update(null), update({ get kind() { console.log(this.ready); return 1; } }));
