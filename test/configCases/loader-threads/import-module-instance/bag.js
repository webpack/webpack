class Bag extends Set {}

module.exports = { value: new Bag(), read: (value) => value.constructor.name };
