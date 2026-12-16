var shared = {};
export async function setShared(test) {
	await test ? shared.value = 0 : shared.value = 1;
}
export async function setLocal(test) {
	var local = {};
	await test ? local.value = 0 : local.value = 1;
	return local.value;
}
await setShared(true);
console.log(shared.value, await setLocal(false));
