function run(input) {
 if (input) {
  console.log("yes");
  (class { static { console.log("class"); } }) ?? 0;
 } else {
  console.log("no");
 }
}
run(true);
run(false);
function alternate(input) {
 if (input) console.log("yes");
 else {
  console.log("prefix");
  (class { static { console.log("alternate"); } }) || 0;
 }
}
alternate(true);
alternate(false);
function first(input) {
 if (input) {
  (class { static { console.log("first"); } }) ?? 0;
  console.log("after");
 } else console.log("no");
}
first(true);
first(false);
