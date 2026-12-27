function effect(value) {
	console.log(value);
}
(value => effect(value + 1))((effect("first"), 1));
(value => effect(value))((effect("second"), effect("third"), 4));
