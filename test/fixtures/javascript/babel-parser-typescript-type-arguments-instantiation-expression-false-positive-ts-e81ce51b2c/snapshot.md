## tokenizes: tokens

```
name[0,7] </>/<=/>=[7,8] name[8,14] </>/<=/>=[14,15] [[15,16] name[16,17] ][17,18] end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
  body: ExpressionStatement[0,18]
    expression: BinaryExpression[0,18] operator=">"
      left: BinaryExpression[0,14] operator="<"
        left: Identifier[0,7] name="makeBox"
        right: Identifier[8,14] name="number"
      right: ArrayExpression[15,18]
        elements: Identifier[16,17] name="a"
```

## prints {"mode":"beautify"}: code

```
makeBox < number > [a];
```

## prints {"mode":"minify"}: code

```
makeBox<number>[a];
```

## prints {"mode":"copy"}: code

```
makeBox<number>[a]

```
