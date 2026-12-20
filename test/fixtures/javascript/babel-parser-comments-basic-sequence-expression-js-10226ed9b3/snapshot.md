## tokenizes: tokens

```
comment[0,7|2,5|0,2]/* ([8,9] comment[9,16|11,14|9,11]/* ([17,18] comment[19,26|21,24|19,21]/* name[27,28] comment[29,36|31,34|29,31]/* ,[36,37] comment[38,45|40,43|38,40]/* name[46,47] comment[48,55|50,53|48,50]/* )[56,57] comment[58,65|60,63|58,60]/* )[66,67] comment[68,75|70,73|68,70]/* ;[75,76] comment[77,84|79,82|77,79]/* end=85
```

## parses: tree

```
Program[0,85] sourceType="module"
  body: ExpressionStatement[8,76]
    expression: SequenceExpression[27,47]
      expressions[0]: Identifier[27,28] name="a"
      expressions[1]: Identifier[46,47] name="b"
```

## prints {"mode":"beautify"}: code

```
a, b;
```

## prints {"mode":"minify"}: code

```
a,b;
```

## prints {"mode":"copy"}: code

```
/* 1 */ (/* 2 */ ( /* 3 */ a /* 4 */, /* 5 */ b /* 6 */ ) /* 7 */ ) /* 8 */; /* 9 */

```
