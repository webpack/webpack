## tokenizes: tokens

```
[[0,1] error[7,8]:unexpected-numeric-separator end=7
```

## parses: tree

```
Program[0,10] sourceType="module"
  body: ExpressionStatement[0,9]
    expression: ArrayExpression[0,9]
      elements: Literal[1,8] value=3 raw="0b01_1_"
```

## parses: errors

```
warning[7,8]:unexpected-numeric-separator
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Numeric separator is not allowed at the last of digits (1:7)
```
