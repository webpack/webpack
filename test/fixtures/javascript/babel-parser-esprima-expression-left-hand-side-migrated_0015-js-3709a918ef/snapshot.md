## tokenizes: tokens

```
name[0,8] [[8,9] num[9,11] ][11,12] .[12,13] name[13,21] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: ExpressionStatement[0,21]
    expression: MemberExpression[0,21]
      object: MemberExpression[0,12] computed
        object: Identifier[0,8] name="universe"
        property: Literal[9,11] value=42 raw="42"
      property: Identifier[13,21] name="galaxies"
```

## prints {"mode":"beautify"}: code

```
universe[42].galaxies;
```

## prints {"mode":"copy"}: code

```
universe[42].galaxies

```
