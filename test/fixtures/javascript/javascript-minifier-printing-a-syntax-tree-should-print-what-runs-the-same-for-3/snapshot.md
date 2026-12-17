## tokenizes: tokens

```
!/~[0,1] function[1,9] ([9,10] )[10,11] {[11,12] function[12,20] name[21,24] ([24,25] name[25,26] )[26,27] {[27,28] name[28,35] .[35,36] name[36,39] ([39,40] string[40,45|41,44]="foo" ,[45,46] name[46,47] )[47,48] ;[48,49] if[49,51] ([51,52] name[52,53] )[53,54] name[54,57] ([57,58] name[58,59] +/-[59,60] num[60,61] )[61,62] }[62,63] function[63,71] name[72,75] ([75,76] name[76,77] )[77,78] {[78,79] name[79,86] .[86,87] name[87,90] ([90,91] string[91,96|92,95]="bar" ,[96,97] name[97,98] )[98,99] ;[99,100] if[100,102] ([102,103] name[103,104] )[104,105] name[105,108] ([108,109] name[109,110] +/-[110,111] num[111,112] )[112,113] }[113,114] function[114,122] name[123,126] ([126,127] name[127,128] )[128,129] {[129,130] name[130,137] .[137,138] name[138,141] ([141,142] string[142,147|143,146]="qux" ,[147,148] name[148,149] )[149,150] ;[150,151] if[151,153] ([153,154] name[154,155] )[155,156] name[156,159] ([159,160] name[160,161] +/-[161,162] num[162,163] )[163,164] }[164,165] name[165,168] ([168,169] num[169,170] )[170,171] }[171,172] ([172,173] )[173,174] ;[174,175] end=175
```

## parses: tree

```
Program[0,175] sourceType="module"
  body: ExpressionStatement[0,175]
    expression: UnaryExpression[0,174] prefix operator="!"
      argument: CallExpression[1,174]
        callee: FunctionExpression[1,172]
          body: BlockStatement[11,172]
            body[0]: FunctionDeclaration[12,63]
              id: Identifier[21,24] name="foo"
              params: Identifier[25,26] name="x"
              body: BlockStatement[27,63]
                body[0]: ExpressionStatement[28,49]
                  expression: CallExpression[28,48]
                    callee: MemberExpression[28,39]
                      object: Identifier[28,35] name="console"
                      property: Identifier[36,39] name="log"
                    arguments[0]: Literal[40,45] value="foo" raw="\"foo\""
                    arguments[1]: Identifier[46,47] name="x"
                body[1]: IfStatement[49,62]
                  test: Identifier[52,53] name="x"
                  consequent: ExpressionStatement[54,62]
                    expression: CallExpression[54,62]
                      callee: Identifier[54,57] name="bar"
                      arguments: BinaryExpression[58,61] operator="-"
                        left: Identifier[58,59] name="x"
                        right: Literal[60,61] value=1 raw="1"
            body[1]: FunctionDeclaration[63,114]
              id: Identifier[72,75] name="bar"
              params: Identifier[76,77] name="x"
              body: BlockStatement[78,114]
                body[0]: ExpressionStatement[79,100]
                  expression: CallExpression[79,99]
                    callee: MemberExpression[79,90]
                      object: Identifier[79,86] name="console"
                      property: Identifier[87,90] name="log"
                    arguments[0]: Literal[91,96] value="bar" raw="\"bar\""
                    arguments[1]: Identifier[97,98] name="x"
                body[1]: IfStatement[100,113]
                  test: Identifier[103,104] name="x"
                  consequent: ExpressionStatement[105,113]
                    expression: CallExpression[105,113]
                      callee: Identifier[105,108] name="qux"
                      arguments: BinaryExpression[109,112] operator="-"
                        left: Identifier[109,110] name="x"
                        right: Literal[111,112] value=1 raw="1"
            body[2]: FunctionDeclaration[114,165]
              id: Identifier[123,126] name="qux"
              params: Identifier[127,128] name="x"
              body: BlockStatement[129,165]
                body[0]: ExpressionStatement[130,151]
                  expression: CallExpression[130,150]
                    callee: MemberExpression[130,141]
                      object: Identifier[130,137] name="console"
                      property: Identifier[138,141] name="log"
                    arguments[0]: Literal[142,147] value="qux" raw="\"qux\""
                    arguments[1]: Identifier[148,149] name="x"
                body[1]: IfStatement[151,164]
                  test: Identifier[154,155] name="x"
                  consequent: ExpressionStatement[156,164]
                    expression: CallExpression[156,164]
                      callee: Identifier[156,159] name="foo"
                      arguments: BinaryExpression[160,163] operator="-"
                        left: Identifier[160,161] name="x"
                        right: Literal[162,163] value=1 raw="1"
            body[3]: ExpressionStatement[165,171]
              expression: CallExpression[165,171]
                callee: Identifier[165,168] name="qux"
                arguments: Literal[169,170] value=4 raw="4"
```

## prints {"mode":"beautify"}: code

```
!function () {
  function foo(x) {
    console.log("foo", x);
    if (x) bar(x - 1);
  }
  function bar(x) {
    console.log("bar", x);
    if (x) qux(x - 1);
  }
  function qux(x) {
    console.log("qux", x);
    if (x) foo(x - 1);
  }
  qux(4);
}();
```

## prints {"mode":"minify"}: code

```
!function(){function foo(x){console.log("foo",x);if(x)bar(x-1)}function bar(x){console.log("bar",x);if(x)qux(x-1)}function qux(x){console.log("qux",x);if(x)foo(x-1)}qux(4)}();
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":false}: code

```
!function(){function o(x){console.log("qux",x),x&&function(x){console.log("foo",x),x&&function(x){console.log("bar",x),x&&o(x-1)}(x-1)}(x-1)}o(4)}();
```

## prints {"mode":"copy"}: code

```
!function(){function foo(x){console.log("foo",x);if(x)bar(x-1)}function bar(x){console.log("bar",x);if(x)qux(x-1)}function qux(x){console.log("qux",x);if(x)foo(x-1)}qux(4)}();
```
