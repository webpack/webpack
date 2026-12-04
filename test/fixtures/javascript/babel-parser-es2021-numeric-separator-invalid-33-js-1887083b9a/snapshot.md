## tokenizes: tokens

```
error[4,4]:unexpected-numeric-separator end=4
```

## parses: tree

```
Program[0,10] sourceType="module"
  body: ExpressionStatement[0,9]
    expression: Literal[0,8] value=11.11 raw="1_1._1_1"
```

## parses: errors

```
warning[4,8]:unexpected-numeric-separator
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Numeric separator is not allowed at the first of digits (1:4)
```
