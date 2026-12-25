const seen = {};
function block(kind, ends) {
	switch (kind) {
		case 1:
			break;
		default: {
			if (!ends) seen.block = kind;
			else return "ends";
		}
	}
}
function nested(kind, ends) {
	const known = 2;
	switch (kind) {
		case 1:
			break;
		default:
			switch (known) {
				case 2:
					if (!ends) seen.nested = kind;
					else return "ends";
			}
	}
}
console.log(block(1, 0), JSON.stringify(seen), nested(1, 0), JSON.stringify(seen));
console.log(block(2, 1), nested(2, 1), JSON.stringify(seen));
console.log(block(3, 0), nested(4, 0), JSON.stringify(seen));
