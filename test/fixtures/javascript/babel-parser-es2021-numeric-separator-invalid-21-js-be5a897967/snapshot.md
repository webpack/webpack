## tokenizes: tokens

```
error[6,7]:unexpected-numeric-separator end=6
```

## parses: tree

```
Program[0,8] sourceType="module"
  body: ExpressionStatement[0,7]
    expression: Literal[0,7] value=3 raw="0b01_1_"
```

## parses: errors

```
warning[6,7]:unexpected-numeric-separator
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Numeric separator is not allowed at the last of digits (1:6)
```
