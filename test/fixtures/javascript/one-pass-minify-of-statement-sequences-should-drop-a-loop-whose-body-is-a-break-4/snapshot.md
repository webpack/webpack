## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] var[13,16] name[17,18] =[18,19] name[19,20] ([20,21] )[21,22] ;[22,23] for[23,26] ([26,27] ;[27,28] ;[28,29] name[29,30] ([30,31] )[31,32] )[32,33] break[33,38] ;[38,39] name[39,40] ([40,41] )[41,42] }[42,43] end=43
```

## parses: tree

```
Program[0,43] sourceType="module"
  body: FunctionDeclaration[0,43]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,43]
      body[0]: VariableDeclaration[13,23] kind="var"
        declarations: VariableDeclarator[17,22]
          id: Identifier[17,18] name="a"
          init: CallExpression[19,22]
            callee: Identifier[19,20] name="g"
      body[1]: ForStatement[23,39]
        update: CallExpression[29,32]
          callee: Identifier[29,30] name="a"
        body: BreakStatement[33,39]
      body[2]: ExpressionStatement[39,42]
        expression: CallExpression[39,42]
          callee: Identifier[39,40] name="h"
```

## prints {"mode":"beautify"}: code

```
function f() {
  var a = g();
  for (;;a()) break;
  h();
}
```

## prints {"mode":"minify"}: code

```
function f(){var a=g();for(;;a())break;h()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){g(),h()}
```

## prints {"mode":"copy"}: code

```
function f(){var a=g();for(;;a())break;h()}
```
