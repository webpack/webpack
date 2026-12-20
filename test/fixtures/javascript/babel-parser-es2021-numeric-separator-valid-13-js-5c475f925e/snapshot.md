## tokenizes: tokens

```
num[0,7]=3 end=7
```

## parses: tree

```
Program[0,7] sourceType="module"
  body: ExpressionStatement[0,7]
    expression: Literal[0,7] value=3 raw="0b0_1_1"
```

## prints {"mode":"beautify"}: code

```
3;
```

## prints {"mode":"copy"}: code

```
0b0_1_1
```
