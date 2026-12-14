import { z } from "zod";

it("zod coerces and transforms a signup form", () => {
	const schema = z
		.object({
			name: z.string().trim().min(1),
			age: z.coerce.number().int().min(18),
			role: z.enum(["reader", "editor"]).default("reader")
		})
		.transform((user) => ({ ...user, label: `${user.name}:${user.role}` }));
	expect(schema.parse({ name: " Ada ", age: "21", extra: "ignored" })).toEqual({
		name: "Ada",
		age: 21,
		role: "reader",
		label: "Ada:reader"
	});
	const invalid = schema.safeParse({ name: "", age: "17" });
	expect(invalid.success).toBe(false);
	expect(invalid.error.issues.map((issue) => issue.path)).toEqual([
		["name"],
		["age"]
	]);
});

it("zod selects discriminated unions and runs async refinements", async () => {
	const event = z.discriminatedUnion("type", [
		z.object({ type: z.literal("created"), id: z.number() }),
		z.object({ type: z.literal("deleted"), reason: z.string() })
	]);
	expect(event.parse({ type: "created", id: 4 })).toEqual({
		type: "created",
		id: 4
	});
	expect(event.safeParse({ type: "deleted", id: 4 }).success).toBe(false);
	const available = z
		.string()
		.refine(async (name) => name !== "taken", "unavailable");
	expect(await available.parseAsync("Ada")).toBe("Ada");
	const rejected = await available.safeParseAsync("taken");
	expect(rejected.success).toBe(false);
	expect(rejected.error.issues[0].message).toBe("unavailable");
});
