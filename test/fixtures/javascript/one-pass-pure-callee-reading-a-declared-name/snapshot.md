## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,28] ([28,29] )[29,30] {[31,32] return[34,40] num[41,42] ;[42,43] }[44,45] function[46,54] name[55,61] ([61,62] )[62,63] {[64,65] name[67,70] .[70,71] name[71,75] ([75,76] string[76,84|77,83]="second" )[84,85] ;[85,86] return[88,94] num[95,96] ;[96,97] }[98,99] comment[100,113|102,111|100,102]/* ([114,115] ([115,116] )[116,117] =>[118,120] name[121,126] ([126,127] )[127,128] )[128,129] ([129,130] name[130,136] ([136,137] )[137,138] )[138,139] ;[139,140] name[141,147] ([147,148] )[148,149] ;[149,150] name[151,158] .[158,159] name[159,162] ([162,163] name[163,166] .[166,167] name[167,171] ([171,172] )[172,173] )[173,174] ;[174,175] end=176
```

## parses: tree

```
Program[0,176] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,45]
    id: Identifier[23,28] name="first"
    body: BlockStatement[31,45]
      body: ReturnStatement[34,43]
        argument: Literal[41,42] value=1 raw="1"
  body[2]: FunctionDeclaration[46,99]
    id: Identifier[55,61] name="second"
    body: BlockStatement[64,99]
      body[0]: ExpressionStatement[67,86]
        expression: CallExpression[67,85]
          callee: MemberExpression[67,75]
            object: Identifier[67,70] name="log"
            property: Identifier[71,75] name="push"
          arguments: Literal[76,84] value="second" raw="\"second\""
      body[1]: ReturnStatement[88,97]
        argument: Literal[95,96] value=2 raw="2"
  body[3]: ExpressionStatement[114,140]
    expression: CallExpression[114,139]
      callee: ArrowFunctionExpression[115,128] expression
        body: CallExpression[121,128]
          callee: Identifier[121,126] name="first"
      arguments: CallExpression[130,138]
        callee: Identifier[130,136] name="second"
  body[4]: ExpressionStatement[141,150]
    expression: CallExpression[141,149]
      callee: Identifier[141,147] name="second"
  body[5]: ExpressionStatement[151,175]
    expression: CallExpression[151,174]
      callee: MemberExpression[151,162]
        object: Identifier[151,158] name="console"
        property: Identifier[159,162] name="log"
      arguments: CallExpression[163,173]
        callee: MemberExpression[163,171]
          object: Identifier[163,166] name="log"
          property: Identifier[167,171] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function first() {
  return 1;
}
function second() {
  log.push("second");
  return 2;
}
(() => first())(second());
second();
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function first(){return 1}function second(){log.push("second");return 2}(()=>first())(second());second();console.log(log.join());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var log=[];function second(){return log.push("second"),2}second(),second(),console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function first(){return 1}function second(){return log.push("second"),2}second(),second(),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function first() {
	return 1;
}
function second() {
	log.push("second");
	return 2;
}
/*#__PURE__*/ (() => first())(second());
second();
console.log(log.join());

```
