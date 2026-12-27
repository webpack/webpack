function clean(active, queue) {
	if (!active || !queue) return;
	queue.push(1);
	if (queue.length) queue.push(2); else queue.push(3);
	if (queue.length) console.log(queue.join());
}
clean(false, []);
clean(true, null);
clean(true, []);

function report(state) {
	if (state.open) console.log("open");
	if (state.loading) console.log("loading");
	if (state.failed) console.log("failed");
	if (state.ready) console.log("ready");
	if (state.closed) console.log("closed");
}
report({ open: true });
report({ ready: true });
