## tokenizes: tokens

```
name[0,5] ([6,7] name[7,8] )[8,9] ;[9,10] end=10
```

## parses: tree

```
Program[0,10] sourceType="module"
  body: ExpressionStatement[0,10]
    expression: CallExpression[0,9]
      callee: Identifier[0,5] name="async"
      arguments: Identifier[7,8] name="a"
```

## prints {"mode":"beautify"}: code

```
async(a);
```

## prints {"mode":"copy"}: code

```
async
(a);
```
