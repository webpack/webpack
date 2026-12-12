## tokenizes: tokens

```
name[0,4] ([4,5] ...[5,8] name[8,9] ,[9,10] name[11,12] )[12,13] end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body: ExpressionStatement[0,13]
    expression: CallExpression[0,13]
      callee: Identifier[0,4] name="func"
      arguments[0]: SpreadElement[5,9]
        argument: Identifier[8,9] name="a"
      arguments[1]: Identifier[11,12] name="b"
```

## prints {"mode":"beautify"}: code

```
func(...a, b);
```

## prints {"mode":"minify"}: code

```
func(...a,b);
```

## prints {"mode":"copy"}: code

```
func(...a, b)
```
