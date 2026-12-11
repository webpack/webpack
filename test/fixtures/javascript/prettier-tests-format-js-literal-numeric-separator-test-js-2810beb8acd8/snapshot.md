## tokenizes: tokens

```
num[0,3]=11 num[4,11]=11.11 num[12,17]=9 num[18,24]=9 num[25,34]=11.01 num[35,44]=11.01 num[45,49]=0.11 num[50,55]=17 num[56,61]=161 num[62,67]=161 num[68,74]=3 num[75,82]=3 end=83
```

## parses: tree

```
Program[0,83] sourceType="module"
  body[0]: ExpressionStatement[0,3]
    expression: Literal[0,3] value=11 raw="1_1"
  body[1]: ExpressionStatement[4,11]
    expression: Literal[4,11] value=11.11 raw="1_1.1_1"
  body[2]: ExpressionStatement[12,17]
    expression: Literal[12,17] value=9 raw="0o1_1"
  body[3]: ExpressionStatement[18,24]
    expression: Literal[18,24] value=9 raw="0o0_11"
  body[4]: ExpressionStatement[25,34]
    expression: Literal[25,34] value=11.01 raw="1.1_0_1e1"
  body[5]: ExpressionStatement[35,44]
    expression: Literal[35,44] value=11.01 raw="1.1_0_1E1"
  body[6]: ExpressionStatement[45,49]
    expression: Literal[45,49] value=0.11 raw=".1_1"
  body[7]: ExpressionStatement[50,55]
    expression: Literal[50,55] value=17 raw="0x1_1"
  body[8]: ExpressionStatement[56,61]
    expression: Literal[56,61] value=161 raw="0xa_1"
  body[9]: ExpressionStatement[62,67]
    expression: Literal[62,67] value=161 raw="0xA_1"
  body[10]: ExpressionStatement[68,74]
    expression: Literal[68,74] value=3 raw="0b01_1"
  body[11]: ExpressionStatement[75,82]
    expression: Literal[75,82] value=3 raw="0b0_1_1"
```

## prints {"mode":"beautify"}: code

```
11;
11.11;
9;
9;
11.01;
11.01;
.11;
17;
161;
161;
3;
3;
```

## prints {"mode":"minify"}: code

```
11;11.11;9;9;11.01;11.01;.11;17;161;161;3;3;
```

## prints {"mode":"copy"}: code

```
1_1
1_1.1_1
0o1_1
0o0_11
1.1_0_1e1
1.1_0_1E1
.1_1
0x1_1
0xa_1
0xA_1
0b01_1
0b0_1_1

```
