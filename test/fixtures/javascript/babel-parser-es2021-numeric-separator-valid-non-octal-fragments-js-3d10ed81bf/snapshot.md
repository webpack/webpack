## tokenizes: tokens

```
num[0,6]=9.11 end=7
```

## parses: tree

```
Program[0,7] sourceType="script"
  body: ExpressionStatement[0,6]
    expression: Literal[0,6] value=9.11 raw="09.1_1"
```

## prints {"mode":"beautify"}: code

```
throws: Invalid number (1:0)
```
