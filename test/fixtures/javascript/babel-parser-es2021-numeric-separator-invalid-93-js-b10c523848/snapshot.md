## tokenizes: tokens

```
[[0,1] error[3,3]:unexpected-numeric-separator end=3
```

## parses: tree

```
Program[0,8] sourceType="module"
  body: ExpressionStatement[0,7]
    expression: ArrayExpression[0,7]
      elements: Literal[1,6] value=9 raw="0o_11"
```

## parses: errors

```
warning[3,6]:unexpected-numeric-separator
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Numeric separator is not allowed at the first of digits (1:3)
```
