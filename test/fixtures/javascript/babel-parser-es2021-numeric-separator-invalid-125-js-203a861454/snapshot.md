## tokenizes: tokens

```
{[0,1] error[4,5]:unexpected-numeric-separator end=4
```

## parses: tree

```
Program[0,7] sourceType="module"
  body: BlockStatement[0,6]
    body: ExpressionStatement[1,5]
      expression: Literal[1,5] value=11 raw="1_1_"
```

## parses: errors

```
warning[4,5]:unexpected-numeric-separator
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Numeric separator is not allowed at the last of digits (1:4)
```
