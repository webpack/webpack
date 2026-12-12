## tokenizes: tokens

```
num[0,6]=0 end=6
```

## parses: tree

```
Program[0,6] sourceType="module"
  body: ExpressionStatement[0,6]
    expression: Literal[0,6] value=0 raw="0e+100"
```

## prints {"mode":"beautify"}: code

```
0;
```

## prints {"mode":"copy"}: code

```
0e+100
```
