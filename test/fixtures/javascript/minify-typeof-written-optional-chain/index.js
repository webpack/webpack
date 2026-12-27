var labelKind = function (categories) {
	var value;
	return typeof ((value = categories[0]) === null || value === void 0
		? void 0
		: value.label);
};
var callKind = function (categories) {
	var value;
	return typeof ((value = categories[0]) == null ? void 0 : value.label());
};
var keptKind = function (categories) {
	var value;
	return typeof ((value = categories[0]) != null ? value.label : void 0);
};
console.log(labelKind([{ label: "x" }]), labelKind([]), labelKind([null]));
console.log(
	callKind([
		{
			label: function () {
				return 1;
			}
		}
	]),
	callKind([])
);
console.log(keptKind([{ label: "x" }]), keptKind([]));
