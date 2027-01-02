## tokenizes: tokens

```
name[0,3] name[4,9] =[10,11] num[12,13] ;[13,14] function[15,23] name[24,28] ([28,29] )[29,30] {[31,32] return[33,39] name[40,45] ;[45,46] }[47,48] function[49,57] name[58,64] ([64,65] name[65,70] )[70,71] {[72,73] return[74,80] [[81,82] name[82,86] ([86,87] )[87,88] ,[88,89] name[90,95] ][95,96] ;[96,97] }[98,99] function[100,108] name[109,116] ([116,117] name[117,122] )[122,123] {[124,125] return[126,132] typeof[133,139] name[140,145] ==/!=/===/!==[146,149] string[150,161|151,160]="undefined" ;[161,162] }[163,164] name[165,172] .[172,173] name[173,176] ([176,177] name[177,181] ([181,182] )[182,183] ,[183,184] name[185,191] ([191,192] num[192,193] )[193,194] ,[194,195] name[196,203] ([203,204] void[204,208] num[209,210] )[210,211] ,[211,212] name[213,220] ([220,221] {[221,222] }[222,223] )[223,224] )[224,225] ;[225,226] end=227
```

## parses: tree

```
Program[0,227] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="let"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,9] name="value"
      init: Literal[12,13] value=7 raw="7"
  body[1]: FunctionDeclaration[15,48]
    id: Identifier[24,28] name="read"
    body: BlockStatement[31,48]
      body: ReturnStatement[33,46]
        argument: Identifier[40,45] name="value"
  body[2]: FunctionDeclaration[49,99]
    id: Identifier[58,64] name="nested"
    params: Identifier[65,70] name="value"
    body: BlockStatement[72,99]
      body: ReturnStatement[74,97]
        argument: ArrayExpression[81,96]
          elements[0]: CallExpression[82,88]
            callee: Identifier[82,86] name="read"
          elements[1]: Identifier[90,95] name="value"
  body[3]: FunctionDeclaration[100,164]
    id: Identifier[109,116] name="present"
    params: Identifier[117,122] name="input"
    body: BlockStatement[124,164]
      body: ReturnStatement[126,162]
        argument: BinaryExpression[133,161] operator="!=="
          left: UnaryExpression[133,145] prefix operator="typeof"
            argument: Identifier[140,145] name="input"
          right: Literal[150,161] value="undefined" raw="\"undefined\""
  body[4]: ExpressionStatement[165,226]
    expression: CallExpression[165,225]
      callee: MemberExpression[165,176]
        object: Identifier[165,172] name="console"
        property: Identifier[173,176] name="log"
      arguments[0]: CallExpression[177,183]
        callee: Identifier[177,181] name="read"
      arguments[1]: CallExpression[185,194]
        callee: Identifier[185,191] name="nested"
        arguments: Literal[192,193] value=9 raw="9"
      arguments[2]: CallExpression[196,211]
        callee: Identifier[196,203] name="present"
        arguments: UnaryExpression[204,210] prefix operator="void"
          argument: Literal[209,210] value=0 raw="0"
      arguments[3]: CallExpression[213,224]
        callee: Identifier[213,220] name="present"
        arguments: ObjectExpression[221,223]
```

## prints {"mode":"beautify"}: code

```
let value = 7;
function read() {
  return value;
}
function nested(value) {
  return [read(), value];
}
function present(input) {
  return typeof input !== "undefined";
}
console.log(read(), nested(9), present(void 0), present({}));
```

## prints {"mode":"minify"}: code

```
let value=7;function read(){return value}function nested(value){return[read(),value]}function present(input){return typeof input!=="undefined"}console.log(read(),nested(9),present(void 0),present({}));
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
let value=7;function read(){return value}function nested(e){return[read(),e]}function present(e){return"u">typeof e}console.log(read(),nested(9),present(void 0),present({}));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
let value=7;function read(){return value}function nested(value){return[read(),value]}function present(input){return"u">typeof input}console.log(read(),nested(9),present(void 0),present({}));
```

## prints {"mode":"copy"}: code

```
let value = 7;
function read() { return value; }
function nested(value) { return [read(), value]; }
function present(input) { return typeof input !== "undefined"; }
console.log(read(), nested(9), present(void 0), present({}));

```
