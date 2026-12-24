// A case opening with a block of its own keeps its braces.
run(1);
switch (a()) {
	case 1:
		run(5);
		break;
	default: {
		{
			/* empty */
		}
		run(6);
		run(7);
	}
}
