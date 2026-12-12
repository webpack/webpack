## tokenizes: tokens

```
num[0,4]=2 end=5
```

## parses: tree

```
Program[0,5] sourceType="module"
  body: ExpressionStatement[0,4]
    expression: Literal[0,4] value=2 raw="0B10"
```

## prints {"mode":"beautify"}: code

```
2;
```

## prints {"mode":"copy"}: code

```
0B10

```
