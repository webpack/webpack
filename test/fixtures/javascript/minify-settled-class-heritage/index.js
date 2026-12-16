try {
	var Before = class extends Base {};
} catch (error) {
	console.log(error.name);
}

export var Base = class {};
var Unused = class extends Base {};
console.log(Base.name);

export var Changed = class {};
Changed = 1;
try {
	var After = class extends Changed {};
} catch (error) {
	console.log(error.name);
}
