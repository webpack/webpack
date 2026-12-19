export const values = [];

const object = { value: 3 }
export { object };
(function () { values.push(object.value); })();

const expression = function () { return 4; }
export { expression };
(function () { values.push(expression()); })();

const ClassExpression = class {}
export { ClassExpression };
(function () { values.push(new ClassExpression() instanceof ClassExpression); })();

if (global.flag) values.push(0); else values.push(5)
export {};
(function () { values.push(6); })();

for (let index = 0; index < 1; index++) values.push(7)
export {};
(function () { values.push(8); })();

label: values.push(9)
export {};
(function () { values.push(10); })();

let assigned;
if (global.flag) {} else assigned = { value: 11 }
export {};
(function () { values.push(assigned.value); })();

for (let index = 0; index < 1; index++) assigned = { value: 12 }
export {};
(function () { values.push(assigned.value); })();

export const exportedExpression = function () { return 13; }
export {};
(function () { values.push(exportedExpression()); })();
