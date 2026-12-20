## tokenizes: tokens

```
num[0,5]=17 end=5
```

## parses: tree

```
Program[0,5] sourceType="module"
  body: ExpressionStatement[0,5]
    expression: Literal[0,5] value=17 raw="0x1_1"
```

## prints {"mode":"beautify"}: code

```
17;
```

## prints {"mode":"copy"}: code

```
0x1_1
```
