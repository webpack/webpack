## tokenizes: tokens

```
name[0,8] .[8,9] true[9,13] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: ExpressionStatement[0,13]
    expression: MemberExpression[0,13]
      object: Identifier[0,8] name="universe"
      property: Identifier[9,13] name="true"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
universe.true;
```
