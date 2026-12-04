## tokenizes: tokens

```
[[0,1] error[7,7]:unexpected-numeric-separator end=7
```

## parses: tree

```
Program[0,11] sourceType="module"
  body: ExpressionStatement[0,10]
    expression: ArrayExpression[0,10]
      elements: Literal[1,9] value=111 raw="1_1.1E_1"
```

## parses: errors

```
warning[7,9]:unexpected-numeric-separator
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Numeric separator is not allowed at the first of digits (1:7)
```
