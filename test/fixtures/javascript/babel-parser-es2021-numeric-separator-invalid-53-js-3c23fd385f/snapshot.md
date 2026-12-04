## tokenizes: tokens

```
error[3,4]:unexpected-numeric-separator end=3
```

## parses: tree

```
Program[0,8] sourceType="module"
  body: ExpressionStatement[0,7]
    expression: SequenceExpression[0,7]
      expressions[0]: Literal[0,4] value=11 raw="1_1_"
      expressions[1]: Literal[6,7] value=0 raw="0"
```

## parses: errors

```
warning[3,4]:unexpected-numeric-separator
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Numeric separator is not allowed at the last of digits (1:3)
```
