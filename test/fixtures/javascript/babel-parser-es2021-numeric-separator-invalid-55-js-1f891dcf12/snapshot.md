## tokenizes: tokens

```
error[2,2]:unexpected-numeric-separator end=2
```

## parses: tree

```
Program[0,8] sourceType="module"
  body: ExpressionStatement[0,7]
    expression: SequenceExpression[0,7]
      expressions[0]: Literal[0,4] value=11 raw="1__1"
      expressions[1]: Literal[6,7] value=0 raw="0"
```

## parses: errors

```
warning[2,4]:unexpected-numeric-separator
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Numeric separator must be exactly one underscore (1:2)
```
