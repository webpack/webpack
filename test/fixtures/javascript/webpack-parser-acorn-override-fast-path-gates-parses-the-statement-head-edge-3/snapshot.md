## tokenizes: tokens

```
for[0,3] name[4,9] ([10,11] const[11,16] name[17,18] name[19,21] name[22,23] )[23,24] name[25,26] ([26,27] name[27,28] )[28,29] ;[29,30] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body: ForOfStatement[0,30] await
    left: VariableDeclaration[11,18] kind="const"
      declarations: VariableDeclarator[17,18]
        id: Identifier[17,18] name="x"
    right: Identifier[22,23] name="y"
    body: ExpressionStatement[25,30]
      expression: CallExpression[25,29]
        callee: Identifier[25,26] name="f"
        arguments: Identifier[27,28] name="x"
```

## prints {"mode":"beautify"}: code

```
for await (const x of y) f(x);
```

## prints {"mode":"minify"}: code

```
for await(const x of y)f(x);
```

## parses {"entry":"parse","options":{"ecmaVersion":"latest","sourceType":"script","comments":false,"allowHashBang":false,"allowReturnOutsideFunction":false,"ranges":true}}: estree

```
throws: Unexpected token (1:4)
```
