function finish(store, callback) {
	delete store.pending;
	store.first && store.first();
	store.last && store.last();
	if (callback) return callback(store);
}
var entry = { pending: true, first() { console.log("first"); }, last() { console.log("last"); } };
console.log(finish(entry, value => "pending" in value), finish(entry));
