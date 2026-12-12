## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] if[16,18] ([18,19] name[19,20] )[20,21] return[21,27] num[28,29] ;[29,30] else[30,34] if[35,37] ([37,38] name[38,39] )[39,40] return[40,46] num[47,48] ;[48,49] else[49,53] return[54,60] num[61,62] ;[62,63] name[63,64] ([64,65] )[65,66] }[66,67] function[67,75] name[76,77] ([77,78] name[78,79] )[79,80] {[80,81] return[81,87] name[88,89] }[89,90] function[90,98] name[99,100] ([100,101] )[101,102] {[102,103] }[103,104] name[104,111] .[111,112] name[112,115] ([115,116] name[116,117] ([117,118] num[118,119] ,[119,120] num[120,121] )[121,122] ,[122,123] name[123,124] ([124,125] num[125,126] ,[126,127] num[127,128] )[128,129] ,[129,130] name[130,131] ([131,132] num[132,133] ,[133,134] num[134,135] )[135,136] )[136,137] end=137
```

## parses: tree

```
Program[0,137] sourceType="module"
  body[0]: FunctionDeclaration[0,67]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[13,14] name="b"
    body: BlockStatement[15,67]
      body[0]: IfStatement[16,63]
        test: Identifier[19,20] name="a"
        consequent: ReturnStatement[21,30]
          argument: Literal[28,29] value=1 raw="1"
        alternate: IfStatement[35,63]
          test: Identifier[38,39] name="b"
          consequent: ReturnStatement[40,49]
            argument: Literal[47,48] value=2 raw="2"
          alternate: ReturnStatement[54,63]
            argument: Literal[61,62] value=2 raw="2"
      body[1]: ExpressionStatement[63,66]
        expression: CallExpression[63,66]
          callee: Identifier[63,64] name="h"
  body[1]: FunctionDeclaration[67,90]
    id: Identifier[76,77] name="g"
    params: Identifier[78,79] name="x"
    body: BlockStatement[80,90]
      body: ReturnStatement[81,89]
        argument: Identifier[88,89] name="x"
  body[2]: FunctionDeclaration[90,104]
    id: Identifier[99,100] name="h"
    body: BlockStatement[102,104]
  body[3]: ExpressionStatement[104,137]
    expression: CallExpression[104,137]
      callee: MemberExpression[104,115]
        object: Identifier[104,111] name="console"
        property: Identifier[112,115] name="log"
      arguments[0]: CallExpression[116,122]
        callee: Identifier[116,117] name="f"
        arguments[0]: Literal[118,119] value=0 raw="0"
        arguments[1]: Literal[120,121] value=0 raw="0"
      arguments[1]: CallExpression[123,129]
        callee: Identifier[123,124] name="f"
        arguments[0]: Literal[125,126] value=1 raw="1"
        arguments[1]: Literal[127,128] value=0 raw="0"
      arguments[2]: CallExpression[130,136]
        callee: Identifier[130,131] name="f"
        arguments[0]: Literal[132,133] value=0 raw="0"
        arguments[1]: Literal[134,135] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f(a, b) {
  if (a) return 1; else if (b) return 2; else return 2;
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
function f(a,b){if(a)return 1;else if(b)return 2;else return 2;h()}function g(x){return x}function h(){}console.log(f(0,0),f(1,0),f(0,1));
```

## prints {"mode":"minify","compress":{"dead_code":false},"mangle":false}: code

```
function f(a,b){return a?1:2;h()}function g(x){return x}function h(){}console.log(f(0,0),f(1,0),f(0,1));
```

## prints {"mode":"copy"}: code

```
function f(a,b){if(a)return 1;else if(b)return 2;else return 2;h()}function g(x){return x}function h(){}console.log(f(0,0),f(1,0),f(0,1))
```
