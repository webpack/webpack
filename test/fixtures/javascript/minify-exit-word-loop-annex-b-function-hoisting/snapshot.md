## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] name[13,20] .[20,21] name[21,24] ([24,25] typeof[25,31] name[32,37] )[37,38] ;[38,39] do[39,41] {[41,42] function[42,50] name[51,56] ([56,57] )[57,58] {[58,59] }[59,60] ;[60,61] name[61,65] ([65,66] string[66,76|67,75]="continue" )[76,77] }[77,78] while[78,83] ([83,84] num[84,85] )[85,86] ;[86,87] name[87,94] .[94,95] name[95,98] ([98,99] typeof[99,105] name[106,111] )[111,112] }[112,113] function[113,121] name[122,126] ([126,127] name[127,132] )[132,133] {[133,134] name[134,141] .[141,142] name[142,145] ([145,146] name[146,151] )[151,152] }[152,153] name[153,154] ([154,155] )[155,156] ;[156,157] end=158
```

## parses: tree

```
Program[0,158] sourceType="module"
  body[0]: FunctionDeclaration[0,113]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,113]
      body[0]: ExpressionStatement[13,39]
        expression: CallExpression[13,38]
          callee: MemberExpression[13,24]
            object: Identifier[13,20] name="console"
            property: Identifier[21,24] name="log"
          arguments: UnaryExpression[25,37] prefix operator="typeof"
            argument: Identifier[32,37] name="inner"
      body[1]: DoWhileStatement[39,87]
        body: BlockStatement[41,78]
          body[0]: FunctionDeclaration[42,60]
            id: Identifier[51,56] name="inner"
            body: BlockStatement[58,60]
          body[1]: EmptyStatement[60,61]
          body[2]: ExpressionStatement[61,77]
            expression: CallExpression[61,77]
              callee: Identifier[61,65] name="mark"
              arguments: Literal[66,76] value="continue" raw="\"continue\""
        test: Literal[84,85] value=0 raw="0"
      body[2]: ExpressionStatement[87,112]
        expression: CallExpression[87,112]
          callee: MemberExpression[87,98]
            object: Identifier[87,94] name="console"
            property: Identifier[95,98] name="log"
          arguments: UnaryExpression[99,111] prefix operator="typeof"
            argument: Identifier[106,111] name="inner"
  body[1]: FunctionDeclaration[113,153]
    id: Identifier[122,126] name="mark"
    params: Identifier[127,132] name="value"
    body: BlockStatement[133,153]
      body: ExpressionStatement[134,152]
        expression: CallExpression[134,152]
          callee: MemberExpression[134,145]
            object: Identifier[134,141] name="console"
            property: Identifier[142,145] name="log"
          arguments: Identifier[146,151] name="value"
  body[2]: ExpressionStatement[153,157]
    expression: CallExpression[153,156]
      callee: Identifier[153,154] name="f"
```

## prints {"mode":"beautify"}: code

```
function f() {
  console.log(typeof inner);
  do {
    function inner() {}
    mark("continue");
  } while (0);
  console.log(typeof inner);
}
function mark(value) {
  console.log(value);
}
f();
```

## prints {"mode":"minify"}: code

```
function f(){console.log(typeof inner);do{function inner(){}mark("continue")}while(0);console.log(typeof inner)}function mark(value){console.log(value)}f();
```

## prints {"mode":"minify","ecma":5,"compress":{"side_effects":false,"ecma":5},"mangle":false,"module":false,"sourceType":"script"}: code

```
function f(){console.log(typeof inner);{function inner(){}mark("continue")}console.log(typeof inner)}function mark(value){console.log(value)}f();
```

## prints {"mode":"copy"}: code

```
function f(){console.log(typeof inner);do{function inner(){};mark("continue")}while(0);console.log(typeof inner)}function mark(value){console.log(value)}f();

```
