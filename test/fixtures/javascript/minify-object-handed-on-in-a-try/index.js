// An object only a `try` hands on folds into the call that takes it, but
// where what takes it on is a generator, takes more, runs more or is unknown.
function* yields(value) {
	say("generator");
}
const yielded = { run() {} };
try {
	handsToGenerator(yielded);
} catch {}
function handsToGenerator(value) {
	yields(value);
	say("after a generator");
}
const plain = { run() {} };
try {
	handsPlain(plain);
} catch (error) {
	say(error.name);
}
function handsPlain(value) {
	;
	missing(value, (say));
	;
}
const commented = { run() /* kept */ {} };
try {
	handsCommented(commented);
} catch (error) {
	say(error.name);
}
function handsCommented(value) {
	;
	missing(value);
	;
}
const nested = (say);
try {
	{
		handsNested(nested);
	}
} catch (error) {
	say(error.name);
}
function handsNested(value) {
	;
	missing(value);
	;
}
const named = (say);
try {
	handsNamed(named);
} catch (error) {
	say(error.name);
}
function handsNamed(value) {
	;
	missing(value);
	;
}
let current;
function setsOnce(value) {
	current ??= value;
}
const stored = { run() {} };
try {
	handsToWrite(stored);
} catch {}
function handsToWrite(value) {
	;
	setsOnce(value);
	;
}
say(typeof current);
function takes(value) {}
const getter = { get state() {} };
try {
	handsGetter(getter);
} catch {}
function handsGetter(value) {
	takes(value);
	say("after a getter");
}
const looped = { run() {} };
try {
	handsToLoop(looped);
} catch (error) {
	say(error.name);
}
function handsToLoop(value) {
	missing(value);
	do ;
	while (given(0));
}
