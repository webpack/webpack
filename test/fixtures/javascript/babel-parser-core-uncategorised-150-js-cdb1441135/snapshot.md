## tokenizes: tokens

```
typeof[0,6] name[7,8] end=8
```

## parses: tree

```
Program[0,8] sourceType="module"
  body: ExpressionStatement[0,8]
    expression: UnaryExpression[0,8] prefix operator="typeof"
      argument: Identifier[7,8] name="x"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
typeof x;
```
