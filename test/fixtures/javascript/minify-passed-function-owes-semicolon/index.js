const log = [];

// the function passed prints as its statement, which the next one follows
function call(callback) {
	return callback();
}
{
	call(() => {
		log.push(1);
	});
	if (log.length) for (const item of [2]) log.push(item);
}

console.log(JSON.stringify(log));
