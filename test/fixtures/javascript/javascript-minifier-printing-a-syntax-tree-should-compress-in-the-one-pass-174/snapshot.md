## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] var[14,17] name[18,19] =[19,20] {[20,21] name[21,22] :[22,23] name[23,24] ([24,25] )[25,26] }[26,27] ;[27,28] name[28,29] .[29,30] name[30,31] ,[31,32] name[32,33] ([33,34] )[34,35] }[35,36] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body: FunctionDeclaration[0,36]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,36]
      body[0]: VariableDeclaration[14,28] kind="var"
        declarations: VariableDeclarator[18,27]
          id: Identifier[18,19] name="b"
          init: ObjectExpression[20,27]
            properties: Property[21,26] kind="init"
              key: Identifier[21,22] name="x"
              value: CallExpression[23,26]
                callee: Identifier[23,24] name="a"
      body[1]: ExpressionStatement[28,35]
        expression: SequenceExpression[28,35]
          expressions[0]: MemberExpression[28,31]
            object: Identifier[28,29] name="b"
            property: Identifier[30,31] name="y"
          expressions[1]: CallExpression[32,35]
            callee: Identifier[32,33] name="g"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  var b = { x: a() };
  b.y, g();
}
```

## prints {"mode":"minify"}: code

```
function f(a){var b={x:a()};b.y,g()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(a){({x:a()}).y,g()}
```

## prints {"mode":"copy"}: code

```
function f(a){var b={x:a()};b.y,g()}
```
