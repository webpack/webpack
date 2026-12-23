console.log(decodeURI(10n), decodeURIComponent(10n));
try { decodeURI("%"); } catch(error) { console.log(error.name); }
try { new decodeURI(10n); } catch(error) { console.log(error.name); }
decodeURI({toString() { console.log("convert"); return "10"; }});
decodeURI(10n, console.log("extra"));
(function(decodeURI) { decodeURI(10n); })(function(value) { console.log("shadowed", value); });
const original = decodeURI;
try {
 decodeURI = function(value) { console.log("replaced", value); return "replacement"; };
 decodeURI(10n);
} finally { decodeURI = original; }
