## tokenizes: tokens

```
name[0,7] </>/<=/>=[7,8] name[8,14] </>/<=/>=[14,15] ([16,17] name[17,18] )[18,19] end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body: ExpressionStatement[0,19]
    expression: BinaryExpression[0,19] operator=">"
      left: BinaryExpression[0,14] operator="<"
        left: Identifier[0,7] name="makeBox"
        right: Identifier[8,14] name="number"
      right: Identifier[17,18] name="a"
```

## prints {"mode":"beautify"}: code

```
makeBox < number > a;
```

## prints {"mode":"minify"}: code

```
makeBox<number>a;
```

## prints {"mode":"copy"}: code

```
makeBox<number>
(a)

```
