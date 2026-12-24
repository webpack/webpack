// What a `switch` tests runs only where the `if` around it does.
if (a)
	switch ((b(), c)) {
		case d():
			run();
	}
if (a)
	if (e)
		switch ((b(), c)) {
			case d():
				run();
		}
