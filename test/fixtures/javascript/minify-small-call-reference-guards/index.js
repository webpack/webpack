function get(target) { return target.value; }
function report(holder) {
	console.log(delete get(holder), typeof get(holder), holder.value);
}
report({ get value() { console.log("read"); return 1; } });
report({ value: "second" });
