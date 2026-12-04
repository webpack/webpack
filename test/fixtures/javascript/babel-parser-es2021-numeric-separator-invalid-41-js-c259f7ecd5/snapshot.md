## tokenizes: tokens

```
error[2,2]:unexpected-numeric-separator end=2
```

## parses: tree

```
Program[0,10] sourceType="module"
  body: ExpressionStatement[0,9]
    expression: Literal[0,8] value=17 raw="0x__1_1_"
```

## parses: errors

```
warning[2,8]:unexpected-numeric-separator warning[3,8]:unexpected-numeric-separator warning[7,8]:unexpected-numeric-separator
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Numeric separator is not allowed at the first of digits (1:2)
```
