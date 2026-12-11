## tokenizes: tokens

```
num[0,4]=0.11 end=4
```

## parses: tree

```
Program[0,4] sourceType="module"
  body: ExpressionStatement[0,4]
    expression: Literal[0,4] value=0.11 raw=".1_1"
```

## prints {"mode":"beautify"}: code

```
.11;
```

## prints {"mode":"copy"}: code

```
.1_1
```
