## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] name[13,20] .[20,21] name[21,24] ([24,25] string[25,28|26,27]="b" )[28,29] ;[29,30] return[30,36] num[37,38] }[38,39] function[39,47] name[48,49] ([49,50] )[50,51] {[51,52] name[52,59] .[59,60] name[60,63] ([63,64] string[64,67|65,66]="c" )[67,68] }[68,69] function[69,77] name[78,79] ([79,80] name[80,81] )[81,82] {[82,83] if[83,85] ([85,86] name[86,87] )[87,88] typeof[88,94] name[95,96] ;[96,97] if[97,99] ([99,100] name[100,101] ([101,102] )[102,103] )[103,104] num[104,105] ;[105,106] else[106,110] num[111,112] ;[112,113] if[113,115] ([115,116] name[116,117] )[117,118] num[118,119] ;[119,120] else[120,124] name[125,126] ([126,127] )[127,128] ;[128,129] for[129,132] ([132,133] ;[133,134] ;[134,135] )[135,136] if[136,138] ([138,139] name[139,140] )[140,141] num[141,142] ;[142,143] else[143,147] break[148,153] }[153,154] name[154,155] ([155,156] num[156,157] )[157,158] end=158
```

## parses: tree

```
Program[0,158] sourceType="module"
  body[0]: FunctionDeclaration[0,39]
    id: Identifier[9,10] name="b"
    body: BlockStatement[12,39]
      body[0]: ExpressionStatement[13,30]
        expression: CallExpression[13,29]
          callee: MemberExpression[13,24]
            object: Identifier[13,20] name="console"
            property: Identifier[21,24] name="log"
          arguments: Literal[25,28] value="b" raw="\"b\""
      body[1]: ReturnStatement[30,38]
        argument: Literal[37,38] value=1 raw="1"
  body[1]: FunctionDeclaration[39,69]
    id: Identifier[48,49] name="c"
    body: BlockStatement[51,69]
      body: ExpressionStatement[52,68]
        expression: CallExpression[52,68]
          callee: MemberExpression[52,63]
            object: Identifier[52,59] name="console"
            property: Identifier[60,63] name="log"
          arguments: Literal[64,67] value="c" raw="\"c\""
  body[2]: FunctionDeclaration[69,154]
    id: Identifier[78,79] name="k"
    params: Identifier[80,81] name="a"
    body: BlockStatement[82,154]
      body[0]: IfStatement[83,97]
        test: Identifier[86,87] name="a"
        consequent: ExpressionStatement[88,97]
          expression: UnaryExpression[88,96] prefix operator="typeof"
            argument: Identifier[95,96] name="x"
      body[1]: IfStatement[97,113]
        test: CallExpression[100,103]
          callee: Identifier[100,101] name="b"
        consequent: ExpressionStatement[104,106]
          expression: Literal[104,105] value=1 raw="1"
        alternate: ExpressionStatement[111,113]
          expression: Literal[111,112] value=2 raw="2"
      body[2]: IfStatement[113,129]
        test: Identifier[116,117] name="a"
        consequent: ExpressionStatement[118,120]
          expression: Literal[118,119] value=1 raw="1"
        alternate: ExpressionStatement[125,129]
          expression: CallExpression[125,128]
            callee: Identifier[125,126] name="c"
      body[3]: ForStatement[129,153]
        body: IfStatement[136,153]
          test: Identifier[139,140] name="a"
          consequent: ExpressionStatement[141,143]
            expression: Literal[141,142] value=1 raw="1"
          alternate: BreakStatement[148,153]
  body[3]: ExpressionStatement[154,158]
    expression: CallExpression[154,158]
      callee: Identifier[154,155] name="k"
      arguments: Literal[156,157] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
function b() {
  console.log("b");
  return 1;
}
function c() {
  console.log("c");
}
function k(a) {
  if (a) typeof x;
  if (b()) 1; else 2;
  if (a) 1; else c();
  for (;;) if (a) 1; else break;
}
k(0);
```

## prints {"mode":"minify"}: code

```
function b(){console.log("b");return 1}function c(){console.log("c")}function k(a){if(a)typeof x;if(b())1;else 2;if(a)1;else c();for(;;)if(a)1;else break}k(0);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function b(){return console.log("b"),1}function c(){console.log("c")}function k(a){for(b(),a||c();a;);}k(0);
```

## prints {"mode":"copy"}: code

```
function b(){console.log("b");return 1}function c(){console.log("c")}function k(a){if(a)typeof x;if(b())1;else 2;if(a)1;else c();for(;;)if(a)1;else break}k(0)
```
