statement: console.log("statement");
console.log("after a statement");
block: {
	console.log("block");
}
console.log("after a block");
joined: {
	console.log("joined");
	console.log("block");
}
console.log("after a joined block");
broken: {
	console.log("broken");
	break broken;
}
console.log("after a broken block");
outer: inner: console.log("nested");
console.log("after nested labels");
