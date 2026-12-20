var seen;
try {
	seen = M !== {} - 0;
} catch (error) {
	seen = error.name;
}
console.log(seen);
