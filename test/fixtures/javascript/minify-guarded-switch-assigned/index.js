// A `switch` testing an assignment stays one, so its `if`s keep their braces.
if (a)
	switch ((b = 1)) {
		case c():
			run(2);
	}
if (a)
	if (b)
		switch ((c = 1)) {
			case run():
				run(3);
		}
