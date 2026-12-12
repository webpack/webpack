## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] )[13,14] {[15,16] return[17,23] num[24,25] ;[25,26] }[27,28] var[29,32] name[33,36] =[37,38] name[39,46] .[46,47] name[47,50] ,[50,51] name[52,53] =[54,55] num[56,57] ,[57,58] name[59,60] =[61,62] num[63,64] ;[64,65] name[66,69] ([69,70] name[70,73] ([73,74] )[74,75] +/-[76,77] ([78,79] num[79,80] +/-[81,82] string[83,86|84,85]="a" )[86,87] +/-[88,89] string[90,93|91,92]="b" ,[93,94] name[95,98] ([98,99] )[99,100] +/-[101,102] string[103,106|104,105]="a" +/-[107,108] ([109,110] num[110,111] +/-[112,113] num[114,115] )[115,116] ,[116,117] name[118,119] +/-[120,121] num[122,123] +/-[124,125] ([126,127] num[127,128] +/-[129,130] num[131,132] )[132,133] +/-[134,135] string[136,139|137,138]="b" ,[139,140] name[141,144] ([144,145] )[145,146] +/-[147,148] string[149,152|150,151]="a" +/-[153,154] ([155,156] string[156,159|157,158]="b" +/-[160,161] name[162,163] )[163,164] )[164,165] ;[165,166] end=167
```

## parses: tree

```
Program[0,167] sourceType="module"
  body[0]: FunctionDeclaration[0,28]
    id: Identifier[9,12] name="bar"
    body: BlockStatement[15,28]
      body: ReturnStatement[17,26]
        argument: Literal[24,25] value=1 raw="1"
  body[1]: VariableDeclaration[29,65] kind="var"
    declarations[0]: VariableDeclarator[33,50]
      id: Identifier[33,36] name="foo"
      init: MemberExpression[39,50]
        object: Identifier[39,46] name="console"
        property: Identifier[47,50] name="log"
    declarations[1]: VariableDeclarator[52,57]
      id: Identifier[52,53] name="x"
      init: Literal[56,57] value=2 raw="2"
    declarations[2]: VariableDeclarator[59,64]
      id: Identifier[59,60] name="c"
      init: Literal[63,64] value=3 raw="3"
  body[2]: ExpressionStatement[66,166]
    expression: CallExpression[66,165]
      callee: Identifier[66,69] name="foo"
      arguments[0]: BinaryExpression[70,93] operator="+"
        left: BinaryExpression[70,87] operator="+"
          left: CallExpression[70,75]
            callee: Identifier[70,73] name="bar"
          right: BinaryExpression[79,86] operator="+"
            left: Literal[79,80] value=1 raw="1"
            right: Literal[83,86] value="a" raw="\"a\""
        right: Literal[90,93] value="b" raw="\"b\""
      arguments[1]: BinaryExpression[95,116] operator="+"
        left: BinaryExpression[95,106] operator="+"
          left: CallExpression[95,100]
            callee: Identifier[95,98] name="bar"
          right: Literal[103,106] value="a" raw="\"a\""
        right: BinaryExpression[110,115] operator="+"
          left: Literal[110,111] value=2 raw="2"
          right: Literal[114,115] value=3 raw="3"
      arguments[2]: BinaryExpression[118,139] operator="+"
        left: BinaryExpression[118,133] operator="+"
          left: BinaryExpression[118,123] operator="+"
            left: Identifier[118,119] name="x"
            right: Literal[122,123] value=1 raw="1"
          right: BinaryExpression[127,132] operator="+"
            left: Literal[127,128] value=1 raw="1"
            right: Literal[131,132] value=2 raw="2"
        right: Literal[136,139] value="b" raw="\"b\""
      arguments[3]: BinaryExpression[141,164] operator="+"
        left: BinaryExpression[141,152] operator="+"
          left: CallExpression[141,146]
            callee: Identifier[141,144] name="bar"
          right: Literal[149,152] value="a" raw="\"a\""
        right: BinaryExpression[156,163] operator="+"
          left: Literal[156,159] value="b" raw="\"b\""
          right: Identifier[162,163] name="c"
```

## prints {"mode":"beautify"}: code

```
function bar() {
  return 1;
}
var foo = console.log, x = 2, c = 3;
foo(
  bar() + (1 + "a") + "b",
  bar() + "a" + (2 + 3),
  x + 1 + (1 + 2) + "b",
  bar() + "a" + ("b" + c)
);
```

## prints {"mode":"minify"}: code

```
function bar(){return 1}var foo=console.log,x=2,c=3;foo(bar()+(1+"a")+"b",bar()+"a"+(2+3),x+1+(1+2)+"b",bar()+"a"+("b"+c));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function bar(){return 1}var foo=console.log,x=2,c=3;foo(bar()+"1ab",bar()+"a5",x+1+3+"b",bar()+"ab"+c);
```

## prints {"mode":"copy"}: code

```
function bar() { return 1; }
var foo = console.log, x = 2, c = 3;
foo(bar() + (1 + "a") + "b", bar() + "a" + (2 + 3), x + 1 + (1 + 2) + "b", bar() + "a" + ("b" + c));

```
