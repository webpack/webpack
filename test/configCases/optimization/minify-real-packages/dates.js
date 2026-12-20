import {
	addDays,
	addMonths,
	differenceInCalendarDays,
	eachDayOfInterval,
	format,
	isValid,
	parseISO
} from "date-fns";

it("date-fns schedules across leap days and month ends", () => {
	const start = parseISO("2024-02-28");
	expect(format(addDays(start, 2), "yyyy-MM-dd")).toBe("2024-03-01");
	expect(format(addMonths(parseISO("2024-01-31"), 1), "yyyy-MM-dd")).toBe(
		"2024-02-29"
	);
	expect(differenceInCalendarDays(parseISO("2024-03-01"), start)).toBe(2);
});

it("date-fns enumerates calendar days and rejects invalid input", () => {
	expect(
		eachDayOfInterval({
			start: parseISO("2024-02-28"),
			end: parseISO("2024-03-01")
		}).map((day) => format(day, "yyyy-MM-dd"))
	).toEqual(["2024-02-28", "2024-02-29", "2024-03-01"]);
	expect(isValid(parseISO("not a date"))).toBe(false);
	expect(() => format(new Date(NaN), "yyyy-MM-dd")).toThrow(RangeError);
});
