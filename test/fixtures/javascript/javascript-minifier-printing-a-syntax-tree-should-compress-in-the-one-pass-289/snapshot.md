## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] var[14,17] name[18,19] =[19,20] function[20,28] ([28,29] name[29,30] )[30,31] {[31,32] var[32,35] name[36,37] ;[37,38] return[38,44] name[45,46] }[46,47] ([47,48] name[48,49] )[49,50] ;[50,51] return[51,57] [[57,58] name[58,59] ,[59,60] name[60,61] ][61,62] }[62,63] end=63
```

## parses: tree

```
Program[0,63] sourceType="module"
  body: FunctionDeclaration[0,63]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,63]
      body[0]: VariableDeclaration[14,51] kind="var"
        declarations: VariableDeclarator[18,50]
          id: Identifier[18,19] name="r"
          init: CallExpression[20,50]
            callee: FunctionExpression[20,47]
              params: Identifier[29,30] name="x"
              body: BlockStatement[31,47]
                body[0]: VariableDeclaration[32,38] kind="var"
                  declarations: VariableDeclarator[36,37]
                    id: Identifier[36,37] name="v"
                body[1]: ReturnStatement[38,46]
                  argument: Identifier[45,46] name="v"
            arguments: Identifier[48,49] name="a"
      body[1]: ReturnStatement[51,62]
        argument: ArrayExpression[57,62]
          elements[0]: Identifier[58,59] name="r"
          elements[1]: Identifier[60,61] name="r"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  var r =
    function (x) {
      var v;
      return v;
    }(a);
  return [r, r];
}
```

## prints {"mode":"minify"}: code

```
function f(a){var r=function(x){var v;return v}(a);return[r,r]}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(r){var n=void 0;return[n,n]}
```

## prints {"mode":"copy"}: code

```
function f(a){var r=function(x){var v;return v}(a);return[r,r]}
```
