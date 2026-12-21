function check(action) {
 try { action(); console.log("ok"); } catch(error) { console.log(error.name); }
}
check(function() { return class extends decodeURI(10n) {}; });
check(function() { return class extends [decodeURI(10n)][0] {}; });
check(function() { return new decodeURI(10n); });
decodeURI(10n, console.log("extra"));
decodeURI({toString() { console.log("convert"); return "10"; }});
