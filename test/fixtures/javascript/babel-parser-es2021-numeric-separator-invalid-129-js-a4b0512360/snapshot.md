## tokenizes: tokens

```
{[0,1] error[5,5]:unexpected-numeric-separator end=5
```

## parses: tree

```
Program[0,11] sourceType="module"
  body: BlockStatement[0,10]
    body: ExpressionStatement[1,9]
      expression: Literal[1,9] value=11.11 raw="1_1._1_1"
```

## parses: errors

```
warning[5,9]:unexpected-numeric-separator
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Numeric separator is not allowed at the first of digits (1:5)
```
