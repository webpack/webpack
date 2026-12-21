## tokenizes: tokens

```
name[0,1] ([1,2] )[2,3] ;[3,4] end=4
```

## parses: tree

```
Program[0,4] sourceType="module"
  body: ExpressionStatement[0,4]
    expression: CallExpression[0,3]
      callee: Identifier[0,1] name="f"
```

## prints {"mode":"beautify"}: code

```
f();
```

## prints {"mode":"minify","compress":false,"mangle":false,"format":{"nonsense":1}}: code

```
throws: `nonsense` is not a supported option
```
