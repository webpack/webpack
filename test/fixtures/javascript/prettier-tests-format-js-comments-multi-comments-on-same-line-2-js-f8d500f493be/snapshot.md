## tokenizes: tokens

```
comment[0,7|2,5|0,2]/* comment[8,15|10,13|8,10]/* comment[16,23|18,21|16,18]/* name[24,25] ;[25,26] name[27,28] ;[28,29] comment[30,37|32,35|30,32]/* comment[38,45|40,43|38,40]/* comment[46,53|48,51|46,48]/* end=54
```

## parses: tree

```
Program[0,54] sourceType="module"
  body[0]: ExpressionStatement[24,26]
    expression: Identifier[24,25] name="a"
  body[1]: ExpressionStatement[27,29]
    expression: Identifier[27,28] name="a"
```

## prints {"mode":"beautify"}: code

```
a;
a;
```

## prints {"mode":"minify"}: code

```
a;a;
```

## prints {"mode":"copy"}: code

```
/* 1 */ /* 2 */ /* 3 */ a;
a; /* 4 */ /* 5 */ /* 6 */

```
