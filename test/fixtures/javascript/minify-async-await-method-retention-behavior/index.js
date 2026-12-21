var events = [];
var value = {
 then(resolve) {
  events.push("then");
  resolve(7);
 }
};
events.push("before");
var promise = {
 async p(input) {
  events.push("enter");
  return await input;
 }
}.p(value);
events.push("after");
promise.then(function (result) {
 events.push("resolve:" + result);
 console.log(events.join(","));
});
