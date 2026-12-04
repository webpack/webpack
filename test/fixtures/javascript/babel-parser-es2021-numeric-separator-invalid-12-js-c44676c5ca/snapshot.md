## tokenizes: tokens

```
error[2,2]:unexpected-numeric-separator end=2
```

## parses: tree

```
Program[0,7] sourceType="module"
  body: ExpressionStatement[0,6]
    expression: Literal[0,6] value=161 raw="0x_a_1"
```

## parses: errors

```
warning[2,6]:unexpected-numeric-separator
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Numeric separator is not allowed at the first of digits (1:2)
```
