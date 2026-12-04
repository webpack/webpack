## tokenizes: tokens

```
error[4,4]:unexpected-numeric-separator end=4
```

## parses: tree

```
Program[0,6] sourceType="module"
  body: ExpressionStatement[0,5]
    expression: Literal[0,5] value=11 raw="1_1__"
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
