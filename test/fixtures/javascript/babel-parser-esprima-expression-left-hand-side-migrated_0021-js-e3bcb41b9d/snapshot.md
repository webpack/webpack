## tokenizes: tokens

```
name[0,8] .[8,9] false[9,14] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: ExpressionStatement[0,14]
    expression: MemberExpression[0,14]
      object: Identifier[0,8] name="universe"
      property: Identifier[9,14] name="false"
```

## prints {"mode":"beautify"}: code

```
universe.false;
```

## prints {"mode":"copy"}: code

```
universe.false

```
