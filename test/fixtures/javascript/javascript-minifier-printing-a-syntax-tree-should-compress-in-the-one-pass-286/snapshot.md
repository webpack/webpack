## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] var[13,16] name[17,18] =[18,19] function[19,27] ([27,28] )[28,29] {[29,30] var[30,33] name[34,35] =[35,36] num[36,37] ;[37,38] var[38,41] name[42,43] ;[43,44] name[44,45] =[45,46] name[46,47] ([47,48] name[48,49] )[49,50] ;[50,51] return[51,57] name[58,59] }[59,60] ([60,61] )[61,62] ;[62,63] return[63,69] [[69,70] name[70,71] ,[71,72] name[72,73] ][73,74] }[74,75] end=75
```

## parses: tree

```
Program[0,75] sourceType="module"
  body: FunctionDeclaration[0,75]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,75]
      body[0]: VariableDeclaration[13,63] kind="var"
        declarations: VariableDeclarator[17,62]
          id: Identifier[17,18] name="r"
          init: CallExpression[19,62]
            callee: FunctionExpression[19,60]
              body: BlockStatement[29,60]
                body[0]: VariableDeclaration[30,38] kind="var"
                  declarations: VariableDeclarator[34,37]
                    id: Identifier[34,35] name="k"
                    init: Literal[36,37] value=2 raw="2"
                body[1]: VariableDeclaration[38,44] kind="var"
                  declarations: VariableDeclarator[42,43]
                    id: Identifier[42,43] name="v"
                body[2]: ExpressionStatement[44,51]
                  expression: AssignmentExpression[44,50] operator="="
                    left: Identifier[44,45] name="v"
                    right: CallExpression[46,50]
                      callee: Identifier[46,47] name="g"
                      arguments: Identifier[48,49] name="k"
                body[3]: ReturnStatement[51,59]
                  argument: Identifier[58,59] name="v"
      body[1]: ReturnStatement[63,74]
        argument: ArrayExpression[69,74]
          elements[0]: Identifier[70,71] name="r"
          elements[1]: Identifier[72,73] name="r"
```

## prints {"mode":"beautify"}: code

```
function f() {
  var r =
    function () {
      var k = 2;
      var v;
      v = g(k);
      return v;
    }();
  return [r, r];
}
```

## prints {"mode":"minify"}: code

```
function f(){var r=function(){var k=2;var v;v=g(k);return v}();return[r,r]}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){var r=g(2);return[r,r]}
```

## prints {"mode":"copy"}: code

```
function f(){var r=function(){var k=2;var v;v=g(k);return v}();return[r,r]}
```
