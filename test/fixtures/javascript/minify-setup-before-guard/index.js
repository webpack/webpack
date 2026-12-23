function update(value) {
	value = value.trim();
	if (this.value === value) return;
	this.value = value;
	if (value) console.log("changed", value);
	console.log("updated");
}
const state = { value: "a", update };
state.update(" a ");
state.update(" b ");
console.log(state.value);
