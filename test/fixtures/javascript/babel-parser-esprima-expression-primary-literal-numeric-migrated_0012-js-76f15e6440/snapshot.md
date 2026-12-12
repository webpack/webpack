## tokenizes: tokens

```
num[0,5]=2748 end=5
```

## parses: tree

```
Program[0,5] sourceType="module"
  body: ExpressionStatement[0,5]
    expression: Literal[0,5] value=2748 raw="0xabc"
```

## prints {"mode":"beautify"}: code

```
2748;
```

## prints {"mode":"copy"}: code

```
0xabc
```
