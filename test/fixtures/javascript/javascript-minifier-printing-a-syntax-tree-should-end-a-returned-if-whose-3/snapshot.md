## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] if[16,18] ([18,19] name[19,20] )[20,21] return[21,27] num[28,29] ;[29,30] else[30,34] if[35,37] ([37,38] name[38,39] ([39,40] name[40,41] )[41,42] )[42,43] return[43,49] num[50,51] ;[51,52] else[52,56] return[57,63] num[64,65] ;[65,66] name[66,67] ([67,68] )[68,69] }[69,70] function[70,78] name[79,80] ([80,81] name[81,82] )[82,83] {[83,84] return[84,90] name[91,92] }[92,93] function[93,101] name[102,103] ([103,104] )[104,105] {[105,106] }[106,107] name[107,114] .[114,115] name[115,118] ([118,119] name[119,120] ([120,121] num[121,122] ,[122,123] num[123,124] )[124,125] ,[125,126] name[126,127] ([127,128] num[128,129] ,[129,130] num[130,131] )[131,132] ,[132,133] name[133,134] ([134,135] num[135,136] ,[136,137] num[137,138] )[138,139] )[139,140] end=140
```

## parses: tree

```
Program[0,140] sourceType="module"
  body[0]: FunctionDeclaration[0,70]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[13,14] name="b"
    body: BlockStatement[15,70]
      body[0]: IfStatement[16,66]
        test: Identifier[19,20] name="a"
        consequent: ReturnStatement[21,30]
          argument: Literal[28,29] value=1 raw="1"
        alternate: IfStatement[35,66]
          test: CallExpression[38,42]
            callee: Identifier[38,39] name="g"
            arguments: Identifier[40,41] name="b"
          consequent: ReturnStatement[43,52]
            argument: Literal[50,51] value=2 raw="2"
          alternate: ReturnStatement[57,66]
            argument: Literal[64,65] value=2 raw="2"
      body[1]: ExpressionStatement[66,69]
        expression: CallExpression[66,69]
          callee: Identifier[66,67] name="h"
  body[1]: FunctionDeclaration[70,93]
    id: Identifier[79,80] name="g"
    params: Identifier[81,82] name="x"
    body: BlockStatement[83,93]
      body: ReturnStatement[84,92]
        argument: Identifier[91,92] name="x"
  body[2]: FunctionDeclaration[93,107]
    id: Identifier[102,103] name="h"
    body: BlockStatement[105,107]
  body[3]: ExpressionStatement[107,140]
    expression: CallExpression[107,140]
      callee: MemberExpression[107,118]
        object: Identifier[107,114] name="console"
        property: Identifier[115,118] name="log"
      arguments[0]: CallExpression[119,125]
        callee: Identifier[119,120] name="f"
        arguments[0]: Literal[121,122] value=0 raw="0"
        arguments[1]: Literal[123,124] value=0 raw="0"
      arguments[1]: CallExpression[126,132]
        callee: Identifier[126,127] name="f"
        arguments[0]: Literal[128,129] value=1 raw="1"
        arguments[1]: Literal[130,131] value=0 raw="0"
      arguments[2]: CallExpression[133,139]
        callee: Identifier[133,134] name="f"
        arguments[0]: Literal[135,136] value=0 raw="0"
        arguments[1]: Literal[137,138] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f(a, b) {
  if (a) return 1; else if (g(b)) return 2; else return 2;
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
function f(a,b){if(a)return 1;else if(g(b))return 2;else return 2;h()}function g(x){return x}function h(){}console.log(f(0,0),f(1,0),f(0,1));
```

## prints {"mode":"minify","compress":{"dead_code":false},"mangle":false}: code

```
function f(a,b){return a?1:g(b)?2:2;h()}function g(x){return x}function h(){}console.log(f(0,0),f(1,0),f(0,1));
```

## prints {"mode":"copy"}: code

```
function f(a,b){if(a)return 1;else if(g(b))return 2;else return 2;h()}function g(x){return x}function h(){}console.log(f(0,0),f(1,0),f(0,1))
```
