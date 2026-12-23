function same(expected, actual) { console.log(expected === actual); }
same("00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", '0'.repeat(260));
same("\"".repeat(30), "\"".repeat(30));
const descriptor = Object.getOwnPropertyDescriptor(Number.prototype, 'toFixed');
try {
 Object.defineProperty(Number.prototype, 'toFixed', { configurable: true, get: function () {
  console.log('get');
  return function (digits) { console.log('call', Number(this), digits); return 'replacement'; };
 }});
 same('1.00000000000000000', (1).toFixed(17));
} finally { Object.defineProperty(Number.prototype, 'toFixed', descriptor); }
