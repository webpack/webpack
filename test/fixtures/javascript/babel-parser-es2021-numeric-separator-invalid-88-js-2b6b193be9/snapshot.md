## tokenizes: tokens

```
[[0,1] error[3,3]:unexpected-numeric-separator end=3
```

## parses: tree

```
Program[0,9] sourceType="module"
  body: ExpressionStatement[0,8]
    expression: ArrayExpression[0,8]
      elements: Literal[1,7] value=161 raw="0x_a_1"
```

## parses: errors

```
warning[3,7]:unexpected-numeric-separator
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Numeric separator is not allowed at the first of digits (1:3)
```
