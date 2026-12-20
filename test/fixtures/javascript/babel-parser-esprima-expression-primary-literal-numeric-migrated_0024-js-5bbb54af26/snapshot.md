## tokenizes: tokens

```
num[0,4]=9.5 end=4
```

## parses: tree

```
Program[0,4] sourceType="script"
  body: ExpressionStatement[0,4]
    expression: Literal[0,4] value=9.5 raw="09.5"
```

## prints {"mode":"beautify"}: code

```
throws: Invalid number (1:0)
```
