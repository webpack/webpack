## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] var[14,17] name[18,19] =[20,21] function[22,30] ([30,31] )[31,32] {[32,33] }[33,34] ;[34,35] name[36,37] ([37,38] {[38,39] name[40,41] :[41,42] name[43,44] }[45,46] )[46,47] ;[47,48] var[49,52] name[53,54] =[55,56] function[57,65] ([65,66] )[66,67] {[67,68] }[68,69] ;[69,70] name[71,72] ([72,73] name[73,74] +/-[75,76] num[77,78] )[78,79] ;[79,80] var[81,84] name[85,86] =[87,88] function[89,97] ([97,98] )[98,99] {[99,100] }[100,101] ;[101,102] name[103,104] ([104,105] {[105,106] [[107,108] name[108,109] ][109,110] :[110,111] num[112,113] }[114,115] )[115,116] }[117,118] end=118
```

## parses: tree

```
Program[0,118] sourceType="module"
  body: FunctionDeclaration[0,118]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,118]
      body[0]: VariableDeclaration[14,35] kind="var"
        declarations: VariableDeclarator[18,34]
          id: Identifier[18,19] name="m"
          init: FunctionExpression[22,34]
            body: BlockStatement[32,34]
      body[1]: ExpressionStatement[36,48]
        expression: CallExpression[36,47]
          callee: Identifier[36,37] name="h"
          arguments: ObjectExpression[38,46]
            properties: Property[40,44] kind="init"
              key: Identifier[40,41] name="k"
              value: Identifier[43,44] name="m"
      body[2]: VariableDeclaration[49,70] kind="var"
        declarations: VariableDeclarator[53,69]
          id: Identifier[53,54] name="n"
          init: FunctionExpression[57,69]
            body: BlockStatement[67,69]
      body[3]: ExpressionStatement[71,80]
        expression: CallExpression[71,79]
          callee: Identifier[71,72] name="h"
          arguments: BinaryExpression[73,78] operator="+"
            left: Identifier[73,74] name="n"
            right: Literal[77,78] value=1 raw="1"
      body[4]: VariableDeclaration[81,102] kind="var"
        declarations: VariableDeclarator[85,101]
          id: Identifier[85,86] name="p"
          init: FunctionExpression[89,101]
            body: BlockStatement[99,101]
      body[5]: ExpressionStatement[103,116]
        expression: CallExpression[103,116]
          callee: Identifier[103,104] name="h"
          arguments: ObjectExpression[105,115]
            properties: Property[107,113] computed kind="init"
              key: Identifier[108,109] name="p"
              value: Literal[112,113] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f() {
  var m = function () {};
  h({ k: m });
  var n = function () {};
  h(n + 1);
  var p = function () {};
  h({ [p]: 1 });
}
```

## prints {"mode":"minify"}: code

```
function f(){var m=function(){};h({k:m});var n=function(){};h(n+1);var p=function(){};h({[p]:1})}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){h({k:function(){}}),h(function(){}+1),h({[function(){}]:1})}
```

## prints {"mode":"copy"}: code

```
function f(){ var m = function(){}; h({ k: m }); var n = function(){}; h(n + 1); var p = function(){}; h({ [p]: 1 }) }
```
