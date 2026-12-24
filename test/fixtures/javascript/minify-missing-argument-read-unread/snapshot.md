## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,15] ,[15,16] name[17,18] )[18,19] {[20,21] return[23,29] name[30,31] ,[31,32] name[33,34] ;[34,35] }[36,37] function[38,46] name[47,52] ([52,53] name[53,54] ,[54,55] name[56,57] )[57,58] {[59,60] return[62,68] name[69,70] ,[70,71] name[72,73] ;[73,74] }[75,76] function[77,85] name[86,92] ([92,93] name[93,94] )[94,95] {[96,97] return[99,105] void[106,110] name[111,112] ;[112,113] }[114,115] name[116,123] .[123,124] name[124,127] ([127,128] name[128,132] ([132,133] )[133,134] ,[134,135] name[136,141] ([141,142] )[142,143] ,[143,144] name[145,151] ([151,152] )[152,153] )[153,154] ;[154,155] end=156
```

## parses: tree

```
Program[0,156] sourceType="module"
  body[0]: FunctionDeclaration[0,37]
    id: Identifier[9,13] name="last"
    params[0]: Identifier[14,15] name="a"
    params[1]: Identifier[17,18] name="b"
    body: BlockStatement[20,37]
      body: ReturnStatement[23,35]
        argument: SequenceExpression[30,34]
          expressions[0]: Identifier[30,31] name="a"
          expressions[1]: Identifier[33,34] name="b"
  body[1]: FunctionDeclaration[38,76]
    id: Identifier[47,52] name="first"
    params[0]: Identifier[53,54] name="a"
    params[1]: Identifier[56,57] name="b"
    body: BlockStatement[59,76]
      body: ReturnStatement[62,74]
        argument: SequenceExpression[69,73]
          expressions[0]: Identifier[69,70] name="b"
          expressions[1]: Identifier[72,73] name="a"
  body[2]: FunctionDeclaration[77,115]
    id: Identifier[86,92] name="voided"
    params: Identifier[93,94] name="a"
    body: BlockStatement[96,115]
      body: ReturnStatement[99,113]
        argument: UnaryExpression[106,112] prefix operator="void"
          argument: Identifier[111,112] name="a"
  body[3]: ExpressionStatement[116,155]
    expression: CallExpression[116,154]
      callee: MemberExpression[116,127]
        object: Identifier[116,123] name="console"
        property: Identifier[124,127] name="log"
      arguments[0]: CallExpression[128,134]
        callee: Identifier[128,132] name="last"
      arguments[1]: CallExpression[136,143]
        callee: Identifier[136,141] name="first"
      arguments[2]: CallExpression[145,153]
        callee: Identifier[145,151] name="voided"
```

## prints {"mode":"beautify"}: code

```
function last(a, b) {
  return a, b;
}
function first(a, b) {
  return b, a;
}
function voided(a) {
  return void a;
}
console.log(last(), first(), voided());
```

## prints {"mode":"minify"}: code

```
function last(a,b){return a,b}function first(a,b){return b,a}function voided(a){return void a}console.log(last(),first(),voided());
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function last(n,t){return t}function first(n,t){return n}function voided(n){}console.log(last(),first(),voided());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log((void 0,void 0),(void 0,void 0),void void 0);
```

## prints {"mode":"copy"}: code

```
function last(a, b) {
	return a, b;
}
function first(a, b) {
	return b, a;
}
function voided(a) {
	return void a;
}
console.log(last(), first(), voided());

```
