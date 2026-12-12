## tokenizes: tokens

```
do[0,2] regexp[3,6|4,5]=/x/ ;[6,7] while[8,13] ([14,15] false[15,20] )[20,21] ;[21,22] do[23,25] num[26,27] ;[27,28] while[29,34] ([35,36] num[36,37] )[37,38] ;[38,39] name[40,41] ([41,42] )[42,43] ;[43,44] do[45,47] regexp[48,51|49,50]=/x/ ;[51,52] while[53,58] ([59,60] name[60,61] )[61,62] ;[62,63] end=64
```

## parses: tree

```
Program[0,64] sourceType="module"
  body[0]: DoWhileStatement[0,22]
    body: ExpressionStatement[3,7]
      expression: Literal[3,6] raw="/x/"
    test: Literal[15,20] value=false raw="false"
  body[1]: DoWhileStatement[23,39]
    body: ExpressionStatement[26,28]
      expression: Literal[26,27] value=1 raw="1"
    test: Literal[36,37] value=0 raw="0"
  body[2]: ExpressionStatement[40,44]
    expression: CallExpression[40,43]
      callee: Identifier[40,41] name="g"
  body[3]: DoWhileStatement[45,63]
    body: ExpressionStatement[48,52]
      expression: Literal[48,51] raw="/x/"
    test: Identifier[60,61] name="a"
```

## prints {"mode":"beautify"}: code

```
do {
  /x/;
} while (false);
do {
  1;
} while (0);
g();
do {
  /x/;
} while (a);
```

## prints {"mode":"minify"}: code

```
do{/x/}while(false);do{1}while(0);g();do{/x/}while(a);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
g();do{}while(a);
```

## prints {"mode":"copy"}: code

```
do /x/; while (false);
do 1; while (0);
g();
do /x/; while (a);

```
