## tokenizes: tokens

```
error[2,2]:unexpected-numeric-separator end=2
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: ExpressionStatement[0,11]
    expression: SequenceExpression[0,11]
      expressions[0]: Literal[0,8] value=17 raw="0x__1_1_"
      expressions[1]: Literal[10,11] value=0 raw="0"
```

## parses: errors

```
warning[2,8]:unexpected-numeric-separator warning[3,8]:unexpected-numeric-separator warning[7,8]:unexpected-numeric-separator
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Numeric separator is not allowed at the first of digits (1:2)
```
