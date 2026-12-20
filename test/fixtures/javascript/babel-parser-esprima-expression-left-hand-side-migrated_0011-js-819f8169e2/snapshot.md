## tokenizes: tokens

```
name[0,8] .[8,9] name[9,17] .[17,18] name[18,29] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body: ExpressionStatement[0,29]
    expression: MemberExpression[0,29]
      object: MemberExpression[0,17]
        object: Identifier[0,8] name="universe"
        property: Identifier[9,17] name="milkyway"
      property: Identifier[18,29] name="solarsystem"
```

## prints {"mode":"beautify"}: code

```
universe.milkyway.solarsystem;
```

## prints {"mode":"copy"}: code

```
universe.milkyway.solarsystem

```
