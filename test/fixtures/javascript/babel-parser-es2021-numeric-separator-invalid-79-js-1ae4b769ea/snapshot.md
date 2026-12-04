## tokenizes: tokens

```
[[0,1] error[3,3]:unexpected-numeric-separator end=3
```

## parses: tree

```
Program[0,7] sourceType="module"
  body: ExpressionStatement[0,6]
    expression: ArrayExpression[0,6]
      elements: Literal[1,5] value=11 raw="1__1"
```

## parses: errors

```
warning[3,5]:unexpected-numeric-separator
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Numeric separator must be exactly one underscore (1:3)
```
