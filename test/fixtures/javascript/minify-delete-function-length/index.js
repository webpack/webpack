function plain(a, b) {}
console.log(plain.length);
function removed(a, b) {}
delete removed.length;
console.log(removed.length);
function dynamic(a, b) {}
delete dynamic[key];
console.log(dynamic.length);
