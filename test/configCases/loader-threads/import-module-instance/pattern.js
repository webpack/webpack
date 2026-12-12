const pattern = /a/g;
pattern.lastIndex = 3;

module.exports = { value: pattern, read: (value) => value.lastIndex };
