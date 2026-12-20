## tokenizes: tokens

```
name[0,4] ([4,5] name[5,6] ,[6,7] ...[8,11] name[11,12] )[12,13] end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body: ExpressionStatement[0,13]
    expression: CallExpression[0,13]
      callee: Identifier[0,4] name="func"
      arguments[0]: Identifier[5,6] name="a"
      arguments[1]: SpreadElement[8,12]
        argument: Identifier[11,12] name="b"
```

## prints {"mode":"beautify"}: code

```
func(a, ...b);
```

## prints {"mode":"minify"}: code

```
func(a,...b);
```

## prints {"mode":"copy"}: code

```
func(a, ...b)
```
