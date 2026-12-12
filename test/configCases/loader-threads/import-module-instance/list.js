class List extends Array {}

module.exports = { value: new List(), read: (value) => value.constructor.name };
