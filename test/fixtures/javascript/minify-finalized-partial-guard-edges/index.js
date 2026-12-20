console.checkPartialEdges = function () {
	edge: if (console.edgeState.edge) console.log("edge");
	else console.log("other");
	if (console.edgeState.first) return;
	if (console.edgeState.second) return;
	console.log(7, 7);
	console.log("tail");
};
console.edgeState = { edge: true, first: false, second: false };
console.checkPartialEdges();
console.edgeState = { edge: false, first: false, second: true };
console.checkPartialEdges();
console.edgeState = { edge: true, first: true, second: false };
console.checkPartialEdges();
console.edgeState = { edge: false, first: true, second: true };
console.checkPartialEdges();
delete console.checkPartialEdges;
delete console.edgeState;
