"use strict";
function lexical(value) {
	switch (value) {
		case 1: {
			let local = "inner";
			console.log(local);
			break;
		}
		default: {
			console.log("outer");
			break;
		}
	}
}
function nested(value) {
	switch (value) {
		default: {{
			console.log("nested default");
			break;
		}}
		case 1: {{
			console.log("nested one");
			break;
		}}
	}
}
function target(value) {
	switch (value) {
		case 1: {
			for (var i = 0; i < 2; i++) {
				console.log(i);
				break;
			}
			console.log("after loop");
			break;
		}
		default: {
			console.log("target default");
			break;
		}
	}
}
this.lexical = lexical;
this.nested = nested;
this.target = target;
lexical(0);
lexical(1);
nested(0);
nested(1);
target(0);
target(1);
