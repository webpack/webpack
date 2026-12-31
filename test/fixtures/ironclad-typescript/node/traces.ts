interface Wide {
	a: number;
}
enum Level {
	Low
}
class Thrower<T> {
	private readonly item?: T;
	constructor(private name: string) {}
	fail(at: number): never {
		throw new Error(`${this.name} ${at} ${Level.Low}`);
	}
}
const outer = (value: Wide): number => {
	return new Thrower<string>("bad").fail(value.a);
};
const place = (err: unknown): string[] =>
	(err as Error)
		.stack!.split("\n")
		.slice(1, 4)
		.map((line: string) =>
			line.replace(/.*?(at \S+).*[\\/](\w+\.ts:\d+:\d+)\)?$/, "$1 $2")
		);
export const traces = () => {
	try {
		outer({ a: 1 });
	} catch (err) {
		return place(err);
	}
	return [];
};
