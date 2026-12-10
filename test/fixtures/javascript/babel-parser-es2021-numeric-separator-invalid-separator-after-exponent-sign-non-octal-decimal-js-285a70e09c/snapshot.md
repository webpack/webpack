## tokenizes: tokens

```
error[0,2]:strict-octal-literal end=0
```

## parses: tree

```
undefined
```

## parses: errors

```
error[0,2]:strict-octal-literal
```

## parses {"options":{"sourceType":"script"}}: tree

```
Program[0,18] sourceType="script"
  body[0]: ExpressionStatement[0,7]
    expression: Literal[0,6] value=80 raw="08e+_1"
  body[1]: ExpressionStatement[8,17]
    expression: Literal[8,16] value=0.95 raw="09.5e-_1"
```

## parses {"options":{"sourceType":"script"}}: errors

```
warning[4,6]:unexpected-numeric-separator warning[14,16]:unexpected-numeric-separator
```

## prints {"mode":"beautify"}: code

```
throws: Invalid number (1:0)
```
