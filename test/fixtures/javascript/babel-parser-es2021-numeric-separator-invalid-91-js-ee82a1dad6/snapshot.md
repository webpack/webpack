## tokenizes: tokens

```
[[0,1] error[3,3]:unexpected-numeric-separator end=3
```

## parses: tree

```
Program[0,10] sourceType="module"
  body: ExpressionStatement[0,9]
    expression: ArrayExpression[0,9]
      elements: Literal[1,8] value=17 raw="0x_1_1_"
```

## parses: errors

```
warning[3,8]:unexpected-numeric-separator warning[7,8]:unexpected-numeric-separator
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Numeric separator is not allowed at the first of digits (1:3)
```
