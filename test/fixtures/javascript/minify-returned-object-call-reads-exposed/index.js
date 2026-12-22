console.inspectReturnedObject = function (receiver, change) {
	var object = {
		p: function () {
			return { a: 1 };
		}
	};
	change(object);
	return object.p().a + receiver.p().a;
};
console.log(
	console.inspectReturnedObject(
		{
			get p() {
				console.log("external-callee-get");
				return function () {
					console.log("external-call");
					return {
						get a() {
							console.log("external-value-get");
							return 109;
						}
					};
				};
			}
		},
		function (object) {
			console.log("external-change");
			object.p = function () {
				console.log("external-replacement");
				return { a: 110 };
			};
		}
	)
);
