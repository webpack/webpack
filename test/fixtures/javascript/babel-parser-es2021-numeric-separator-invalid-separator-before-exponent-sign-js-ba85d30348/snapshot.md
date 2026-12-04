## tokenizes: tokens

```
error[2,2]:unexpected-numeric-separator end=2
```

## parses: tree

```
Program[0,14] sourceType="module"
  body[0]: ExpressionStatement[0,6]
    expression: BinaryExpression[0,5] operator="+"
      left: Literal[0,3] value=1 raw="1e_"
      right: Literal[4,5] value=1 raw="1"
  body[1]: ExpressionStatement[7,13]
    expression: BinaryExpression[7,12] operator="-"
      left: Literal[7,10] value=1 raw="1E_"
      right: Literal[11,12] value=1 raw="1"
```

## parses: errors

```
warning[2,3]:unexpected-numeric-separator warning[9,10]:unexpected-numeric-separator
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Numeric separator is not allowed at the first of digits (1:2)
```
