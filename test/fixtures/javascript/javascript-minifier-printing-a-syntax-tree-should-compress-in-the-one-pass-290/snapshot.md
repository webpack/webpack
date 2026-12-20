## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] var[13,16] name[17,18] =[18,19] function[19,27] ([27,28] )[28,29] {[29,30] var[30,33] name[34,35] =[35,36] num[36,37] ;[37,38] const[38,43] name[44,45] =[45,46] {[46,47] name[47,48] }[48,49] ;[49,50] return[50,56] name[57,58] }[58,59] ([59,60] )[60,61] ;[61,62] return[62,68] [[68,69] name[69,70] ,[70,71] name[71,72] ][72,73] }[73,74] end=74
```

## parses: tree

```
Program[0,74] sourceType="module"
  body: FunctionDeclaration[0,74]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,74]
      body[0]: VariableDeclaration[13,62] kind="var"
        declarations: VariableDeclarator[17,61]
          id: Identifier[17,18] name="r"
          init: CallExpression[19,61]
            callee: FunctionExpression[19,59]
              body: BlockStatement[29,59]
                body[0]: VariableDeclaration[30,38] kind="var"
                  declarations: VariableDeclarator[34,37]
                    id: Identifier[34,35] name="p"
                    init: Literal[36,37] value=1 raw="1"
                body[1]: VariableDeclaration[38,50] kind="const"
                  declarations: VariableDeclarator[44,49]
                    id: Identifier[44,45] name="v"
                    init: ObjectExpression[46,49]
                      properties: Property[47,48] shorthand kind="init"
                        key: Identifier[47,48] name="p"
                        value: Identifier[47,48] name="p"
                body[2]: ReturnStatement[50,58]
                  argument: Identifier[57,58] name="v"
      body[1]: ReturnStatement[62,73]
        argument: ArrayExpression[68,73]
          elements[0]: Identifier[69,70] name="r"
          elements[1]: Identifier[71,72] name="r"
```

## prints {"mode":"beautify"}: code

```
function f() {
  var r =
    function () {
      var p = 1;
      const v = { p: p };
      return v;
    }();
  return [r, r];
}
```

## prints {"mode":"minify"}: code

```
function f(){var r=function(){var p=1;const v={p:p};return v}();return[r,r]}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){var r={p:1};return[r,r]}
```

## prints {"mode":"copy"}: code

```
function f(){var r=function(){var p=1;const v={p};return v}();return[r,r]}
```
