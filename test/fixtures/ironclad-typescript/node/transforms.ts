/** What Node.js transforms: enums, namespaces and parameter properties. */
import { Level, Shapes } from "./files/enums.ts";

enum Color {
	Red,
	Green = 4,
	Blue,
	All = Red | Green | (Blue << 1),
	Below = -3,
	"dash-ed" = 1.5
}
enum Color {
	Late = 100
}
enum Word {
	Yes = "yes",
	No = `no`
}
const enum Flag {
	A = 1 << 0,
	B = A << 1,
	Both = A | B
}
const length = (text: string): number => text.length;
enum Computed {
	First = 2,
	Size = length("four") + First * 2,
	Word = length("six")
}
declare enum Nowhere {
	X
}

namespace Tools {
	export interface Options {
		by: number;
	}
	const hidden = 2;
	export const twice = (a: number, options?: Options): number =>
		a * hidden * (options === undefined ? 1 : options.by);
	export let calls = 0;
	export function call(): number {
		return ++calls;
	}
	export namespace Deep {
		export const name = "deep";
	}
	export class Held {
		constructor(public readonly at: number) {}
	}
	export enum Kind {
		One = 1
	}
}
namespace Tools {
	export const four = Tools.twice(2);
	export namespace Deep {
		export const more = "more";
	}
}
namespace Outer.Inner {
	export const value = 5;
}
namespace OnlyTypes {
	export type T = number;
}
function counter(): number {
	return counter.start;
}
namespace counter {
	export const start = 7;
}

class Point {
	extra = 1;
	constructor(
		public x: number,
		private readonly y: number = 2,
		protected z?: string
	) {
		this.extra += x;
	}
	sum(): number {
		return this.x + this.y;
	}
}
class Named extends Point {
	constructor(
		readonly name: string,
		x: number
	) {
		super(x);
		this.name += "!";
	}
}

export const enums = () => [
	Color,
	Word,
	Color[4],
	Color.All,
	Color["dash-ed"],
	Word.No,
	Flag.Both,
	Computed,
	Computed[Computed.Size],
	Level.High,
	Level[1]
];
export const namespaces = () => {
	Tools.call();
	Tools.call();
	return [
		Tools.twice(3, { by: 3 }),
		Tools.calls,
		Tools.four,
		Tools.Deep,
		new Tools.Held(3).at,
		Tools.Kind.One,
		Outer.Inner.value,
		counter(),
		Object.keys(Tools),
		Shapes.area({ width: 2, height: 3 })
	];
};
export const properties = () => {
	const point = new Point(1);
	const named = new Named("a", 3);
	return [
		Object.entries(point),
		Object.entries(named),
		point.sum(),
		named.sum()
	];
};
export const local = () => {
	enum Inside {
		A = 3,
		B
	}
	const seen: Inside = Inside.B;
	return [seen, Inside[3]];
};
export const angled = () => {
	const value: unknown = { a: [1, 2] };
	const read = <{ a: number[] }>(<unknown>value);
	return <number>read.a[1] + 1;
};
export type Kinds = Color | Word | Nowhere | OnlyTypes.T;
