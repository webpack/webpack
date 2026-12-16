## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] var[14,17] name[18,19] =[19,20] function[20,28] ([28,29] )[29,30] {[30,31] var[31,34] name[35,36] ;[36,37] name[37,38] =[38,39] name[39,40] .[40,41] name[41,45] ([45,46] num[46,47] )[47,48] ;[48,49] return[49,55] name[56,57] }[57,58] ([58,59] )[59,60] ;[60,61] return[61,67] [[67,68] name[68,69] ,[69,70] name[70,71] ][71,72] }[72,73] end=73
```

## parses: tree

```
Program[0,73] sourceType="module"
  body: FunctionDeclaration[0,73]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="c"
    body: BlockStatement[13,73]
      body[0]: VariableDeclaration[14,61] kind="var"
        declarations: VariableDeclarator[18,60]
          id: Identifier[18,19] name="r"
          init: CallExpression[20,60]
            callee: FunctionExpression[20,58]
              body: BlockStatement[30,58]
                body[0]: VariableDeclaration[31,37] kind="var"
                  declarations: VariableDeclarator[35,36]
                    id: Identifier[35,36] name="v"
                body[1]: ExpressionStatement[37,49]
                  expression: AssignmentExpression[37,48] operator="="
                    left: Identifier[37,38] name="v"
                    right: CallExpression[39,48]
                      callee: MemberExpression[39,45]
                        object: Identifier[39,40] name="c"
                        property: Identifier[41,45] name="push"
                      arguments: Literal[46,47] value=3 raw="3"
                body[2]: ReturnStatement[49,57]
                  argument: Identifier[56,57] name="v"
      body[1]: ReturnStatement[61,72]
        argument: ArrayExpression[67,72]
          elements[0]: Identifier[68,69] name="r"
          elements[1]: Identifier[70,71] name="r"
```

## prints {"mode":"beautify"}: code

```
function f(c) {
  var r =
    function () {
      var v;
      v = c.push(3);
      return v;
    }();
  return [r, r];
}
```

## prints {"mode":"minify"}: code

```
function f(c){var r=function(){var v;v=c.push(3);return v}();return[r,r]}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(r){var n=r.push(3);return[n,n]}
```

## prints {"mode":"copy"}: code

```
function f(c){var r=function(){var v;v=c.push(3);return v}();return[r,r]}
```
