// A `switch` running only what it tests is that expression, as a body too.
for (; run(1); )
	switch (run(2)) {
		case 1:
			0;
			break;
		default:
			0;
	}
