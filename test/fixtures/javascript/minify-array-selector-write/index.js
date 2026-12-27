var tools = { pick: items => items[0] };
var select = tools;
select.pick = items => items[1];
console.log(select.pick([3, console.log("second")]));
