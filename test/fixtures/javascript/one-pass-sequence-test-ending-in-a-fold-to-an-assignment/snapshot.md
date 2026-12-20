## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] function[11,19] name[20,23] ([23,24] name[24,25] )[25,26] {[27,28] ([30,31] num[31,32] ,[32,33] num[34,35] &&[36,38] ([39,40] name[40,41] _=[42,46] num[47,48] )[48,49] )[49,50] ?[51,52] name[53,54] ([54,55] )[55,56] :[57,58] name[59,60] ([60,61] ([61,62] name[62,63] =[64,65] num[66,67] )[67,68] )[68,69] ;[69,70] return[72,78] name[79,80] ;[80,81] }[82,83] function[84,92] name[93,94] ([94,95] )[95,96] {[97,98] }[98,99] function[100,108] name[109,110] ([110,111] )[111,112] {[113,114] }[114,115] name[116,123] .[123,124] name[124,127] ([127,128] name[128,131] ([131,132] num[132,133] )[133,134] ,[134,135] name[136,137] )[137,138] ;[138,139] end=140
```

## parses: tree

```
Program[0,140] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="c"
      init: Literal[8,9] value=0 raw="0"
  body[1]: FunctionDeclaration[11,83]
    id: Identifier[20,23] name="run"
    params: Identifier[24,25] name="p"
    body: BlockStatement[27,83]
      body[0]: ExpressionStatement[30,70]
        expression: ConditionalExpression[30,69]
          test: SequenceExpression[31,49]
            expressions[0]: Literal[31,32] value=0 raw="0"
            expressions[1]: LogicalExpression[34,49] operator="&&"
              left: Literal[34,35] value=1 raw="1"
              right: AssignmentExpression[40,48] operator=">>>="
                left: Identifier[40,41] name="p"
                right: Literal[47,48] value=0 raw="0"
          consequent: CallExpression[53,56]
            callee: Identifier[53,54] name="g"
          alternate: CallExpression[59,69]
            callee: Identifier[59,60] name="h"
            arguments: AssignmentExpression[62,67] operator="="
              left: Identifier[62,63] name="c"
              right: Literal[66,67] value=1 raw="1"
      body[1]: ReturnStatement[72,81]
        argument: Identifier[79,80] name="p"
  body[2]: FunctionDeclaration[84,99]
    id: Identifier[93,94] name="g"
    body: BlockStatement[97,99]
  body[3]: FunctionDeclaration[100,115]
    id: Identifier[109,110] name="h"
    body: BlockStatement[113,115]
  body[4]: ExpressionStatement[116,139]
    expression: CallExpression[116,138]
      callee: MemberExpression[116,127]
        object: Identifier[116,123] name="console"
        property: Identifier[124,127] name="log"
      arguments[0]: CallExpression[128,134]
        callee: Identifier[128,131] name="run"
        arguments: Literal[132,133] value=2 raw="2"
      arguments[1]: Identifier[136,137] name="c"
```

## prints {"mode":"beautify"}: code

```
var c = 0;
function run(p) {
  (0, 1 && (p >>>= 0)) ? g() : h(c = 1);
  return p;
}
function g() {}
function h() {}
console.log(run(2), c);
```

## prints {"mode":"minify"}: code

```
var c=0;function run(p){(0,1&&(p>>>=0))?g():h(c=1);return p}function g(){}function h(){}console.log(run(2),c);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var c=0;function run(p){return(0,p>>>=0)?g():h(c=1),p}function g(){}function h(){}console.log(run(2),c);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var c=0;function run(n){return(0,n>>>=0)?g():h(c=1),n}function g(){}function h(){}console.log(run(2),c);
```

## prints {"mode":"copy"}: code

```
var c = 0;
function run(p) {
	(0, 1 && (p >>>= 0)) ? g() : h((c = 1));
	return p;
}
function g() {}
function h() {}
console.log(run(2), c);

```
