var first, second;
let box = {
	get x() {
		console.log("get");
		return null;
	}
};
(first = box.x) !== null && first !== void 0 ? first : box.y = 1;
(second = box.x) === null || second === void 0 ? box.z = 2 : second;
console.log(box.y, box.z);
