## tokenizes: tokens

```
error[4,4]:unexpected-numeric-separator end=4
```

## parses: tree

```
Program[0,9] sourceType="module"
  body: ExpressionStatement[0,8]
    expression: SequenceExpression[0,8]
      expressions[0]: Literal[0,5] value=11 raw="1_1__"
      expressions[1]: Literal[7,8] value=0 raw="0"
```

## parses: errors

```
warning[4,5]:unexpected-numeric-separator
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Numeric separator must be exactly one underscore (1:4)
```
