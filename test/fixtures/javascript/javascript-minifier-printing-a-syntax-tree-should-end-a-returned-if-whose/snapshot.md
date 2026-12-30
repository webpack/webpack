## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] if[14,16] ([16,17] name[17,18] ([18,19] name[19,20] )[20,21] )[21,22] return[22,28] num[29,30] ;[30,31] else[31,35] return[36,42] num[43,44] ;[44,45] name[45,46] ([46,47] )[47,48] }[48,49] function[49,57] name[58,59] ([59,60] name[60,61] )[61,62] {[62,63] return[63,69] name[70,71] }[71,72] function[72,80] name[81,82] ([82,83] )[83,84] {[84,85] }[85,86] name[86,93] .[93,94] name[94,97] ([97,98] name[98,99] ([99,100] num[100,101] ,[101,102] num[102,103] )[103,104] ,[104,105] name[105,106] ([106,107] num[107,108] ,[108,109] num[109,110] )[110,111] ,[111,112] name[112,113] ([113,114] num[114,115] ,[115,116] num[116,117] )[117,118] )[118,119] end=119
```

## parses: tree

```
Program[0,119] sourceType="module"
  body[0]: FunctionDeclaration[0,49]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,49]
      body[0]: IfStatement[14,45]
        test: CallExpression[17,21]
          callee: Identifier[17,18] name="g"
          arguments: Identifier[19,20] name="a"
        consequent: ReturnStatement[22,31]
          argument: Literal[29,30] value=1 raw="1"
        alternate: ReturnStatement[36,45]
          argument: Literal[43,44] value=1 raw="1"
      body[1]: ExpressionStatement[45,48]
        expression: CallExpression[45,48]
          callee: Identifier[45,46] name="h"
  body[1]: FunctionDeclaration[49,72]
    id: Identifier[58,59] name="g"
    params: Identifier[60,61] name="x"
    body: BlockStatement[62,72]
      body: ReturnStatement[63,71]
        argument: Identifier[70,71] name="x"
  body[2]: FunctionDeclaration[72,86]
    id: Identifier[81,82] name="h"
    body: BlockStatement[84,86]
  body[3]: ExpressionStatement[86,119]
    expression: CallExpression[86,119]
      callee: MemberExpression[86,97]
        object: Identifier[86,93] name="console"
        property: Identifier[94,97] name="log"
      arguments[0]: CallExpression[98,104]
        callee: Identifier[98,99] name="f"
        arguments[0]: Literal[100,101] value=0 raw="0"
        arguments[1]: Literal[102,103] value=0 raw="0"
      arguments[1]: CallExpression[105,111]
        callee: Identifier[105,106] name="f"
        arguments[0]: Literal[107,108] value=1 raw="1"
        arguments[1]: Literal[109,110] value=0 raw="0"
      arguments[2]: CallExpression[112,118]
        callee: Identifier[112,113] name="f"
        arguments[0]: Literal[114,115] value=0 raw="0"
        arguments[1]: Literal[116,117] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  if (g(a)) return 1; else return 1;
  h();
}
function g(x) {
  return x;
}
function h() {}
console.log(f(0, 0), f(1, 0), f(0, 1));
```

## prints {"mode":"minify"}: code

```
function f(a){if(g(a))return 1;else return 1;h()}function g(x){return x}function h(){}console.log(f(0,0),f(1,0),f(0,1));
```

## prints {"mode":"minify","compress":{"dead_code":false},"mangle":false}: code

```
function f(a){return g(a),1;h()}function g(x){return x}function h(){}console.log(f(0,0),f(1,0),f(0,1));
```

## prints {"mode":"copy"}: code

```
function f(a){if(g(a))return 1;else return 1;h()}function g(x){return x}function h(){}console.log(f(0,0),f(1,0),f(0,1))
```
