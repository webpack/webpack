## tokenizes: tokens

```
name[0,4] ([4,5] ...[5,8] name[8,9] )[9,10] end=10
```

## parses: tree

```
Program[0,10] sourceType="module"
  body: ExpressionStatement[0,10]
    expression: CallExpression[0,10]
      callee: Identifier[0,4] name="func"
      arguments: SpreadElement[5,9]
        argument: Identifier[8,9] name="a"
```

## prints {"mode":"beautify"}: code

```
func(...a);
```

## prints {"mode":"copy"}: code

```
func(...a)
```
