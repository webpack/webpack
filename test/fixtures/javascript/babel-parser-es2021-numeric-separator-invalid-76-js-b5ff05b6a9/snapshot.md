## tokenizes: tokens

```
[[0,1] error[2,3]:unexpected-numeric-separator end=2
```

## parses: tree

```
Program[0,5] sourceType="module"
  body: ExpressionStatement[0,4]
    expression: ArrayExpression[0,4]
      elements: Literal[1,3] value=1 raw="1_"
```

## parses: errors

```
warning[2,3]:unexpected-numeric-separator
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Numeric separator is not allowed at the last of digits (1:2)
```
