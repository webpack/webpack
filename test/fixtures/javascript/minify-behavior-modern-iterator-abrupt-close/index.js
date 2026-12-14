const events = [];
function iterable(values, throws) {
	return {
		[Symbol.iterator]() {
			let index = 0;
			events.push("iterator");
			return {
				next() { events.push("next:" + index); return { value: values[index], done: index++ >= values.length }; },
				get return() {
					events.push("get return");
					return function () {
						events.push("return");
						if (throws) throw new RangeError("closing");
						return { done: true };
					};
				}
			};
		}
	};
}
function fail() { events.push("default"); throw new TypeError("default"); }
const [first] = iterable([1, 2], false);
console.log(first, events.join("|"));
events.length = 0;
try { const [value = fail()] = iterable([undefined], true); console.log(value); }
catch (error) { console.log(error.name, events.join("|")); }
events.length = 0;
try { for (const value of iterable([1, 2], true)) { events.push(value); break; } }
catch (error) { console.log(error.name, events.join("|")); }
events.length = 0;
try { for (const value of iterable([1, 2], true)) { events.push(value); throw new TypeError("body"); } }
catch (error) { console.log(error.name, events.join("|")); }
