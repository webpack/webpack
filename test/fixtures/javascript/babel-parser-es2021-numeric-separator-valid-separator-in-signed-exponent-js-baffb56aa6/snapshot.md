## tokenizes: tokens

```
num[0,6]=10000000000 ;[6,7] num[8,14]=1e-10 ;[14,15] num[16,22]=10000000000 ;[22,23] num[24,29]=10000000000 ;[29,30] num[31,37]=100 ;[37,38] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body[0]: ExpressionStatement[0,7]
    expression: Literal[0,6] value=10000000000 raw="1e+1_0"
  body[1]: ExpressionStatement[8,15]
    expression: Literal[8,14] value=1e-10 raw="1e-1_0"
  body[2]: ExpressionStatement[16,23]
    expression: Literal[16,22] value=10000000000 raw="1E+1_0"
  body[3]: ExpressionStatement[24,30]
    expression: Literal[24,29] value=10000000000 raw="1e1_0"
  body[4]: ExpressionStatement[31,38]
    expression: Literal[31,37] value=100 raw="1_0e+1"
```

## prints {"mode":"beautify"}: code

```
1e10;
1e-10;
1e10;
1e10;
100;
```

## prints {"mode":"minify"}: code

```
1e10;1e-10;1e10;1e10;100;
```

## prints {"mode":"copy"}: code

```
1e+1_0;
1e-1_0;
1E+1_0;
1e1_0;
1_0e+1;

```
