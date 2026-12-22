function check(action) {
 try { console.log(action()); } catch (error) { console.log(error.name, error.message); }
}
check(function () { return Math.pow(2n, 3n); });
check(function () { return +Math.pow(2n, 3n); });
check(function () { return 1 + Math.pow(2n, 3n); });
check(function () { return Math.pow(2n, 3n).valueOf(); });
check(function () { return class extends Math.pow(2n, 3n) {}; });
check(function () { return class { static [Math.pow(2n, 3n)]() {} }; });
check(function () { return [Math.pow(2n, 3n)]; });
check(function () { return Math.pow(2n, (console.log('argument'), 3n)); });
