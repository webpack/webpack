## tokenizes: tokens

```
[[0,1] error[5,5]:unexpected-numeric-separator end=5
```

## parses: tree

```
Program[0,8] sourceType="module"
  body: ExpressionStatement[0,7]
    expression: ArrayExpression[0,7]
      elements: Literal[1,6] value=11 raw="1_1__"
```

## parses: errors

```
warning[5,6]:unexpected-numeric-separator
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Numeric separator must be exactly one underscore (1:5)
```
