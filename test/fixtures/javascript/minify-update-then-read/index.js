let counter = 0;
const next = () => (counter++, counter);
const add = (step) => (counter += step, counter);
function both(value) {
	return [(value--, value), (value *= 2, value)];
}
console.log(next(), add(3), both(5));
