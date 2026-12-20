## tokenizes: tokens

```
num[0,1] +/-[2,3] comment[4,11|6,9|4,6]/* ([11,12] comment[12,19|14,17|12,14]/* ([19,20] comment[20,27|22,25|20,22]/* ([27,28] comment[28,35|30,33|28,30]/* name[35,36] comment[36,43|38,41|36,38]/* )[43,44] comment[44,51|46,49|44,46]/* )[51,52] comment[52,59|54,57|52,54]/* )[59,60] comment[60,67|62,65|60,62]/* ;[67,68] end=69
```

## parses: tree

```
Program[0,69] sourceType="module"
  body: ExpressionStatement[0,68]
    expression: BinaryExpression[0,60] operator="+"
      left: Literal[0,1] value=1 raw="1"
      right: Identifier[35,36] name="i"
```

## prints {"mode":"beautify"}: code

```
1 + i;
```

## prints {"mode":"minify"}: code

```
1+i;
```

## prints {"mode":"copy"}: code

```
1 + /* 0 */(/* 1 */(/* 2 */(/* 3 */i/* 4 */)/* 5 */)/* 6 */)/* 7 */;

```
