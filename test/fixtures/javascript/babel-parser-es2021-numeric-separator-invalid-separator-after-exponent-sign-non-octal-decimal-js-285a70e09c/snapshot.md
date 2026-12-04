## tokenizes: tokens

```
error[0,2]:invalid-or-missing-exponent end=0
```

## parses: tree

```
undefined
```

## parses: errors

```
error[0,2]:invalid-or-missing-exponent
```

## prints {"mode":"minify"}: code

```
throws: Invalid number (1:0)
```

## parses {"entry":"parseProgram","options":{"sourceType":"script"}}: tree

```
Program[0,18] sourceType="script"
  body[0]: ExpressionStatement[0,7]
    expression: Literal[0,6] value=80 raw="08e+_1"
  body[1]: ExpressionStatement[8,17]
    expression: Literal[8,16] value=0.95 raw="09.5e-_1"
```

## parses {"entry":"parseProgram","options":{"sourceType":"script"}}: errors

```
warning[4,6]:unexpected-numeric-separator warning[14,16]:unexpected-numeric-separator
```
