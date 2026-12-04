## tokenizes: tokens

```
error[4,4]:unexpected-numeric-separator end=4
```

## parses: tree

```
Program[0,17] sourceType="module"
  body[0]: ExpressionStatement[0,7]
    expression: Literal[0,6] value=0.0005 raw=".5e-_3"
  body[1]: ExpressionStatement[8,16]
    expression: Literal[8,15] value=5 raw="0.5E+_1"
```

## parses: errors

```
warning[4,6]:unexpected-numeric-separator warning[13,15]:unexpected-numeric-separator
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Numeric separator is not allowed at the first of digits (1:4)
```
