## tokenizes: tokens

```
num[0,3]=0 ;[3,4] end=4
```

## parses: tree

```
Program[0,4] sourceType="module"
  body: ExpressionStatement[0,4]
    expression: Literal[0,3] value=0 raw="0x0"
```

## prints {"mode":"beautify"}: code

```
0;
```

## prints {"mode":"copy"}: code

```
0x0;
```
