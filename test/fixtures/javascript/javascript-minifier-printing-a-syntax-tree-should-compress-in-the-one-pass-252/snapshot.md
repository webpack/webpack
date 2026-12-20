## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] var[13,16] name[17,18] =[18,19] function[19,27] ([27,28] )[28,29] {[29,30] var[30,33] name[34,35] ;[35,36] return[36,42] name[43,44] }[44,45] ([45,46] )[46,47] ;[47,48] return[48,54] [[54,55] name[55,56] ,[56,57] name[57,58] ][58,59] }[59,60] end=60
```

## parses: tree

```
Program[0,60] sourceType="module"
  body: FunctionDeclaration[0,60]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,60]
      body[0]: VariableDeclaration[13,48] kind="var"
        declarations: VariableDeclarator[17,47]
          id: Identifier[17,18] name="r"
          init: CallExpression[19,47]
            callee: FunctionExpression[19,45]
              body: BlockStatement[29,45]
                body[0]: VariableDeclaration[30,36] kind="var"
                  declarations: VariableDeclarator[34,35]
                    id: Identifier[34,35] name="v"
                body[1]: ReturnStatement[36,44]
                  argument: Identifier[43,44] name="v"
      body[1]: ReturnStatement[48,59]
        argument: ArrayExpression[54,59]
          elements[0]: Identifier[55,56] name="r"
          elements[1]: Identifier[57,58] name="r"
```

## prints {"mode":"beautify"}: code

```
function f() {
  var r =
    function () {
      var v;
      return v;
    }();
  return [r, r];
}
```

## prints {"mode":"minify"}: code

```
function f(){var r=function(){var v;return v}();return[r,r]}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){var r=void 0;return[r,r]}
```

## prints {"mode":"copy"}: code

```
function f(){var r=function(){var v;return v}();return[r,r]}
```
