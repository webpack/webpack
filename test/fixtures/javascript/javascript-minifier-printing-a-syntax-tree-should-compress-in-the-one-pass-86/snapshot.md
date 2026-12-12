## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] var[14,17] name[18,19] =[20,21] function[22,30] ([30,31] )[31,32] {[32,33] return[34,40] num[41,42] }[43,44] ;[44,45] name[46,47] ([47,48] name[48,49] )[49,50] +/-[51,52] num[53,54] }[55,56] function[57,65] name[66,67] ([67,68] )[68,69] {[69,70] var[71,74] name[75,76] =[77,78] ([79,80] )[80,81] =>[82,84] {[85,86] }[86,87] ;[87,88] name[89,90] ([90,91] name[91,92] )[92,93] }[94,95] end=95
```

## parses: tree

```
Program[0,95] sourceType="module"
  body[0]: FunctionDeclaration[0,56]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,56]
      body[0]: VariableDeclaration[14,45] kind="var"
        declarations: VariableDeclarator[18,44]
          id: Identifier[18,19] name="g"
          init: FunctionExpression[22,44]
            body: BlockStatement[32,44]
              body: ReturnStatement[34,42]
                argument: Literal[41,42] value=1 raw="1"
      body[1]: ExpressionStatement[46,54]
        expression: BinaryExpression[46,54] operator="+"
          left: CallExpression[46,50]
            callee: Identifier[46,47] name="h"
            arguments: Identifier[48,49] name="g"
          right: Literal[53,54] value=1 raw="1"
  body[1]: FunctionDeclaration[57,95]
    id: Identifier[66,67] name="i"
    body: BlockStatement[69,95]
      body[0]: VariableDeclaration[71,88] kind="var"
        declarations: VariableDeclarator[75,87]
          id: Identifier[75,76] name="k"
          init: ArrowFunctionExpression[79,87]
            body: BlockStatement[85,87]
      body[1]: ExpressionStatement[89,93]
        expression: CallExpression[89,93]
          callee: Identifier[89,90] name="h"
          arguments: Identifier[91,92] name="k"
```

## prints {"mode":"beautify"}: code

```
function f() {
  var g =
    function() {
      return 1;
    };
  h(g) + 1;
}
function i() {
  var k = () => {};
  h(k);
}
```

## prints {"mode":"minify"}: code

```
function f(){var g=function(){return 1};h(g)+1}function i(){var k=()=>{};h(k)}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){h(function(){return 1})+1}function i(){h(()=>{})}
```

## prints {"mode":"copy"}: code

```
function f(){ var g = function(){ return 1 }; h(g) + 1 } function i(){ var k = () => {}; h(k) }
```
