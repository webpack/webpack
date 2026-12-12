## tokenizes: tokens

```
num[0,6]=3 end=6
```

## parses: tree

```
Program[0,6] sourceType="module"
  body: ExpressionStatement[0,6]
    expression: Literal[0,6] value=3 raw="0b01_1"
```

## prints {"mode":"beautify"}: code

```
3;
```

## prints {"mode":"copy"}: code

```
0b01_1
```
