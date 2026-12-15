switch (console.log("PASS")) {}
function receiver() {
	switch ("use strict") {}
	return this;
}
console.log(receiver() === undefined);
