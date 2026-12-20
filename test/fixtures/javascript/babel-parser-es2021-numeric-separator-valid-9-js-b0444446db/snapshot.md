## tokenizes: tokens

```
num[0,5]=170 end=5
```

## parses: tree

```
Program[0,5] sourceType="module"
  body: ExpressionStatement[0,5]
    expression: Literal[0,5] value=170 raw="0xA_a"
```

## prints {"mode":"beautify"}: code

```
170;
```

## prints {"mode":"copy"}: code

```
0xA_a
```
