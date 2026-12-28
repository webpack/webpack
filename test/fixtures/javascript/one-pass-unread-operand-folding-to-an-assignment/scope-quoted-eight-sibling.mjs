(class{static{let unused=b}});var config=+globalThis.contextValue;try{noncallable(function(first,second,third,fourth,fifth,sixth,seventh,eighth){console.log(config,first,second,third,fourth,fifth,sixth,seventh,eighth)})}catch(error){console.log(error.name,error.message)}console.log(config);

var tracked = 0;
function f() {
	return false;
}
f() || (3 && (tracked = 1) && 0);
console.log(tracked);
