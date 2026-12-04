## tokenizes: tokens

```
error[1,2]:unexpected-numeric-separator end=1
```

## parses: tree

```
Program[0,6] sourceType="module"
  body: ExpressionStatement[0,5]
    expression: SequenceExpression[0,5]
      expressions[0]: Literal[0,2] value=1 raw="1_"
      expressions[1]: Literal[4,5] value=0 raw="0"
```

## parses: errors

```
warning[1,2]:unexpected-numeric-separator
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Numeric separator is not allowed at the last of digits (1:1)
```
