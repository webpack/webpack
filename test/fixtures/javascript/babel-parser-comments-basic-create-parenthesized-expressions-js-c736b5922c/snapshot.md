## tokenizes: tokens

```
comment[0,6|2,6|0,2]// ([7,8] num[8,9] )[9,10] ;[10,11] comment[13,22|15,20|13,15]/* ([23,24] num[24,25] )[25,26] ;[26,27] ([29,30] comment[33,41|35,41|33,35]// num[44,45] )[46,47] ;[47,48] ([50,51] comment[51,61|53,59|51,53]/* num[62,63] )[63,64] ;[64,65] end=66
```

## parses: tree

```
Program[0,66] sourceType="module"
  body[0]: ExpressionStatement[7,11]
    expression: Literal[8,9] value=1 raw="1"
  body[1]: ExpressionStatement[23,27]
    expression: Literal[24,25] value=2 raw="2"
  body[2]: ExpressionStatement[29,48]
    expression: Literal[44,45] value=3 raw="3"
  body[3]: ExpressionStatement[50,65]
    expression: Literal[62,63] value=4 raw="4"
```

## prints {"mode":"beautify"}: code

```
1;
2;

3;

4;
```

## prints {"mode":"minify"}: code

```
1;2;3;4;
```

## prints {"mode":"copy"}: code

```
// One
(1);

/* Two */
(2);

(
  // Three
  3
);

(/* Four */ 4);

```
