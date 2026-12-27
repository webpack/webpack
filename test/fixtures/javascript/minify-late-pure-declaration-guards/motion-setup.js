var externalValue = 2;
function same_name() {
	console.log("opaque-call");
}
var opaqueFrame = Function(
	"return arguments.callee.caller === null ? 'hidden' : 'visible'"
);
