function readKey(target) {
	return [
		target["2147483647"],
		target["-2147483648"],
		target["1000000"],
		target["9007199254740993"],
		target["01"],
		target["-0"],
		target["0x7fffffff"],
		target[9007199254740993n]
	];
}
this.readKey = readKey;
const target = {
	"2147483647": "positive",
	"-2147483648": "negative",
	"1000000": "million",
	"9007199254740993": "precise",
	"01": "leading",
	"-0": "minus zero",
	"0x7fffffff": "hex string"
};
console.log(0xDEAD_BEEF, readKey(target).join(","));
