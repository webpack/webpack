// A `switch` whose case is a sequence joins the test of each `if` around it.
if (a)
	switch (b) {
		case c:
			run(4), 0;
	}
if (a)
	if (b)
		switch (c) {
			case d:
				run(5), 0;
		}
