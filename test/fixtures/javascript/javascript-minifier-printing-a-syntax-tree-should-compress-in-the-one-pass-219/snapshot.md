## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] const[13,18] name[19,20] =[20,21] name[21,30] ;[30,31] name[31,32] ([32,33] name[33,34] )[34,35] ;[35,36] name[36,37] ([37,38] name[38,39] )[39,40] }[40,41] end=41
```

## parses: tree

```
Program[0,41] sourceType="module"
  body: FunctionDeclaration[0,41]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,41]
      body[0]: VariableDeclaration[13,31] kind="const"
        declarations: VariableDeclarator[19,30]
          id: Identifier[19,20] name="c"
          init: Identifier[21,30] name="undefined"
      body[1]: ExpressionStatement[31,36]
        expression: CallExpression[31,35]
          callee: Identifier[31,32] name="g"
          arguments: Identifier[33,34] name="c"
      body[2]: ExpressionStatement[36,40]
        expression: CallExpression[36,40]
          callee: Identifier[36,37] name="g"
          arguments: Identifier[38,39] name="c"
```

## prints {"mode":"beautify"}: code

```
function f() {
  const c = undefined;
  g(c);
  g(c);
}
```

## prints {"mode":"minify"}: code

```
function f(){const c=undefined;g(c);g(c)}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){let c;g(c),g(c)}
```

## prints {"mode":"copy"}: code

```
function f(){const c=undefined;g(c);g(c)}
```
