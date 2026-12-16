## tokenizes: tokens

```
do[0,2] ;[2,3] while[3,8] ([8,9] num[9,10] )[10,11] comment[13,18|15,18|13,15]// ;[19,20] [[20,21] ][21,22] do[24,26] ;[26,27] while[27,32] ([32,33] num[33,34] )[34,35] comment[37,42|39,42|37,39]// ;[43,44] name[44,47] comment[49,67|51,67|49,51]// do[68,70] ;[70,71] while[74,79] ([79,80] num[83,84] )[84,85] ;[87,88] [[88,89] ][89,90] do[92,94] ;[94,95] while[95,100] ([100,101] num[101,102] )[102,103] comment[104,117|106,115|104,106]/* ;[118,119] end=120
```

## parses: tree

```
Program[0,120] sourceType="module"
  body[0]: DoWhileStatement[0,20]
    body: EmptyStatement[2,3]
    test: Literal[9,10] value=1 raw="1"
  body[1]: ExpressionStatement[20,22]
    expression: ArrayExpression[20,22]
  body[2]: DoWhileStatement[24,44]
    body: EmptyStatement[26,27]
    test: Literal[33,34] value=1 raw="1"
  body[3]: ExpressionStatement[44,47]
    expression: Identifier[44,47] name="foo"
  body[4]: DoWhileStatement[68,88]
    body: EmptyStatement[70,71]
    test: Literal[83,84] value=1 raw="1"
  body[5]: ExpressionStatement[88,90]
    expression: ArrayExpression[88,90]
  body[6]: DoWhileStatement[92,119]
    body: EmptyStatement[94,95]
    test: Literal[101,102] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
do {} while (1);
[];

do {} while (1);
foo;
do {} while (1);
[];

do {} while (1);
```

## prints {"mode":"minify"}: code

```
do{}while(1);[];do{}while(1);foo;do{}while(1);[];do{}while(1);
```

## prints {"mode":"copy"}: code

```
do;while(1)

// 11
;[]

do;while(1)

// 21
;foo

// prettier-ignore
do;   while(   1)

;[]

do;while(1) /* comment */ ;

```
