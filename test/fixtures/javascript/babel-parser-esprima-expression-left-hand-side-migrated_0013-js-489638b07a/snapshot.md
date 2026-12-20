## tokenizes: tokens

```
name[0,8] [[8,9] name[9,19] ,[19,20] name[21,37] ][37,38] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body: ExpressionStatement[0,38]
    expression: MemberExpression[0,38] computed
      object: Identifier[0,8] name="universe"
      property: SequenceExpression[9,37]
        expressions[0]: Identifier[9,19] name="galaxyName"
        expressions[1]: Identifier[21,37] name="otherUselessName"
```

## prints {"mode":"beautify"}: code

```
universe[galaxyName, otherUselessName];
```

## prints {"mode":"minify"}: code

```
universe[galaxyName,otherUselessName];
```

## prints {"mode":"copy"}: code

```
universe[galaxyName, otherUselessName]

```
