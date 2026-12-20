## tokenizes: tokens

```
num[0,4]=4 end=4
```

## parses: tree

```
Program[0,4] sourceType="module"
  body: ExpressionStatement[0,4]
    expression: Literal[0,4] value=4 raw="0X04"
```

## prints {"mode":"beautify"}: code

```
4;
```

## prints {"mode":"copy"}: code

```
0X04
```
