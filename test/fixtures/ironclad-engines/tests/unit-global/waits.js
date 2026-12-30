import { twice } from '../helpers/helpers.js';

QUnit.test("waits", (assert) =>
	Promise.resolve(2).then((value) => {
		assert.strictEqual(twice(value), 4);
		assert.throws(() => null.a, TypeError);
	})
);

// What fails on Node.js as well says nothing.
QUnit.test("fails everywhere", (assert) => {
	assert.ok(false);
});
