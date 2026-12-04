## tokenizes: tokens

```
error[2,2]:unexpected-numeric-separator end=2
```

## parses: tree

```
Program[0,11] sourceType="module"
  body: ExpressionStatement[0,10]
    expression: SequenceExpression[0,10]
      expressions[0]: Literal[0,7] value=17 raw="0x_1__1"
      expressions[1]: Literal[9,10] value=0 raw="0"
```

## parses: errors

```
warning[2,7]:unexpected-numeric-separator warning[5,7]:unexpected-numeric-separator
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Numeric separator is not allowed at the first of digits (1:2)
```
