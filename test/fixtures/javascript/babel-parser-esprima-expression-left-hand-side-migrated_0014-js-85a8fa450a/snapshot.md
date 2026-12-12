## tokenizes: tokens

```
name[0,8] [[8,9] name[9,19] ][19,20] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: ExpressionStatement[0,20]
    expression: MemberExpression[0,20] computed
      object: Identifier[0,8] name="universe"
      property: Identifier[9,19] name="galaxyName"
```

## prints {"mode":"beautify"}: code

```
universe[galaxyName];
```

## prints {"mode":"copy"}: code

```
universe[galaxyName]

```
