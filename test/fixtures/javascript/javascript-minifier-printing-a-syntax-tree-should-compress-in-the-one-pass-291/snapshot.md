## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] var[16,19] name[20,21] =[21,22] function[22,30] ([30,31] name[31,32] ,[32,33] name[33,34] )[34,35] {[35,36] var[36,39] name[40,41] ;[41,42] name[42,43] =[43,44] name[44,45] ([45,46] name[46,47] )[47,48] ;[48,49] return[49,55] name[56,57] }[57,58] ([58,59] name[59,60] ,[60,61] name[61,62] )[62,63] ;[63,64] return[64,70] [[70,71] name[71,72] ,[72,73] name[73,74] ][74,75] }[75,76] end=76
```

## parses: tree

```
Program[0,76] sourceType="module"
  body: FunctionDeclaration[0,76]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[13,14] name="b"
    body: BlockStatement[15,76]
      body[0]: VariableDeclaration[16,64] kind="var"
        declarations: VariableDeclarator[20,63]
          id: Identifier[20,21] name="r"
          init: CallExpression[22,63]
            callee: FunctionExpression[22,58]
              params[0]: Identifier[31,32] name="x"
              params[1]: Identifier[33,34] name="y"
              body: BlockStatement[35,58]
                body[0]: VariableDeclaration[36,42] kind="var"
                  declarations: VariableDeclarator[40,41]
                    id: Identifier[40,41] name="v"
                body[1]: ExpressionStatement[42,49]
                  expression: AssignmentExpression[42,48] operator="="
                    left: Identifier[42,43] name="v"
                    right: CallExpression[44,48]
                      callee: Identifier[44,45] name="g"
                      arguments: Identifier[46,47] name="y"
                body[2]: ReturnStatement[49,57]
                  argument: Identifier[56,57] name="v"
            arguments[0]: Identifier[59,60] name="a"
            arguments[1]: Identifier[61,62] name="b"
      body[1]: ReturnStatement[64,75]
        argument: ArrayExpression[70,75]
          elements[0]: Identifier[71,72] name="r"
          elements[1]: Identifier[73,74] name="r"
```

## prints {"mode":"beautify"}: code

```
function f(a, b) {
  var r =
    function (x, y) {
      var v;
      v = g(y);
      return v;
    }(a, b);
  return [r, r];
}
```

## prints {"mode":"minify"}: code

```
function f(a,b){var r=function(x,y){var v;v=g(y);return v}(a,b);return[r,r]}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(r,n){var v=g(n);return[v,v]}
```

## prints {"mode":"copy"}: code

```
function f(a,b){var r=function(x,y){var v;v=g(y);return v}(a,b);return[r,r]}
```
