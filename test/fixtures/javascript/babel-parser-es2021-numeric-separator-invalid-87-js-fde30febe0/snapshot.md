## tokenizes: tokens

```
[[0,1] error[6,7]:unexpected-numeric-separator end=6
```

## parses: tree

```
Program[0,9] sourceType="module"
  body: ExpressionStatement[0,8]
    expression: ArrayExpression[0,8]
      elements: Literal[1,7] value=161 raw="0xa_1_"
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
