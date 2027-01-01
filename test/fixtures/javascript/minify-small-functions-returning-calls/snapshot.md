## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] name[13,18] )[18,19] {[20,21] name[23,30] .[30,31] name[31,34] ([34,35] name[35,40] )[40,41] ;[41,42] }[43,44] function[45,53] name[54,58] ([58,59] name[59,60] )[60,61] {[62,63] return[65,71] name[72,73] ([73,74] num[74,75] )[75,76] ;[76,77] }[78,79] function[80,88] name[89,93] ([93,94] name[94,99] )[99,100] {[101,102] return[104,110] name[111,116] ;[116,117] }[118,119] function[120,128] name[129,134] ([134,135] )[135,136] {[137,138] name[140,144] ;[144,145] return[147,153] name[154,158] ([158,159] ([159,160] name[160,161] )[161,162] =>[163,165] name[166,170] ([170,171] name[171,172] )[172,173] )[173,174] ;[174,175] }[176,177] function[178,186] name[187,192] ([192,193] )[193,194] {[195,196] return[198,204] name[205,210] ([210,211] )[211,212] ;[212,213] }[214,215] name[216,219] ([219,220] name[220,225] ([225,226] )[226,227] )[227,228] ;[228,229] end=230
```

## parses: tree

```
Program[0,230] sourceType="module"
  body[0]: FunctionDeclaration[0,44]
    id: Identifier[9,12] name="log"
    params: Identifier[13,18] name="value"
    body: BlockStatement[20,44]
      body: ExpressionStatement[23,42]
        expression: CallExpression[23,41]
          callee: MemberExpression[23,34]
            object: Identifier[23,30] name="console"
            property: Identifier[31,34] name="log"
          arguments: Identifier[35,40] name="value"
  body[1]: FunctionDeclaration[45,79]
    id: Identifier[54,58] name="call"
    params: Identifier[59,60] name="f"
    body: BlockStatement[62,79]
      body: ReturnStatement[65,77]
        argument: CallExpression[72,76]
          callee: Identifier[72,73] name="f"
          arguments: Literal[74,75] value=1 raw="1"
  body[2]: FunctionDeclaration[80,119]
    id: Identifier[89,93] name="same"
    params: Identifier[94,99] name="value"
    body: BlockStatement[101,119]
      body: ReturnStatement[104,117]
        argument: Identifier[111,116] name="value"
  body[3]: FunctionDeclaration[120,177]
    id: Identifier[129,134] name="inner"
    body: BlockStatement[137,177]
      body[0]: ExpressionStatement[140,145]
        expression: Identifier[140,144] name="same"
      body[1]: ReturnStatement[147,175]
        argument: CallExpression[154,174]
          callee: Identifier[154,158] name="call"
          arguments: ArrowFunctionExpression[159,173] expression
            params: Identifier[160,161] name="x"
            body: CallExpression[166,173]
              callee: Identifier[166,170] name="same"
              arguments: Identifier[171,172] name="x"
  body[4]: FunctionDeclaration[178,215]
    id: Identifier[187,192] name="outer"
    body: BlockStatement[195,215]
      body: ReturnStatement[198,213]
        argument: CallExpression[205,212]
          callee: Identifier[205,210] name="inner"
  body[5]: ExpressionStatement[216,229]
    expression: CallExpression[216,228]
      callee: Identifier[216,219] name="log"
      arguments: CallExpression[220,227]
        callee: Identifier[220,225] name="outer"
```

## prints {"mode":"beautify"}: code

```
function log(value) {
  console.log(value);
}
function call(f) {
  return f(1);
}
function same(value) {
  return value;
}
function inner() {
  same;
  return call((x) => same(x));
}
function outer() {
  return inner();
}
log(outer());
```

## prints {"mode":"minify"}: code

```
function log(value){console.log(value)}function call(f){return f(1)}function same(value){return value}function inner(){same;return call(x=>same(x))}function outer(){return inner()}log(outer());
```

## prints {"mode":"minify","compress":{},"mangle":true,"keep_fnames":true,"module":true}: code

```
!function log(n){console.log(n)}(1);
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true}: code

```
!function(n){console.log(n)}(1);
```

## prints {"mode":"copy"}: code

```
function log(value) {
	console.log(value);
}
function call(f) {
	return f(1);
}
function same(value) {
	return value;
}
function inner() {
	same;
	return call((x) => same(x));
}
function outer() {
	return inner();
}
log(outer());

```
