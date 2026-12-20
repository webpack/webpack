## tokenizes: tokens

```
num[0,5]=256 end=5
```

## parses: tree

```
Program[0,5] sourceType="module"
  body: ExpressionStatement[0,5]
    expression: Literal[0,5] value=256 raw="0x100"
```

## prints {"mode":"beautify"}: code

```
256;
```

## prints {"mode":"copy"}: code

```
0x100
```
