"use strict";

// Programs that look like real code, each deterministic and giving a value.

const SOURCE = `
function area(width, height) { return width * height + 12.5; }
let total = 0, name = "text", other = 'single';
for (let index = 0; index < 100; index = index + 1) {
	if (index >= 10 && index !== 42) total = total + area(index, 3); // a comment
	else { total = (total - 1) * 2; }
}
`.repeat(40);

const T_NAME = 1;
const T_NUMBER = 2;
const T_STRING = 3;
const T_PUNCTUATOR = 4;
const T_END = 5;

class Tokenizer {
	constructor(text) {
		this.text = text;
		this.at = 0;
		this.type = 0;
		this.start = 0;
		this.end = 0;
		this.line = 1;
	}

	next() {
		const { text } = this;
		const { length } = text;
		let at = this.at;
		for (;;) {
			if (at >= length) {
				this.start = this.end = this.at = at;
				return (this.type = T_END);
			}
			const code = text.charCodeAt(at);
			switch (code) {
				case 10:
					this.line++;
				// falls through
				case 32:
				case 9:
				case 13:
					at++;
					continue;
				case 47:
					if (text.charCodeAt(at + 1) === 47) {
						while (at < length && text.charCodeAt(at) !== 10) at++;
						continue;
					}
					break;
			}
			break;
		}
		this.start = at;
		const first = text.charCodeAt(at);
		if (
			(first >= 97 && first <= 122) ||
			(first >= 65 && first <= 90) ||
			first === 95
		) {
			at++;
			for (; at < length; at++) {
				const code = text.charCodeAt(at);
				if (!(
					(code >= 97 && code <= 122) ||
					(code >= 65 && code <= 90) ||
					(code >= 48 && code <= 57) ||
					code === 95
				))
					break;
			}
			this.type = T_NAME;
		} else if (first >= 48 && first <= 57) {
			while (at < length) {
				const code = text.charCodeAt(at);
				if ((code < 48 || code > 57) && code !== 46) break;
				at++;
			}
			this.type = T_NUMBER;
		} else if (first === 34 || first === 39) {
			at++;
			while (text.charCodeAt(at) !== first) at++;
			at++;
			this.type = T_STRING;
		} else {
			const second = text.charCodeAt(at + 1);
			at++;
			if (
				second === 61 &&
				(first === 60 || first === 62 || first === 61 || first === 33)
			) {
				at++;
				if (text.charCodeAt(at) === 61) at++;
			} else if (second === first && (first === 38 || first === 124)) {
				at++;
			}
			this.type = T_PUNCTUATOR;
		}
		this.end = this.at = at;
		return this.type;
	}
}

exports.tokenizer = () => {
	let hash = 0;
	for (let round = 0; round < 10; round++) {
		const tokenizer = new Tokenizer(SOURCE);
		while (tokenizer.next() !== T_END) {
			hash =
				(hash * 31 + tokenizer.type * 7 + tokenizer.end - tokenizer.start) | 0;
		}
		hash += tokenizer.line;
	}
	return hash;
};

class Node {
	constructor(type, start) {
		this.type = type;
		this.start = start;
		this.end = 0;
	}
}

const PRECEDENCE = {
	"=": 1,
	"||": 2,
	"&&": 3,
	"===": 4,
	"!==": 4,
	"<": 5,
	">": 5,
	"<=": 5,
	">=": 5,
	"+": 6,
	"-": 6,
	"*": 7,
	"/": 7
};

class Parser {
	constructor(text) {
		this.text = text;
		this.tokenizer = new Tokenizer(text);
		this.value = "";
		this.type = 0;
		this.advance();
	}

	advance() {
		const { tokenizer } = this;
		this.type = tokenizer.next();
		this.value = this.text.slice(tokenizer.start, tokenizer.end);
	}

	eat(value) {
		if (this.value === value && this.type !== T_STRING) {
			this.advance();
			return true;
		}
		return false;
	}

	expect(value) {
		if (!this.eat(value))
			throw new Error(`expected ${value}, got ${this.value}`);
	}

	node(type) {
		return new Node(type, this.tokenizer.start);
	}

	finish(node) {
		node.end = this.tokenizer.start;
		return node;
	}

	program() {
		const node = this.node("Program");
		node.body = [];
		while (this.type !== T_END) node.body.push(this.statement());
		return this.finish(node);
	}

	statement() {
		if (this.type === T_NAME) {
			switch (this.value) {
				case "function": {
					const node = this.node("Function");
					this.advance();
					node.id = this.name();
					this.expect("(");
					node.params = [];
					while (!this.eat(")")) {
						node.params.push(this.primary());
						this.eat(",");
					}
					node.body = this.block();
					return this.finish(node);
				}
				case "let": {
					const node = this.node("Let");
					this.advance();
					node.declarations = [];
					do {
						node.declarations.push(this.expression(0));
					} while (this.eat(","));
					this.eat(";");
					return this.finish(node);
				}
				case "return": {
					const node = this.node("Return");
					this.advance();
					node.argument = this.expression(0);
					this.eat(";");
					return this.finish(node);
				}
				case "if": {
					const node = this.node("If");
					this.advance();
					this.expect("(");
					node.test = this.expression(0);
					this.expect(")");
					node.consequent = this.statement();
					node.alternate = this.eat("else") ? this.statement() : null;
					return this.finish(node);
				}
				case "for": {
					const node = this.node("For");
					this.advance();
					this.expect("(");
					node.init = this.statement();
					node.test = this.expression(0);
					this.expect(";");
					node.update = this.expression(0);
					this.expect(")");
					node.body = this.statement();
					return this.finish(node);
				}
			}
		}
		if (this.value === "{") return this.block();
		const node = this.node("Expression");
		node.expression = this.expression(0);
		this.eat(";");
		return this.finish(node);
	}

	block() {
		const node = this.node("Block");
		this.expect("{");
		node.body = [];
		while (!this.eat("}")) node.body.push(this.statement());
		return this.finish(node);
	}

	expression(minimum) {
		let left = this.primary();
		for (;;) {
			if (this.type !== T_PUNCTUATOR) return left;
			const operator = this.value;
			const precedence = PRECEDENCE[operator];
			if (precedence === undefined || precedence <= minimum) return left;
			const node = new Node("Binary", left.start);
			this.advance();
			node.operator = operator;
			node.left = left;
			node.right = this.expression(precedence === 1 ? 0 : precedence);
			left = this.finish(node);
		}
	}

	name() {
		const node = this.node("Name");
		node.name = this.value;
		this.advance();
		return this.finish(node);
	}

	primary() {
		if (this.type === T_NAME) {
			let node = this.name();
			while (this.eat("(")) {
				const call = new Node("Call", node.start);
				call.callee = node;
				call.args = [];
				while (!this.eat(")")) {
					call.args.push(this.expression(0));
					this.eat(",");
				}
				node = this.finish(call);
			}
			return node;
		}
		if (this.type === T_NUMBER) {
			const node = this.node("Number");
			node.value = Number(this.value);
			this.advance();
			return this.finish(node);
		}
		if (this.type === T_STRING) {
			const node = this.node("String");
			node.value = this.value.slice(1, -1);
			this.advance();
			return this.finish(node);
		}
		this.expect("(");
		const node = this.expression(0);
		this.expect(")");
		return node;
	}
}

const countNodes = (node) => {
	if (node === null || typeof node !== "object") return 0;
	let count = 1;
	if (Array.isArray(node)) {
		for (const item of node) count += countNodes(item);
		return count;
	}
	for (const key of Object.keys(node)) count += countNodes(node[key]);
	return count + ((node.end - node.start) % 7);
};

exports.parser = () => {
	let count = 0;
	for (let round = 0; round < 5; round++)
		count += countNodes(new Parser(SOURCE).program());
	return count;
};

exports.properties = () => {
	const point = { x: 1, y: 2, z: 3, count: 0, inner: { scale: 2 } };
	for (let i = 0; i < 2000000; i++) {
		point.count += point.x * point.inner.scale + point.y - point.z;
		point.x = point.count & 7;
	}
	return point.count;
};

class Shape {
	constructor(name) {
		this.name = name;
	}

	area() {
		return 0;
	}

	twice() {
		return this.area() * 2;
	}
}
class Square extends Shape {
	constructor(side) {
		super("square");
		this.side = side;
	}

	area() {
		return this.side * this.side;
	}
}
class Circle extends Shape {
	constructor(radius) {
		super("circle");
		this.radius = radius;
	}

	area() {
		return this.radius * this.radius * 3;
	}
}
class Box extends Square {
	constructor(side, depth) {
		super(side);
		this.depth = depth;
	}

	area() {
		return super.area() + this.depth;
	}
}

exports.methods = () => {
	const square = new Square(3);
	let total = 0;
	for (let i = 0; i < 2000000; i++) {
		total += square.area();
		square.side = i & 15;
	}
	return total;
};

exports.polymorphic = () => {
	const shapes = [new Square(3), new Circle(2), new Box(2, 5), new Square(7)];
	let total = 0;
	for (let i = 0; i < 1000000; i++) total += shapes[i & 3].twice();
	return total;
};

exports.arrays = () => {
	let total = 0;
	for (let round = 0; round < 20; round++) {
		const list = [];
		for (let i = 0; i < 20000; i++) list.push(i ^ round);
		for (let i = 1; i < list.length; i++)
			list[i] = (list[i] + list[i - 1]) & 0xffff;
		while (list.length > 10) total += list.pop();
	}
	return total;
};

exports.maps = () => {
	const counts = new Map();
	const names = [];
	for (let i = 0; i < 500; i++) names.push(`name${i}`);
	for (let i = 0; i < 300000; i++) {
		const name = names[(i * 7) % 500];
		counts.set(name, (counts.get(name) || 0) + 1);
	}
	let total = 0;
	for (const [name, count] of counts) total += count * name.length;
	return total;
};

exports.strings = () => {
	let text = "";
	let total = 0;
	for (let i = 0; i < 100000; i++) {
		text += `${i % 100},`;
		if (text.length > 5000) {
			const at = text.indexOf("99,");
			total += at + text.slice(at, at + 6).length + text.charCodeAt(i % 5000);
			text = text.slice(-100);
		}
	}
	return total + text.length;
};

exports.words = () => {
	const words = "the quick brown fox jumps over the lazy dog".split(" ");
	let count = 0;
	for (let i = 0; i < 1000000; i++) {
		const word = words[i % 9];
		if (word === "the") count += 1;
		else if (word === "fox" || word === "dog") count += 2;
		else if (typeof word === "string") count += 3;
	}
	return count;
};

exports.closures = () => {
	const list = Array.from({ length: 1000 }, (_, i) => i);
	let total = 0;
	for (let round = 0; round < 200; round++) {
		list.forEach((item) => {
			total += item;
		});
		total += list
			.map((item) => item * 2)
			.filter((item) => item % 3 === 0)
			.reduce((sum, item) => sum + item, 0);
	}
	return total;
};

exports.destructuring = () => {
	let total = 0;
	for (let i = 0; i < 300000; i++) {
		const { a, b, ...rest } = { a: i, b: 2, c: 3, d: 4 };
		const [first, second] = [a, b];
		const list = [first, ...[second, rest.c]];
		total += list[0] + list[2] + list.length;
	}
	return total;
};

const risky = (value) => {
	if (value % 10 === 0) throw new RangeError("no");
	return value;
};

exports.exceptions = () => {
	let total = 0;
	for (let i = 0; i < 200000; i++) {
		try {
			total += risky(i);
		} catch (error) {
			if (error instanceof RangeError) total += 1;
		} finally {
			total += 1;
		}
	}
	return total;
};

exports.integers = () => {
	const size = 300000;
	const sieve = [];
	for (let i = 0; i <= size; i++) sieve[i] = true;
	let count = 0;
	for (let i = 2; i <= size; i++) {
		if (sieve[i]) {
			count++;
			for (let k = i * 2; k <= size; k += i) sieve[k] = false;
		}
	}
	let hash = 17;
	for (let i = 0; i < 3000000; i++) hash = ((hash << 5) - hash + (i & 255)) | 0;
	return count + hash;
};

exports.nbody = () => {
	const bodies = [
		{ x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, mass: 39.47 },
		{ x: 4.84, y: -1.16, z: -0.1, vx: 0.6, vy: 2.81, vz: -0.02, mass: 0.037 },
		{ x: 8.34, y: 4.12, z: -0.4, vx: -1.01, vy: 1.82, vz: 0.008, mass: 0.011 },
		{
			x: 12.89,
			y: -15.11,
			z: -0.22,
			vx: 1.08,
			vy: 0.86,
			vz: -0.01,
			mass: 0.0017
		},
		{ x: 15.37, y: -25.9, z: 0.17, vx: 0.97, vy: 0.59, vz: -0.03, mass: 0.002 }
	];
	const step = 0.01;
	for (let round = 0; round < 50000; round++) {
		for (let i = 0; i < bodies.length; i++) {
			const first = bodies[i];
			for (let k = i + 1; k < bodies.length; k++) {
				const second = bodies[k];
				const dx = first.x - second.x;
				const dy = first.y - second.y;
				const dz = first.z - second.z;
				const square = dx * dx + dy * dy + dz * dz;
				const pull = step / (square * Math.sqrt(square));
				first.vx -= dx * second.mass * pull;
				first.vy -= dy * second.mass * pull;
				first.vz -= dz * second.mass * pull;
				second.vx += dx * first.mass * pull;
				second.vy += dy * first.mass * pull;
				second.vz += dz * first.mass * pull;
			}
		}
		for (const body of bodies) {
			body.x += step * body.vx;
			body.y += step * body.vy;
			body.z += step * body.vz;
		}
	}
	return bodies[0].x + bodies[1].y;
};

exports.sorting = () => {
	let seed = 42;
	const list = [];
	for (let i = 0; i < 50000; i++) {
		seed = (seed * 1103515245 + 12345) & 0x7fffffff;
		list.push({ key: seed % 100000, index: i });
	}
	list.sort((a, b) => a.key - b.key);
	let total = 0;
	for (let i = 0; i < list.length; i += 100) total += list[i].index;
	return total;
};

function* numbers(count) {
	for (let i = 0; i < count; i++) yield i;
}

exports.generators = () => {
	let total = 0;
	for (const item of numbers(300000)) total += item;
	return total;
};

const quote = (value) => {
	if (value === null) return "null";
	if (typeof value === "string") return `"${value}"`;
	if (typeof value !== "object") return String(value);
	if (Array.isArray(value)) return `[${value.map(quote).join(",")}]`;
	const parts = [];
	for (const key in value) parts.push(`${quote(key)}:${quote(value[key])}`);
	return `{${parts.join(",")}}`;
};

exports.json = () => {
	const tree = (depth) =>
		depth === 0
			? { leaf: true, name: "end", list: [1, 2.5, null] }
			: { depth, left: tree(depth - 1), right: tree(depth - 1) };
	const value = tree(8);
	let total = 0;
	for (let i = 0; i < 20; i++) total += quote(value).length;
	return total;
};

const fibonacci = (n) => (n < 2 ? n : fibonacci(n - 1) + fibonacci(n - 2));

exports.calls = () => fibonacci(30);

class Point {
	constructor(x, y) {
		this.x = x;
		this.y = y;
	}

	add(other) {
		return new Point(this.x + other.x, this.y + other.y);
	}
}

exports.allocation = () => {
	let point = new Point(0, 0);
	const step = new Point(1, 2);
	for (let i = 0; i < 1000000; i++) point = point.add(step);
	return point.x + point.y;
};

exports.tree = () => {
	const make = (depth) =>
		depth === 0
			? null
			: { left: make(depth - 1), right: make(depth - 1), value: depth };
	const sum = (node) =>
		node === null ? 0 : sum(node.left) + node.value + sum(node.right);
	let total = 0;
	for (let i = 0; i < 5; i++) total += sum(make(16));
	return total;
};
