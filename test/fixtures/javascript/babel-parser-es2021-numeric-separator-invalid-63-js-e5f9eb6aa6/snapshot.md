## tokenizes: tokens

```
error[5,6]:unexpected-numeric-separator end=5
```

## parses: tree

```
Program[0,10] sourceType="module"
  body: ExpressionStatement[0,9]
    expression: SequenceExpression[0,9]
      expressions[0]: Literal[0,6] value=161 raw="0xa_1_"
      expressions[1]: Literal[8,9] value=0 raw="0"
```

## parses: errors

```
warning[5,6]:unexpected-numeric-separator
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Numeric separator is not allowed at the last of digits (1:5)
```
