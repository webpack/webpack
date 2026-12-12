## tokenizes: tokens

```
name[0,1] ([1,2] )[2,3] ;[3,4] end=5
```

## parses: tree

```
Program[0,5] sourceType="module"
  body: ExpressionStatement[0,4]
    expression: CallExpression[0,3]
      callee: Identifier[0,1] name="x"
```

## prints {"mode":"beautify"}: code

```
x();
```

## prints {"mode":"copy"}: code

```
x();

```
