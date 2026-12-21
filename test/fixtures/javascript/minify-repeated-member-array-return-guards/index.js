var events = [];
var object = {
 get value() { events.push("get"); return 3; },
 set value(input) { events.push("set:" + input); }
};
function key() { events.push("key"); return "value"; }
function generic(record) {
 record[key()] = 1;
 return [events.push("array"), record[key()]];
}
function unrelated(record) {
 record.value = 1;
 return [2, 3];
}
function commented(record) {
 record.value = 2;
 /* keep repeated return */
 return [record.other, record.value];
}
console.log(generic(object).join(","), events.join(","));
console.log(unrelated(object).join(","), unrelated(object).join(","));
console.log(commented(object).join(","));
