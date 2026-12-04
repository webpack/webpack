## tokenizes: tokens

```
error[3,4]:unexpected-numeric-separator end=3
```

## parses: tree

```
Program[0,5] sourceType="module"
  body: ExpressionStatement[0,4]
    expression: Literal[0,4] value=11 raw="1_1_"
```

## parses: errors

```
warning[3,4]:unexpected-numeric-separator
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Numeric separator is not allowed at the last of digits (1:3)
```
