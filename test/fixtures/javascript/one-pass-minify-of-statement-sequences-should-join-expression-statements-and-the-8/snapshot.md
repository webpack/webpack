## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] ([13,14] function[14,22] ([22,23] )[23,24] {[24,25] var[25,28] name[29,30] =[30,31] name[31,32] ([32,33] )[33,34] ;[34,35] name[35,36] ([36,37] name[37,38] ,[38,39] name[39,40] )[40,41] }[41,42] )[42,43] ([43,44] )[44,45] ;[45,46] return[46,52] name[53,54] }[54,55] end=55
```

## parses: tree

```
Program[0,55] sourceType="module"
  body: FunctionDeclaration[0,55]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,55]
      body[0]: ExpressionStatement[13,46]
        expression: CallExpression[13,45]
          callee: FunctionExpression[14,42]
            body: BlockStatement[24,42]
              body[0]: VariableDeclaration[25,35] kind="var"
                declarations: VariableDeclarator[29,34]
                  id: Identifier[29,30] name="y"
                  init: CallExpression[31,34]
                    callee: Identifier[31,32] name="g"
              body[1]: ExpressionStatement[35,41]
                expression: CallExpression[35,41]
                  callee: Identifier[35,36] name="h"
                  arguments[0]: Identifier[37,38] name="y"
                  arguments[1]: Identifier[39,40] name="y"
      body[1]: ReturnStatement[46,54]
        argument: Identifier[53,54] name="k"
```

## prints {"mode":"beautify"}: code

```
function f() {
  (
    function () {
      var y = g();
      h(y, y);
    }
  )();
  return k;
}
```

## prints {"mode":"minify"}: code

```
function f(){(function(){var y=g();h(y,y)})();return k}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){var n=g();h(n,n);return k}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false},"source":"a.js"}: code

```
function f(){var n=g();h(n,n);return k}
```

## prints {"mode":"copy"}: code

```
function f(){(function(){var y=g();h(y,y)})();return k}
```
