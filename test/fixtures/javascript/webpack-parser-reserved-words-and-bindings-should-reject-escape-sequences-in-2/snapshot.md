## tokenizes: tokens

```
typeof[0,11]="typeof" error[0,11]:invalid-escaped-reserved-word end=0
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: ExpressionStatement[0,14]
    expression: UnaryExpression[0,13] prefix operator="typeof"
      argument: Identifier[12,13] name="x"
```

## parses: errors

```
warning[0,11]:invalid-escaped-reserved-word
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Escape sequence in keyword typeof (1:0)
```
