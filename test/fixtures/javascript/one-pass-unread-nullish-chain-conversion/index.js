// A chain cut short at its nullish start is `undefined`, which converts
// running nothing: an unread conversion of it goes whole.
+null?.a - 1;
-null?.a;
~null?.a.b - 1;
+(void 0)?.a * 2;
+(null?.a)?.b - 1;
var log = [];
// Nor do the calls and keys past that start run.
+null?.a(log.push("call")) - 1;
+null?.[log.push("key")] - 1;
(function () {
	+null?.a - 1;
})();
// Kept: a bigint mix throws, and a start that may be an object runs its
// getter and `valueOf`.
try {
	null?.a - 1n;
} catch (error) {
	log.push(error.name);
}
var held = {
	get a() {
		log.push("get");
		return {
			valueOf: function () {
				log.push("valueOf");
				return 1;
			}
		};
	}
};
+held?.a - 1;
console.log(log.join());
