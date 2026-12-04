## tokenizes: tokens

```
error[5,6]:unexpected-numeric-separator end=5
```

## parses: tree

```
Program[0,7] sourceType="module"
  body: ExpressionStatement[0,6]
    expression: Literal[0,6] value=17 raw="0x1_1_"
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
