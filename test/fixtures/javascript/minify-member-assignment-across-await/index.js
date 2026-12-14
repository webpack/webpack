var fixed = {};
async function setFixed(test) {
	await test ? fixed.value = 0 : fixed.value = 1;
}
await setFixed(false);
console.log(fixed.value);

async function setLater(test) {
	await test ? later.value = 0 : later.value = 1;
}
const pending = setLater(false);
var later = {};
await pending;
console.log(later.value);
