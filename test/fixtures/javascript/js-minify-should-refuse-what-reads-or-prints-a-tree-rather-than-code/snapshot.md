## tokenizes: tokens

```
name[0,1] ([1,2] )[2,3] end=3
```

## parses: tree

```
Program[0,3] sourceType="module"
  body: ExpressionStatement[0,3]
    expression: CallExpression[0,3]
      callee: Identifier[0,1] name="a"
```

## prints {"mode":"beautify"}: code

```
a();
```

## prints {"mode":"copy"}: code

```
a()
```
