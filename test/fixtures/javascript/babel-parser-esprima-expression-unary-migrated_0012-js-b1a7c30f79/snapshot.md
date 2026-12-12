## tokenizes: tokens

```
typeof[0,6] name[7,8] end=9
```

## parses: tree

```
Program[0,9] sourceType="module"
  body: ExpressionStatement[0,8]
    expression: UnaryExpression[0,8] prefix operator="typeof"
      argument: Identifier[7,8] name="x"
```

## prints {"mode":"beautify"}: code

```
typeof x;
```

## prints {"mode":"copy"}: code

```
typeof x

```
