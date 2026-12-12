## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] var[16,19] name[20,21] =[21,22] name[22,23] .[23,24] name[24,25] ;[25,26] name[26,27] .[27,28] name[28,29] ([29,30] name[30,31] )[31,32] }[32,33] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: FunctionDeclaration[0,33]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="o"
    params[1]: Identifier[13,14] name="p"
    body: BlockStatement[15,33]
      body[0]: VariableDeclaration[16,26] kind="var"
        declarations: VariableDeclarator[20,25]
          id: Identifier[20,21] name="x"
          init: MemberExpression[22,25]
            object: Identifier[22,23] name="p"
            property: Identifier[24,25] name="q"
      body[1]: ExpressionStatement[26,32]
        expression: CallExpression[26,32]
          callee: MemberExpression[26,29]
            object: Identifier[26,27] name="o"
            property: Identifier[28,29] name="f"
          arguments: Identifier[30,31] name="x"
```

## prints {"mode":"beautify"}: code

```
function f(o, p) {
  var x = p.q;
  o.f(x);
}
```

## prints {"mode":"minify"}: code

```
function f(o,p){var x=p.q;o.f(x)}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(f,o){var n=o.q;f.f(n)}
```

## prints {"mode":"copy"}: code

```
function f(o,p){var x=p.q;o.f(x)}
```
