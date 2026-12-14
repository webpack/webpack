import { applyMiddleware, combineReducers, legacy_createStore } from "redux";
import { createSelector } from "reselect";
import {
	enableMapSet,
	enablePatches,
	produce,
	produceWithPatches,
	applyPatches
} from "immer";

it("redux, immer and reselect update a cart without mutating earlier state", () => {
	const log = [];
	const cart = (state = [], action) =>
		produce(state, (draft) => {
			if (action.type === "add") draft.push(action.item);
		});
	const middleware = () => (next) => (action) => {
		log.push(`before:${action.type}`);
		const result = next(action);
		log.push(`after:${action.type}`);
		return result;
	};
	const store = legacy_createStore(
		combineReducers({ cart }),
		applyMiddleware(middleware)
	);
	const selectTotal = createSelector([(state) => state.cart], (items) =>
		items.reduce((sum, item) => sum + item.price, 0)
	);
	const original = store.getState();
	expect(selectTotal(original)).toBe(0);
	store.dispatch({ type: "add", item: { id: 1, price: 7 } });
	const changed = store.getState();
	expect(selectTotal(changed)).toBe(7);
	expect(selectTotal(changed)).toBe(7);
	expect(selectTotal.recomputations()).toBe(2);
	expect(original.cart).toEqual([]);
	expect(changed.cart).toEqual([{ id: 1, price: 7 }]);
	expect(log).toEqual(["before:add", "after:add"]);
});

it("immer applies reversible patches and preserves untouched branches", () => {
	enablePatches();
	enableMapSet();
	const base = { items: [{ id: 1, done: false }], settings: { theme: "dark" } };
	const [changed, patches, inverse] = produceWithPatches(base, (draft) => {
		draft.items[0].done = true;
		draft.items.push({ id: 2, done: false });
	});
	expect(changed.items).toEqual([
		{ id: 1, done: true },
		{ id: 2, done: false }
	]);
	expect(changed.settings).toBe(base.settings);
	expect(applyPatches(base, patches)).toEqual(changed);
	expect(applyPatches(changed, inverse)).toEqual(base);
	const before = new Map([["a", { count: 1 }]]);
	const after = produce(before, (draft) => {
		draft.get("a").count += 1;
	});
	expect(before.get("a").count).toBe(1);
	expect(after.get("a").count).toBe(2);
});
