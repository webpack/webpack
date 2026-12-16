function truth(x) {
	return !!-+x;
}
console.log(truth(-0), truth(NaN), truth({ valueOf() { console.log("read"); return 1; } }));
try {
	truth(1n);
} catch (error) {
	console.log(error.name);
}
