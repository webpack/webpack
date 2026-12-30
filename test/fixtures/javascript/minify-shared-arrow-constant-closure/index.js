const make = value => () => value;
console.log(make(4)(), make(4)(), make(4) === make(4));
