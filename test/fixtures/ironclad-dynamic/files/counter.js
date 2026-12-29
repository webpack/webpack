let count = 0;
let loads = 0;
loads++;

exports.add = (by) => {
	count += by;
};
exports.value = () => count;
exports.loads = () => loads;
