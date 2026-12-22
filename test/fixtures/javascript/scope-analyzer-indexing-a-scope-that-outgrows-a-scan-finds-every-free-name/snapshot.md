## tokenizes: tokens

```
name[0,2] ;[2,3] name[3,5] ;[5,6] name[6,8] ;[8,9] name[9,11] ;[11,12] name[12,14] ;[14,15] name[15,17] ;[17,18] name[18,20] ;[20,21] name[21,23] ;[23,24] name[24,26] ;[26,27] name[27,29] ;[29,30] name[30,33] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body[0]: ExpressionStatement[0,3]
    expression: Identifier[0,2] name="n0"
  body[1]: ExpressionStatement[3,6]
    expression: Identifier[3,5] name="n1"
  body[2]: ExpressionStatement[6,9]
    expression: Identifier[6,8] name="n2"
  body[3]: ExpressionStatement[9,12]
    expression: Identifier[9,11] name="n3"
  body[4]: ExpressionStatement[12,15]
    expression: Identifier[12,14] name="n4"
  body[5]: ExpressionStatement[15,18]
    expression: Identifier[15,17] name="n5"
  body[6]: ExpressionStatement[18,21]
    expression: Identifier[18,20] name="n6"
  body[7]: ExpressionStatement[21,24]
    expression: Identifier[21,23] name="n7"
  body[8]: ExpressionStatement[24,27]
    expression: Identifier[24,26] name="n8"
  body[9]: ExpressionStatement[27,30]
    expression: Identifier[27,29] name="n9"
  body[10]: ExpressionStatement[30,33]
    expression: Identifier[30,33] name="n10"
```

## prints {"mode":"beautify"}: code

```
n0;
n1;
n2;
n3;
n4;
n5;
n6;
n7;
n8;
n9;
n10;
```

## prints {"mode":"minify"}: code

```
n0;n1;n2;n3;n4;n5;n6;n7;n8;n9;n10;
```

## prints {"mode":"copy"}: code

```
n0;n1;n2;n3;n4;n5;n6;n7;n8;n9;n10
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
free: n0 0#1, n1 3#1, n2 6#1, n3 9#1, n4 12#1, n5 15#1, n6 18#1, n7 21#1, n8 24#1, n9 27#1, n10 30#1
```
