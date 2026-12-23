function read(property, input) {
  var __proto__ = 7;
  var object = { property, __proto__ };
  var { property: selected, ...remaining } = object;
  var { value = 9 } = input;
  return [Object.keys(object).join(','), object.property, Object.getPrototypeOf(object) === Object.prototype, object.__proto__, selected, remaining.__proto__, value];
}
console.log(read(3, {}).join('|'));
function originalName(originalValue) {
  return { originalValue };
}
console.log(Object.keys(originalName(4)).join(','), originalName(4).originalValue);

function wide(__proto__, property, parameter2, parameter3, parameter4, parameter5, parameter6, parameter7, parameter8, parameter9, parameter10, parameter11, parameter12, parameter13, parameter14, parameter15, parameter16, parameter17, parameter18, parameter19, parameter20, parameter21, parameter22, parameter23, parameter24, parameter25, parameter26, parameter27, parameter28, parameter29, parameter30, parameter31, parameter32, parameter33, parameter34, parameter35, parameter36, parameter37, parameter38, parameter39, parameter40, parameter41, parameter42, parameter43, parameter44, parameter45, parameter46, parameter47, parameter48, parameter49, parameter50, parameter51, parameter52, parameter53, parameter54, parameter55, parameter56, parameter57, parameter58, parameter59) {
  return { property, __proto__ };
}
console.log("wide", Object.keys(wide(7, 3)).join(","), wide(7, 3).__proto__);
