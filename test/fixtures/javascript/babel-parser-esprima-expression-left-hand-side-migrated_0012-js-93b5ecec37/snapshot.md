## tokenizes: tokens

```
name[0,8] .[8,9] name[9,17] .[17,18] name[18,29] .[29,30] name[30,35] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body: ExpressionStatement[0,35]
    expression: MemberExpression[0,35]
      object: MemberExpression[0,29]
        object: MemberExpression[0,17]
          object: Identifier[0,8] name="universe"
          property: Identifier[9,17] name="milkyway"
        property: Identifier[18,29] name="solarsystem"
      property: Identifier[30,35] name="Earth"
```

## prints {"mode":"beautify"}: code

```
universe.milkyway.solarsystem.Earth;
```

## prints {"mode":"copy"}: code

```
universe.milkyway.solarsystem.Earth

```
