"use strict";

const Queue = require("../../lib/optimize/Queue");

describe("Queue", () => {
	it("constructor", () => {
		/** @type {Queue<string>} */
		const q = new Queue();

		q.enqueue("item1");
		q.enqueue("item2");
		q.enqueue("item3");

		expect(q.dequeue()).toBe("item1");
		expect(q.dequeue()).toBe("item2");
		expect(q.dequeue()).toBe("item3");
		expect(q.dequeue()).toBeUndefined();

		q.enqueue("item2");
		q.enqueue("item3");

		expect(q.dequeue()).toBe("item2");
		expect(q.dequeue()).toBe("item3");
		expect(q.dequeue()).toBeUndefined();
	});

	it("enqueue and dequeue", () => {
		/** @type {Queue<string>} */
		const q = new Queue();

		q.enqueue("item1");

		expect(q.dequeue()).toBe("item1");
		expect(q.dequeue()).toBeUndefined();

		q.enqueue("item2");
		q.enqueue("item3");

		expect(q.dequeue()).toBe("item2");
		expect(q.dequeue()).toBe("item3");
		expect(q.dequeue()).toBeUndefined();
	});

	it("length", () => {
		/** @type {Queue<string>} */
		const q = new Queue();

		q.enqueue("item1");
		q.enqueue("item2");

		expect(q).toHaveLength(2);

		q.dequeue();

		expect(q).toHaveLength(1);

		q.dequeue();

		expect(q).toHaveLength(0);
	});
});
