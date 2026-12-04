## tokenizes: tokens

```
[[0,1] error[4,5]:unexpected-numeric-separator end=4
```

## parses: tree

```
Program[0,11] sourceType="module"
  body: ExpressionStatement[0,10]
    expression: ArrayExpression[0,10]
      elements: Literal[1,9] value=11.11 raw="1_1_.1_1"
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
throws: Numeric separator is not allowed at the last of digits (1:4)
```
