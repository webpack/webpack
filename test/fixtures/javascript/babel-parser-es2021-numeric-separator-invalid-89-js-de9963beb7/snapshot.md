## tokenizes: tokens

```
[[0,1] error[3,3]:unexpected-numeric-separator end=3
```

## parses: tree

```
Program[0,11] sourceType="module"
  body: ExpressionStatement[0,10]
    expression: ArrayExpression[0,10]
      elements: Literal[1,9] value=17 raw="0x__1_1_"
```

## parses: errors

```
warning[3,9]:unexpected-numeric-separator warning[4,9]:unexpected-numeric-separator warning[8,9]:unexpected-numeric-separator
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Numeric separator is not allowed at the first of digits (1:3)
```
