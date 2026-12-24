## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] name[14,17] name[18,19] =[20,21] name[22,23] ([23,24] )[24,25] ,[25,26] name[27,28] =[29,30] name[31,32] ([32,33] name[33,34] )[34,35] ,[35,36] name[37,38] =[39,40] name[41,42] ([42,43] name[43,44] )[44,45] ,[45,46] name[47,48] ;[48,49] name[50,51] ([51,52] name[52,53] ,[53,54] name[55,56] )[56,57] }[58,59] end=59
```

## parses: tree

```
Program[0,59] sourceType="module"
  body: FunctionDeclaration[0,59]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,59]
      body[0]: VariableDeclaration[14,49] kind="let"
        declarations[0]: VariableDeclarator[18,25]
          id: Identifier[18,19] name="a"
          init: CallExpression[22,25]
            callee: Identifier[22,23] name="g"
        declarations[1]: VariableDeclarator[27,35]
          id: Identifier[27,28] name="b"
          init: CallExpression[31,35]
            callee: Identifier[31,32] name="h"
            arguments: Identifier[33,34] name="a"
        declarations[2]: VariableDeclarator[37,45]
          id: Identifier[37,38] name="c"
          init: CallExpression[41,45]
            callee: Identifier[41,42] name="i"
            arguments: Identifier[43,44] name="b"
        declarations[3]: VariableDeclarator[47,48]
          id: Identifier[47,48] name="d"
      body[1]: ExpressionStatement[50,57]
        expression: CallExpression[50,57]
          callee: Identifier[50,51] name="j"
          arguments[0]: Identifier[52,53] name="c"
          arguments[1]: Identifier[55,56] name="d"
```

## prints {"mode":"beautify"}: code

```
function f() {
  let a = g(), b = h(a), c = i(b), d;
  j(c, d);
}
```

## prints {"mode":"minify"}: code

```
function f(){let a=g(),b=h(a),c=i(b),d;j(c,d)}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){let c=g(),a=h(c),b=i(a),d;j(b,d)}
```

## prints {"mode":"copy"}: code

```
function f(){ let a = g(), b = h(a), c = i(b), d; j(c, d) }
```
