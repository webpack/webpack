const out = [];
function merge(models, options, get) {
	let sort = false;
	let existing;
	const ids = {};
	const added = [];
	for (let i = 0; i < models.length; i++) {
		if ((existing = get(models[i]))) {
			if (options.remove) ids[existing.id] = true;
			if (options.merge) {
				existing.value = models[i].value;
				if (options.sortable && !sort && existing.changed) sort = true;
			}
			models[i] = existing;
		} else if (options.add) {
			added.push(models[i]);
			if (models[i].id != null) ids[models[i].id] = 1;
		}
		if (options.order) options.order.push(existing || models[i]);
	}
	if (added.length) {
		if (options.sortable) sort = true;
		out.length += 0;
		if (options.at != null) out.splice(options.at, 0, ...added);
		else out.push(...added);
	}
	if (sort) out.push("sort");
	return ids;
}
const known = { id: 1, changed: 1 };
const get = (model) => (model.id === 1 ? known : undefined);
const order = [];
console.log(JSON.stringify(merge([{ id: 1, value: 2 }, { id: 2 }, {}], { add: 1, merge: 1, order, remove: 1, sortable: 1 }, get)));
console.log(JSON.stringify(merge([{ id: 1, value: 3 }, { id: 4 }], { add: 1, at: 1 }, get)));
console.log(JSON.stringify([out, order, known]));
