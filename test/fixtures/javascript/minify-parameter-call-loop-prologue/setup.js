var events = [];
var context = { factor: 2 };
var _ = { identity: function(value) { events.push(["identity", value]); return value; } };
function lookupIterator(iterator) {
 events.push(["lookup", typeof iterator]);
 return typeof iterator === "function" ? iterator : function(value) { events.push(["key", iterator, value[iterator]]); return value[iterator]; };
}
