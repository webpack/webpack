## tokenizes: tokens

```
name[0,8] .[8,9] name[9,17] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: ExpressionStatement[0,17]
    expression: MemberExpression[0,17]
      object: Identifier[0,8] name="universe"
      property: Identifier[9,17] name="milkyway"
```

## prints {"mode":"beautify"}: code

```
universe.milkyway;
```

## prints {"mode":"copy"}: code

```
universe.milkyway

```
