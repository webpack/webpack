## tokenizes: tokens

```
error[2,2]:unexpected-numeric-separator end=2
```

## parses: tree

```
Program[0,8] sourceType="module"
  body: ExpressionStatement[0,7]
    expression: Literal[0,7] value=17 raw="0x_1__1"
```

## parses: errors

```
warning[2,7]:unexpected-numeric-separator warning[5,7]:unexpected-numeric-separator
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Numeric separator is not allowed at the first of digits (1:2)
```
