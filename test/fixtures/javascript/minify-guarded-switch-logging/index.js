// A `switch` an `if` holds, its `else` only logging.
if (debug)
	switch (level) {
		case 1:
			warn();
	}
else console.log("off");
