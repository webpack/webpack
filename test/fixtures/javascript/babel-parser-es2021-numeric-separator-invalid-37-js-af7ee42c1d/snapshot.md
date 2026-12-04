## tokenizes: tokens

```
error[6,6]:unexpected-numeric-separator end=6
```

## parses: tree

```
Program[0,10] sourceType="module"
  body: ExpressionStatement[0,9]
    expression: Literal[0,8] value=111 raw="1_1.1E_1"
```

## parses: errors

```
warning[6,8]:unexpected-numeric-separator
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Numeric separator is not allowed at the first of digits (1:6)
```
