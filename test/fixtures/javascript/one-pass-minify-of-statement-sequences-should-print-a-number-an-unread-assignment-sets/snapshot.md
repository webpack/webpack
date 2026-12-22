## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] var[14,17] name[18,19] ,[19,20] name[20,21] ;[21,22] if[22,24] ([24,25] name[25,26] )[26,27] return[27,33] ([33,34] name[34,35] =[35,36] num[36,37] )[37,38] +/-[38,39] ([39,40] name[40,41] =[41,42] num[42,43] )[43,44] }[44,45] function[45,53] name[54,55] ([55,56] )[56,57] {[57,58] var[58,61] name[62,63] ;[63,64] return[64,70] ([70,71] name[71,72] =[72,73] num[73,74] )[74,75] .[75,76] name[76,83] ([83,84] )[84,85] }[85,86] function[86,94] name[95,96] ([96,97] )[97,98] {[98,99] var[99,102] name[103,104] ;[104,105] return[105,111] num[112,113] +/-[113,114] ([114,115] name[115,116] =[116,117] num[117,118] )[118,119] }[119,120] name[120,127] .[127,128] name[128,131] ([131,132] name[132,133] ([133,134] num[134,135] )[135,136] ,[136,137] name[137,138] ([138,139] )[139,140] ,[140,141] name[141,142] ([142,143] )[143,144] )[144,145] end=145
```

## parses: tree

```
Program[0,145] sourceType="module"
  body[0]: FunctionDeclaration[0,45]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="c"
    body: BlockStatement[13,45]
      body[0]: VariableDeclaration[14,22] kind="var"
        declarations[0]: VariableDeclarator[18,19]
          id: Identifier[18,19] name="a"
        declarations[1]: VariableDeclarator[20,21]
          id: Identifier[20,21] name="b"
      body[1]: IfStatement[22,44]
        test: Identifier[25,26] name="c"
        consequent: ReturnStatement[27,44]
          argument: BinaryExpression[33,44] operator="+"
            left: AssignmentExpression[34,37] operator="="
              left: Identifier[34,35] name="a"
              right: Literal[36,37] value=2 raw="2"
            right: AssignmentExpression[40,43] operator="="
              left: Identifier[40,41] name="b"
              right: Literal[42,43] value=3 raw="3"
  body[1]: FunctionDeclaration[45,86]
    id: Identifier[54,55] name="g"
    body: BlockStatement[57,86]
      body[0]: VariableDeclaration[58,64] kind="var"
        declarations: VariableDeclarator[62,63]
          id: Identifier[62,63] name="a"
      body[1]: ReturnStatement[64,85]
        argument: CallExpression[70,85]
          callee: MemberExpression[70,83]
            object: AssignmentExpression[71,74] operator="="
              left: Identifier[71,72] name="a"
              right: Literal[73,74] value=2 raw="2"
            property: Identifier[76,83] name="toFixed"
  body[2]: FunctionDeclaration[86,120]
    id: Identifier[95,96] name="h"
    body: BlockStatement[98,120]
      body[0]: VariableDeclaration[99,105] kind="var"
        declarations: VariableDeclarator[103,104]
          id: Identifier[103,104] name="a"
      body[1]: ReturnStatement[105,119]
        argument: BinaryExpression[112,119] operator="-"
          left: Literal[112,113] value=1 raw="1"
          right: AssignmentExpression[115,118] operator="="
            left: Identifier[115,116] name="a"
            right: Literal[117,118] value=2 raw="2"
  body[3]: ExpressionStatement[120,145]
    expression: CallExpression[120,145]
      callee: MemberExpression[120,131]
        object: Identifier[120,127] name="console"
        property: Identifier[128,131] name="log"
      arguments[0]: CallExpression[132,136]
        callee: Identifier[132,133] name="f"
        arguments: Literal[134,135] value=1 raw="1"
      arguments[1]: CallExpression[137,140]
        callee: Identifier[137,138] name="g"
      arguments[2]: CallExpression[141,144]
        callee: Identifier[141,142] name="h"
```

## prints {"mode":"beautify"}: code

```
function f(c) {
  var a, b;
  if (c) return (a = 2) + (b = 3);
}
function g() {
  var a;
  return (a = 2).toFixed();
}
function h() {
  var a;
  return 1 - (a = 2);
}
console.log(f(1), g(), h());
```

## prints {"mode":"minify"}: code

```
function f(c){var a,b;if(c)return(a=2)+(b=3)}function g(){var a;return(a=2).toFixed()}function h(){var a;return 1-(a=2)}console.log(f(1),g(),h());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(c){if(c)return 5}function g(){return"2"}function h(){return-1}console.log(f(1),g(),h());
```

## prints {"mode":"copy"}: code

```
function f(c){var a,b;if(c)return(a=2)+(b=3)}function g(){var a;return(a=2).toFixed()}function h(){var a;return 1-(a=2)}console.log(f(1),g(),h())
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":false,"sourceType":"script"}: code

```
function f(n){if(n)return 5}function g(){return"2"}function h(){return-1}console.log(f(1),g(),h());
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":true,"sourceType":"module"}: code

```
console.log(5,"2",-1);
```
