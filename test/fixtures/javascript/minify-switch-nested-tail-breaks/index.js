var log = [];
function single(a, b) {
	switch (a) {
		case 3:
			if (b) break;
	}
}
function nested(a, b) {
	switch (a) {
		case 3: {
			if (b) {
				log.push("c");
			} else {
				break;
			}
		}
	}
}
function branches(a, b) {
	switch (a) {
		case 3: {
			if (b) {
				log.push("c");
				break;
			} else {
				log.push("d");
				break;
			}
		}
	}
}
function withDefault(x) {
	switch (x) {
		case 1:
			if (x) {
				log.push("f");
				break;
			}
			break;
		default:
			log.push("g");
			break;
	}
}
function fallsThrough(a, b) {
	for (var i = 0; i < 2; i++) {
		switch (a) {
			case 1:
				if (b) {
					log.push("c");
					break;
				}
				log.push("d");
			case 2:
				if (b) break;
				log.push("e");
		}
	}
}
function labeled(a, b) {
	outer: for (var i = 0; i < 2; i++) {
		switch (a) {
			case 1:
				log.push("l");
				if (b) break outer;
				break;
			case 2:
		}
		switch (b) {
		}
		log.push("m");
	}
}
function kept(a, b) {
	switch (a) {
		case 1:
			/*! kept */
			if (b) {
				log.push("k");
				break;
			}
	}
}
function literal(x) {
	switch (x) {
		case 1:
			if (/s/) break;
	}
	log.push(x);
}
single(3, 1);
nested(3, 1);
nested(3, 0);
branches(3, 1);
branches(3, 0);
withDefault(1);
withDefault(2);
fallsThrough(1, 1);
fallsThrough(1, 0);
labeled(1, 1);
labeled(1, 0);
kept(1, 1);
literal(1);
console.log(log.join());
