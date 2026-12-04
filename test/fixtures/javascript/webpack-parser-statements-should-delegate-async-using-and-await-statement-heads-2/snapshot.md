## tokenizes: tokens

```
name[0,5] name[6,7] ;[7,8] end=8
```

## parses: tree

```
Program[0,8] sourceType="module"
  body: ExpressionStatement[0,8]
    expression: AwaitExpression[0,7]
      argument: Identifier[6,7] name="x"
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
await x;
```
