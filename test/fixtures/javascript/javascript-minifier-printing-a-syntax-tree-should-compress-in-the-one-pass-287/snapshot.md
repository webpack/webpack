## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] var[14,17] name[18,19] =[19,20] function[20,28] ([28,29] name[29,30] )[30,31] {[31,32] var[32,35] name[36,37] ;[37,38] name[38,39] =[39,40] name[40,41] .[41,42] name[42,43] ([43,44] )[44,45] ;[45,46] return[46,52] name[53,54] }[54,55] ([55,56] name[56,57] )[57,58] ;[58,59] return[59,65] [[65,66] name[66,67] ,[67,68] name[68,69] ][69,70] }[70,71] end=71
```

## parses: tree

```
Program[0,71] sourceType="module"
  body: FunctionDeclaration[0,71]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,71]
      body[0]: VariableDeclaration[14,59] kind="var"
        declarations: VariableDeclarator[18,58]
          id: Identifier[18,19] name="r"
          init: CallExpression[20,58]
            callee: FunctionExpression[20,55]
              params: Identifier[29,30] name="x"
              body: BlockStatement[31,55]
                body[0]: VariableDeclaration[32,38] kind="var"
                  declarations: VariableDeclarator[36,37]
                    id: Identifier[36,37] name="v"
                body[1]: ExpressionStatement[38,46]
                  expression: AssignmentExpression[38,45] operator="="
                    left: Identifier[38,39] name="v"
                    right: CallExpression[40,45]
                      callee: MemberExpression[40,43]
                        object: Identifier[40,41] name="x"
                        property: Identifier[42,43] name="y"
                body[2]: ReturnStatement[46,54]
                  argument: Identifier[53,54] name="v"
            arguments: Identifier[56,57] name="a"
      body[1]: ReturnStatement[59,70]
        argument: ArrayExpression[65,70]
          elements[0]: Identifier[66,67] name="r"
          elements[1]: Identifier[68,69] name="r"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  var r =
    function (x) {
      var v;
      v = x.y();
      return v;
    }(a);
  return [r, r];
}
```

## prints {"mode":"minify"}: code

```
function f(a){var r=function(x){var v;v=x.y();return v}(a);return[r,r]}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(r){var n=r.y();return[n,n]}
```

## prints {"mode":"copy"}: code

```
function f(a){var r=function(x){var v;v=x.y();return v}(a);return[r,r]}
```
