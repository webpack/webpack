import moment from "moment";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";

dayjs.extend(utc);

it("moment and dayjs agree on UTC month ends and offsets", () => {
	const start = "2024-01-31T12:00:00Z";
	expect(moment.utc(start).add(1, "month").format("YYYY-MM-DD HH:mm")).toBe(
		"2024-02-29 12:00"
	);
	expect(dayjs.utc(start).add(1, "month").format("YYYY-MM-DD HH:mm")).toBe(
		"2024-02-29 12:00"
	);
	expect(
		moment.parseZone("2024-03-01T10:00:00+02:00").utc().format("HH:mm")
	).toBe("08:00");
	expect(dayjs("2024-03-01T10:00:00+02:00").utc().format("HH:mm")).toBe(
		"08:00"
	);
});

it("moment mutates dates while dayjs retains its original value", () => {
	const mutable = moment.utc("2024-02-28");
	const immutable = dayjs.utc("2024-02-28");
	expect(mutable.add(2, "days")).toBe(mutable);
	expect(mutable.format("YYYY-MM-DD")).toBe("2024-03-01");
	expect(immutable.add(2, "days").format("YYYY-MM-DD")).toBe("2024-03-01");
	expect(immutable.format("YYYY-MM-DD")).toBe("2024-02-28");
	expect(moment("2024-02-30", "YYYY-MM-DD", true).isValid()).toBe(false);
});
