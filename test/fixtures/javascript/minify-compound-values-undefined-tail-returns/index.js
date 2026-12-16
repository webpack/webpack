function normalizeUnits(units,aliases) { return typeof units === "string" ? aliases[units] || aliases[units.toLowerCase()] : void 0; }
function descriptor(desc,state) { return desc ? "value" in desc ? desc.value : desc.get?.call(state) : void 0; }
var aliases={ms:"millisecond",s:"second"};
console.log(normalizeUnits("MS",aliases),normalizeUnits("s",aliases),normalizeUnits("other",aliases),normalizeUnits(0,aliases));
console.log(descriptor({value:0},{}),descriptor({get(){return this.value}},{value:7}),descriptor(null,{}),descriptor({},{}));
