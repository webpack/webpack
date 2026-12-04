## tokenizes: tokens

```
name[0,8] [[8,9] name[9,19] ][19,20] end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body: ExpressionStatement[0,20]
    expression: MemberExpression[0,20] computed
      object: Identifier[0,8] name="universe"
      property: Identifier[9,19] name="galaxyName"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
universe[galaxyName];
```
