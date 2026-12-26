// Known tests, folded switches and loop exits print as edits of the tree.
export function loops(read, next) {
	let value;
	for (; next(); ) {
		if (!read(1)) break;
		next(2);
	}
	while (true) {
		value = read(3);
		if (!value) break;
		next(value);
	}
	while (true) {
		next(4);
		if (value === read(5)) break;
		else next(6);
	}
	for (;;) {
		if (value && read(7)) next(8);
		else break;
	}
	return value;
}
export function branches(a, run) {
	if (a) {
		switch (1) {
			case 1:
				run(1);
		}
	} else;
	if (a) {
		if (true) {
			run(2);
			run(3);
		}
	} else run(4);
	switch (run(6)) {
		case run(7):
	}
}
