## tokenizes: tokens

```
num[0,4]=10 end=4
```

## parses: tree

```
Program[0,4] sourceType="module"
  body: ExpressionStatement[0,4]
    expression: Literal[0,4] value=10 raw="0O12"
```

## prints {"mode":"beautify"}: code

```
10;
```

## prints {"mode":"copy"}: code

```
0O12
```
