## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] name[13,14] ([14,15] )[15,16] ;[16,17] ([17,18] function[18,26] ([26,27] )[27,28] {[28,29] var[29,32] name[33,34] =[34,35] name[35,36] ([36,37] )[37,38] ;[38,39] name[39,40] ([40,41] name[41,42] ,[42,43] name[43,44] )[44,45] }[45,46] )[46,47] ([47,48] )[48,49] }[49,50] end=50
```

## parses: tree

```
Program[0,50] sourceType="module"
  body: FunctionDeclaration[0,50]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,50]
      body[0]: ExpressionStatement[13,17]
        expression: CallExpression[13,16]
          callee: Identifier[13,14] name="k"
      body[1]: ExpressionStatement[17,49]
        expression: CallExpression[17,49]
          callee: FunctionExpression[18,46]
            body: BlockStatement[28,46]
              body[0]: VariableDeclaration[29,39] kind="var"
                declarations: VariableDeclarator[33,38]
                  id: Identifier[33,34] name="y"
                  init: CallExpression[35,38]
                    callee: Identifier[35,36] name="g"
              body[1]: ExpressionStatement[39,45]
                expression: CallExpression[39,45]
                  callee: Identifier[39,40] name="h"
                  arguments[0]: Identifier[41,42] name="y"
                  arguments[1]: Identifier[43,44] name="y"
```

## prints {"mode":"beautify"}: code

```
function f() {
  k();
  (
    function () {
      var y = g();
      h(y, y);
    }
  )();
}
```

## prints {"mode":"minify"}: code

```
function f(){k();(function(){var y=g();h(y,y)})()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){k();var n=g();h(n,n)}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false},"source":"a.js"}: code

```
function f(){k();var n=g();h(n,n)}
```

## prints {"mode":"copy"}: code

```
function f(){k();(function(){var y=g();h(y,y)})()}
```
