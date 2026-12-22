## tokenizes: tokens

```
num[0,3]=8 ;[3,4] end=5
```

## parses: tree

```
Program[0,5] sourceType="script"
  body: ExpressionStatement[0,4]
    expression: Literal[0,3] value=8 raw="010"
```

## prints {"mode":"beautify"}: code

```
throws: Invalid number (1:0)
```

## parses {"options":{"sourceType":"module"}}: tree

```
undefined
```

## parses {"options":{"sourceType":"module"}}: errors

```
error[0,3]:strict-octal-literal
```
