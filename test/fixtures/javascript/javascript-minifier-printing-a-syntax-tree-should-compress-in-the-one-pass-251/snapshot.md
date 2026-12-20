## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] return[14,20] function[21,29] ([29,30] )[30,31] {[31,32] var[32,35] name[36,37] ;[37,38] name[38,39] =[39,40] name[40,41] .[41,42] name[42,43] ;[43,44] return[44,50] name[51,52] }[52,53] ([53,54] )[54,55] ([55,56] )[56,57] }[57,58] end=58
```

## parses: tree

```
Program[0,58] sourceType="module"
  body: FunctionDeclaration[0,58]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="o"
    body: BlockStatement[13,58]
      body: ReturnStatement[14,57]
        argument: CallExpression[21,57]
          callee: CallExpression[21,55]
            callee: FunctionExpression[21,53]
              body: BlockStatement[31,53]
                body[0]: VariableDeclaration[32,38] kind="var"
                  declarations: VariableDeclarator[36,37]
                    id: Identifier[36,37] name="v"
                body[1]: ExpressionStatement[38,44]
                  expression: AssignmentExpression[38,43] operator="="
                    left: Identifier[38,39] name="v"
                    right: MemberExpression[40,43]
                      object: Identifier[40,41] name="o"
                      property: Identifier[42,43] name="m"
                body[2]: ReturnStatement[44,52]
                  argument: Identifier[51,52] name="v"
```

## prints {"mode":"beautify"}: code

```
function f(o) {
  return function () {
    var v;
    v = o.m;
    return v;
  }()();
}
```

## prints {"mode":"minify"}: code

```
function f(o){return function(){var v;v=o.m;return v}()()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(n){return(0,n.m)()}
```

## prints {"mode":"copy"}: code

```
function f(o){return function(){var v;v=o.m;return v}()()}
```
