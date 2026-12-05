let hook;
let late;
export function sites(value) {
	if (hook) hook(value);
	if (!hook) console.log("no hook");
	console.log(hook ? hook(value) : value, hook && hook(value), hook || value);
}
export function install(next) {
	late = next;
}
export function run(value) {
	return late ? late(value) : value;
}
sites(1);
install((value) => value * 2);
console.log(run(2));
