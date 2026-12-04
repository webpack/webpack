## tokenizes: tokens

```
error[4,4]:unexpected-numeric-separator end=4
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: ExpressionStatement[0,11]
    expression: SequenceExpression[0,11]
      expressions[0]: Literal[0,8] value=11.11 raw="1_1._1_1"
      expressions[1]: Literal[10,11] value=0 raw="0"
```

## parses: errors

```
warning[4,8]:unexpected-numeric-separator
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Numeric separator is not allowed at the first of digits (1:4)
```
