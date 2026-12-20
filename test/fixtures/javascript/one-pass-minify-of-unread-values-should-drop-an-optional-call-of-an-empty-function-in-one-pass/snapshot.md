## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] ([11,12] ([12,13] )[13,14] =>[15,17] {[18,19] }[19,20] )[20,21] ?.[21,23] ([23,24] name[24,25] )[25,26] ;[26,27] ([28,29] ([29,30] )[30,31] =>[32,34] {[35,36] }[36,37] )[37,38] ?.[38,40] ([40,41] name[41,42] ,[42,43] name[44,51] .[51,52] name[52,55] ([55,56] string[56,59|57,58]="a" )[59,60] ,[60,61] name[62,69] .[69,70] name[70,73] ([73,74] string[74,77|75,76]="b" )[77,78] )[78,79] ;[79,80] ([81,82] function[82,90] ([91,92] )[92,93] {[94,95] }[95,96] )[96,97] ?.[97,99] ([99,100] name[100,107] .[107,108] name[108,111] ([111,112] string[112,115|113,114]="c" )[115,116] )[116,117] ;[117,118] name[119,126] .[126,127] name[127,130] ([130,131] name[131,132] )[132,133] ;[133,134] end=135
```

## parses: tree

```
Program[0,135] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="x"
      init: Literal[8,9] value=1 raw="1"
  body[1]: ExpressionStatement[11,27]
    expression: ChainExpression[11,26]
      expression: CallExpression[11,26] optional
        callee: ArrowFunctionExpression[12,20]
          body: BlockStatement[18,20]
        arguments: Identifier[24,25] name="x"
  body[2]: ExpressionStatement[28,80]
    expression: ChainExpression[28,79]
      expression: CallExpression[28,79] optional
        callee: ArrowFunctionExpression[29,37]
          body: BlockStatement[35,37]
        arguments[0]: Identifier[41,42] name="x"
        arguments[1]: CallExpression[44,60]
          callee: MemberExpression[44,55]
            object: Identifier[44,51] name="console"
            property: Identifier[52,55] name="log"
          arguments: Literal[56,59] value="a" raw="\"a\""
        arguments[2]: CallExpression[62,78]
          callee: MemberExpression[62,73]
            object: Identifier[62,69] name="console"
            property: Identifier[70,73] name="log"
          arguments: Literal[74,77] value="b" raw="\"b\""
  body[3]: ExpressionStatement[81,118]
    expression: ChainExpression[81,117]
      expression: CallExpression[81,117] optional
        callee: FunctionExpression[82,96]
          body: BlockStatement[94,96]
        arguments: CallExpression[100,116]
          callee: MemberExpression[100,111]
            object: Identifier[100,107] name="console"
            property: Identifier[108,111] name="log"
          arguments: Literal[112,115] value="c" raw="\"c\""
  body[4]: ExpressionStatement[119,134]
    expression: CallExpression[119,133]
      callee: MemberExpression[119,130]
        object: Identifier[119,126] name="console"
        property: Identifier[127,130] name="log"
      arguments: Identifier[131,132] name="x"
```

## prints {"mode":"beautify"}: code

```
var x = 1;
(() => {})?.(x);
(() => {})?.(x, console.log("a"), console.log("b"));
(function () {})?.(console.log("c"));
console.log(x);
```

## prints {"mode":"minify"}: code

```
var x=1;(()=>{})?.(x);(()=>{})?.(x,console.log("a"),console.log("b"));(function(){})?.(console.log("c"));console.log(x);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var x=1;console.log("a"),console.log("b"),console.log("c"),console.log(x);
```

## prints {"mode":"copy"}: code

```
var x = 1;
(() => {})?.(x);
(() => {})?.(x, console.log("a"), console.log("b"));
(function () {})?.(console.log("c"));
console.log(x);

```
