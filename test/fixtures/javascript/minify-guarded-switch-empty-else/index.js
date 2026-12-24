// An `else` of an empty statement leaves the `switch` as no `else` does.
if (a)
	switch (b) {
		case c():
			run(1);
	}
else;
