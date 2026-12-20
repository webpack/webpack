## tokenizes: tokens

```
num[0,3]=8 ;[3,4] num[5,9]=511 ;[9,10] num[11,14]=1000 ;[14,15] num[16,23]=1000.5 ;[23,24] end=25
```

## parses: tree

```
Program[0,25] sourceType="script"
  body[0]: ExpressionStatement[0,4]
    expression: Literal[0,3] value=8 raw="010"
  body[1]: ExpressionStatement[5,10]
    expression: Literal[5,9] value=511 raw="0777"
  body[2]: ExpressionStatement[11,15]
    expression: Literal[11,14] value=1000 raw="1e3"
  body[3]: ExpressionStatement[16,24]
    expression: Literal[16,23] value=1000.5 raw="1_000.5"
```

## prints {"mode":"beautify"}: code

```
throws: Invalid number (1:0)
```

## prints {"mode":"minify","sourceType":"script"}: code

```
8;511;1e3;1000.5;
```
