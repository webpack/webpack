## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] var[14,17] name[18,19] =[20,21] ([22,23] )[23,24] =>[25,27] name[28,29] ;[29,30] name[31,32] ([32,33] name[33,34] )[34,35] }[36,37] function[38,46] name[47,48] ([48,49] )[49,50] {[50,51] var[52,55] name[56,57] =[58,59] name[60,65] ([66,67] )[67,68] =>[69,71] num[72,73] ;[73,74] name[75,76] ([76,77] name[77,78] )[78,79] }[80,81] end=81
```

## parses: tree

```
Program[0,81] sourceType="module"
  body[0]: FunctionDeclaration[0,37]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,37]
      body[0]: VariableDeclaration[14,30] kind="var"
        declarations: VariableDeclarator[18,29]
          id: Identifier[18,19] name="g"
          init: ArrowFunctionExpression[22,29] expression
            body: Identifier[28,29] name="a"
      body[1]: ExpressionStatement[31,35]
        expression: CallExpression[31,35]
          callee: Identifier[31,32] name="h"
          arguments: Identifier[33,34] name="g"
  body[1]: FunctionDeclaration[38,81]
    id: Identifier[47,48] name="i"
    body: BlockStatement[50,81]
      body[0]: VariableDeclaration[52,74] kind="var"
        declarations: VariableDeclarator[56,73]
          id: Identifier[56,57] name="k"
          init: ArrowFunctionExpression[60,73] expression async
            body: Literal[72,73] value=1 raw="1"
      body[1]: ExpressionStatement[75,79]
        expression: CallExpression[75,79]
          callee: Identifier[75,76] name="h"
          arguments: Identifier[77,78] name="k"
```

## prints {"mode":"beautify"}: code

```
function f() {
  var g = () => a;
  h(g);
}
function i() {
  var k = async () => 1;
  h(k);
}
```

## prints {"mode":"minify"}: code

```
function f(){var g=()=>a;h(g)}function i(){var k=async()=>1;h(k)}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){h(()=>a)}function i(){h(async()=>1)}
```

## prints {"mode":"copy"}: code

```
function f(){ var g = () => a; h(g) } function i(){ var k = async () => 1; h(k) }
```
