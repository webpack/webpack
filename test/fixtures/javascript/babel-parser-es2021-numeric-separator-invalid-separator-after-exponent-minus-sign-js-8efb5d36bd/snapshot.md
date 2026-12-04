## tokenizes: tokens

```
error[3,3]:unexpected-numeric-separator end=3
```

## parses: tree

```
Program[0,7] sourceType="module"
  body: ExpressionStatement[0,6]
    expression: Literal[0,5] value=0.1 raw="1e-_1"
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
throws: Numeric separator is not allowed at the first of digits (1:3)
```
