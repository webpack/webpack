## tokenizes: tokens

```
name[0,1] =[1,2] ([2,3] )[3,4] =>[4,6] {[6,7] function[7,15] name[16,22] ([22,23] )[23,24] {[24,25] }[25,26] name[26,32] ([32,33] )[33,34] }[34,35] ;[35,36] name[36,37] =[37,38] ([38,39] )[39,40] =>[40,42] {[42,43] var[43,46] name[47,48] =[48,49] function[49,57] ([57,58] )[58,59] {[59,60] }[60,61] ;[61,62] name[62,63] ([63,64] )[64,65] ;[65,66] name[66,67] ([67,68] )[68,69] }[69,70] ;[70,71] function[71,79] name[80,81] ([81,82] )[82,83] {[83,84] function[84,92] name[93,94] ([94,95] )[95,96] {[96,97] }[97,98] if[98,100] ([100,101] name[101,102] )[102,103] {[103,104] name[104,105] ([105,106] )[106,107] }[107,108] else[108,112] name[113,114] ([114,115] )[115,116] }[116,117] function[117,125] name[126,127] ([127,128] )[128,129] {[129,130] function[130,138] name[139,140] ([140,141] )[141,142] {[142,143] }[143,144] name[144,145] ([145,146] name[146,147] ([147,148] name[148,149] ([149,150] )[150,151] )[151,152] )[152,153] }[153,154] end=154
```

## parses: tree

```
Program[0,154] sourceType="module"
  body[0]: ExpressionStatement[0,36]
    expression: AssignmentExpression[0,35] operator="="
      left: Identifier[0,1] name="x"
      right: ArrowFunctionExpression[2,35]
        body: BlockStatement[6,35]
          body[0]: FunctionDeclaration[7,26]
            id: Identifier[16,22] name="nested"
            body: BlockStatement[24,26]
          body[1]: ExpressionStatement[26,34]
            expression: CallExpression[26,34]
              callee: Identifier[26,32] name="nested"
  body[1]: ExpressionStatement[36,71]
    expression: AssignmentExpression[36,70] operator="="
      left: Identifier[36,37] name="y"
      right: ArrowFunctionExpression[38,70]
        body: BlockStatement[42,70]
          body[0]: VariableDeclaration[43,62] kind="var"
            declarations: VariableDeclarator[47,61]
              id: Identifier[47,48] name="n"
              init: FunctionExpression[49,61]
                body: BlockStatement[59,61]
          body[1]: ExpressionStatement[62,66]
            expression: CallExpression[62,65]
              callee: Identifier[62,63] name="n"
          body[2]: ExpressionStatement[66,69]
            expression: CallExpression[66,69]
              callee: Identifier[66,67] name="g"
  body[2]: FunctionDeclaration[71,117]
    id: Identifier[80,81] name="f"
    body: BlockStatement[83,117]
      body[0]: FunctionDeclaration[84,98]
        id: Identifier[93,94] name="n"
        body: BlockStatement[96,98]
      body[1]: IfStatement[98,116]
        test: Identifier[101,102] name="a"
        consequent: BlockStatement[103,108]
          body: ExpressionStatement[104,107]
            expression: CallExpression[104,107]
              callee: Identifier[104,105] name="n"
        alternate: ExpressionStatement[113,116]
          expression: CallExpression[113,116]
            callee: Identifier[113,114] name="b"
  body[3]: FunctionDeclaration[117,154]
    id: Identifier[126,127] name="k"
    body: BlockStatement[129,154]
      body[0]: FunctionDeclaration[130,144]
        id: Identifier[139,140] name="n"
        body: BlockStatement[142,144]
      body[1]: ExpressionStatement[144,153]
        expression: CallExpression[144,153]
          callee: Identifier[144,145] name="h"
          arguments: CallExpression[146,152]
            callee: Identifier[146,147] name="n"
            arguments: CallExpression[148,151]
              callee: Identifier[148,149] name="g"
```

## prints {"mode":"beautify"}: code

```
x =
  () => {
    function nested() {}
    nested();
  };
y =
  () => {
    var n = function() {};
    n();
    g();
  };
function f() {
  function n() {}
  if (a) {
    n();
  } else b();
}
function k() {
  function n() {}
  h(n(g()));
}
```

## prints {"mode":"minify"}: code

```
x=()=>{function nested(){}nested()};y=()=>{var n=function(){};n();g()};function f(){function n(){}if(a){n()}else b()}function k(){function n(){}h(n(g()))}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x=()=>{},y=()=>{g()};function f(){a||b()}function k(){h(function(){}(g()))}
```

## prints {"mode":"copy"}: code

```
x=()=>{function nested(){}nested()};y=()=>{var n=function(){};n();g()};function f(){function n(){}if(a){n()}else b()}function k(){function n(){}h(n(g()))}
```
