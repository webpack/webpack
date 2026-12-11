## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] )[13,14] {[14,15] return[15,21] num[22,23] }[23,24] var[24,27] name[28,31] =[31,32] name[32,39] .[39,40] name[40,43] ,[43,44] name[44,45] =[45,46] num[46,47] ,[47,48] name[48,49] =[49,50] num[50,51] ;[51,52] name[52,55] ([55,56] name[56,59] ([59,60] )[60,61] +/-[61,62] string[62,67|63,66]="1ab" ,[67,68] name[68,71] ([71,72] )[72,73] +/-[73,74] string[74,78|75,77]="a5" ,[78,79] name[79,80] +/-[80,81] num[81,82] +/-[82,83] num[83,84] +/-[84,85] string[85,88|86,87]="b" ,[88,89] name[89,92] ([92,93] )[93,94] +/-[94,95] string[95,98|96,97]="a" +/-[98,99] ([99,100] string[100,103|101,102]="b" +/-[103,104] name[104,105] )[105,106] )[106,107] ;[107,108] end=108
```

## parses: tree

```
Program[0,108] sourceType="module"
  body[0]: FunctionDeclaration[0,24]
    id: Identifier[9,12] name="bar"
    body: BlockStatement[14,24]
      body: ReturnStatement[15,23]
        argument: Literal[22,23] value=1 raw="1"
  body[1]: VariableDeclaration[24,52] kind="var"
    declarations[0]: VariableDeclarator[28,43]
      id: Identifier[28,31] name="foo"
      init: MemberExpression[32,43]
        object: Identifier[32,39] name="console"
        property: Identifier[40,43] name="log"
    declarations[1]: VariableDeclarator[44,47]
      id: Identifier[44,45] name="x"
      init: Literal[46,47] value=2 raw="2"
    declarations[2]: VariableDeclarator[48,51]
      id: Identifier[48,49] name="c"
      init: Literal[50,51] value=3 raw="3"
  body[2]: ExpressionStatement[52,108]
    expression: CallExpression[52,107]
      callee: Identifier[52,55] name="foo"
      arguments[0]: BinaryExpression[56,67] operator="+"
        left: CallExpression[56,61]
          callee: Identifier[56,59] name="bar"
        right: Literal[62,67] value="1ab" raw="\"1ab\""
      arguments[1]: BinaryExpression[68,78] operator="+"
        left: CallExpression[68,73]
          callee: Identifier[68,71] name="bar"
        right: Literal[74,78] value="a5" raw="\"a5\""
      arguments[2]: BinaryExpression[79,88] operator="+"
        left: BinaryExpression[79,84] operator="+"
          left: BinaryExpression[79,82] operator="+"
            left: Identifier[79,80] name="x"
            right: Literal[81,82] value=1 raw="1"
          right: Literal[83,84] value=3 raw="3"
        right: Literal[85,88] value="b" raw="\"b\""
      arguments[3]: BinaryExpression[89,106] operator="+"
        left: BinaryExpression[89,98] operator="+"
          left: CallExpression[89,94]
            callee: Identifier[89,92] name="bar"
          right: Literal[95,98] value="a" raw="\"a\""
        right: BinaryExpression[100,105] operator="+"
          left: Literal[100,103] value="b" raw="\"b\""
          right: Identifier[104,105] name="c"
```

## prints {"mode":"beautify"}: code

```
function bar() {
  return 1;
}
var foo = console.log, x = 2, c = 3;
foo(bar() + "1ab", bar() + "a5", x + 1 + 3 + "b", bar() + "a" + ("b" + c));
```

## prints {"mode":"minify"}: code

```
function bar(){return 1}var foo=console.log,x=2,c=3;foo(bar()+"1ab",bar()+"a5",x+1+3+"b",bar()+"a"+("b"+c));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function bar(){return 1}var foo=console.log,x=2,c=3;foo(bar()+"1ab",bar()+"a5",x+1+3+"b",bar()+"ab"+c);
```

## prints {"mode":"copy"}: code

```
function bar(){return 1}var foo=console.log,x=2,c=3;foo(bar()+"1ab",bar()+"a5",x+1+3+"b",bar()+"a"+("b"+c));
```
