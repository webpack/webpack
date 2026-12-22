function f() {
 const createSelector = key => data => data[key];
 const selector = createSelector("value");
 console.log(selector({ value: 100 }));
}
f();
f();
