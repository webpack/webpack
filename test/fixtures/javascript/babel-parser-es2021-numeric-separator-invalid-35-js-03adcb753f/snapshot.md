## tokenizes: tokens

```
error[5,6]:unexpected-numeric-separator end=5
```

## parses: tree

```
Program[0,10] sourceType="module"
  body: ExpressionStatement[0,9]
    expression: Literal[0,8] value=111 raw="1_1.1_E1"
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
throws: Numeric separator is not allowed at the last of digits (1:5)
```
