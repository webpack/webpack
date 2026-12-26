## tokenizes: tokens

```
name[0,2] ([2,3] string[3,6|4,5]="a" +/-[7,8] num[9,10] ,[10,11] num[12,13] +/-[14,15] string[16,19|17,18]="a" ,[19,20] string[21,24|22,23]="a" +/-[25,26] ([27,28] string[28,31|29,30]="b" +/-[32,33] name[34,35] +/-[36,37] string[38,41|39,40]="c" )[41,42] ,[42,43] ([44,45] string[45,48|46,47]="p" +/-[49,50] name[51,52] +/-[53,54] string[55,58|56,57]="s" )[58,59] +/-[60,61] num[62,63] ,[63,64] ([65,66] string[66,69|67,68]="p" +/-[70,71] name[72,73] )[73,74] +/-[75,76] ([77,78] string[78,81|79,80]="q" +/-[82,83] name[84,85] )[85,86] )[86,87] ;[87,88] end=88
```

## parses: tree

```
Program[0,88] sourceType="module"
  body: ExpressionStatement[0,88]
    expression: CallExpression[0,87]
      callee: Identifier[0,2] name="fn"
      arguments[0]: BinaryExpression[3,10] operator="+"
        left: Literal[3,6] value="a" raw="\"a\""
        right: Literal[9,10] value=1 raw="1"
      arguments[1]: BinaryExpression[12,19] operator="+"
        left: Literal[12,13] value=1 raw="1"
        right: Literal[16,19] value="a" raw="\"a\""
      arguments[2]: BinaryExpression[21,42] operator="+"
        left: Literal[21,24] value="a" raw="\"a\""
        right: BinaryExpression[28,41] operator="+"
          left: BinaryExpression[28,35] operator="+"
            left: Literal[28,31] value="b" raw="\"b\""
            right: Identifier[34,35] name="x"
          right: Literal[38,41] value="c" raw="\"c\""
      arguments[3]: BinaryExpression[44,63] operator="+"
        left: BinaryExpression[45,58] operator="+"
          left: BinaryExpression[45,52] operator="+"
            left: Literal[45,48] value="p" raw="\"p\""
            right: Identifier[51,52] name="x"
          right: Literal[55,58] value="s" raw="\"s\""
        right: Literal[62,63] value=1 raw="1"
      arguments[4]: BinaryExpression[65,86] operator="+"
        left: BinaryExpression[66,73] operator="+"
          left: Literal[66,69] value="p" raw="\"p\""
          right: Identifier[72,73] name="x"
        right: BinaryExpression[78,85] operator="+"
          left: Literal[78,81] value="q" raw="\"q\""
          right: Identifier[84,85] name="y"
```

## prints {"mode":"beautify"}: code

```
fn(
  "a" + 1,
  1 + "a",
  "a" + ("b" + x + "c"),
  "p" + x + "s" + 1,
  "p" + x + ("q" + y)
);
```

## prints {"mode":"minify"}: code

```
fn("a"+1,1+"a","a"+("b"+x+"c"),"p"+x+"s"+1,"p"+x+("q"+y));
```

## prints {"mode":"copy"}: code

```
fn("a" + 1, 1 + "a", "a" + ("b" + x + "c"), ("p" + x + "s") + 1, ("p" + x) + ("q" + y));
```

## prints {"mode":"minify","sourceType":"script","module":false,"mangle":false,"compress":{}}: code

```
fn("a1","1a","ab"+x+"c","p"+x+"s1","p"+x+"q"+y);
```

## prints {"mode":"minify","sourceType":"module","module":false,"mangle":false,"compress":{}}: code

```
fn("a1","1a","ab"+x+"c","p"+x+"s1","p"+x+"q"+y);
```

## prints {"mode":"minify","compress":{},"mangle":false,"map":true}: code

```
fn("a1","1a","ab"+x+"c","p"+x+"s1","p"+x+"q"+y);
```

## prints {"mode":"minify","compress":{},"mangle":false,"map":true}: map

```
1:0 fn( <- 1:0 fn
1:3 "a1", <- 1:3
1:8 "1a", <- 1:12
1:13 "ab"+ <- 1:21
1:18 x+ <- 1:34 x
1:20 "c", <- 1:38
1:24 "p"+ <- 1:45
1:28 x+ <- 1:51 x
1:30 "s1", <- 1:55
1:35 "p"+ <- 1:66
1:39 x+ <- 1:72 x
1:41 "q"+ <- 1:78
1:45 y); <- 1:84 y
```
