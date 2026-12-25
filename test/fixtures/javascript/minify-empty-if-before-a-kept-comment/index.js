// An `if` left empty before a kept comment is its test alone.
const log = [];
const mark = (value) => {
	log.push(value);
	return { value };
};
const made = (value) => ({ self: () => value, value });
mark("before");
if (log.length > 100);
/*! kept */;
mark("after");
if (log.length > 100) /*@__PURE__*/ made(1);
/*! also kept */ /*@__PURE__*/ made(2);
console.log(log.join(), made(3).value);
