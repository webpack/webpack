## tokenizes: tokens

```
for[0,3] ([3,4] num[4,5] ;[5,6] name[6,7] ;[7,8] )[8,9] name[9,10] ([10,11] )[11,12] ;[12,13] for[13,16] ([16,17] name[17,18] .[18,19] name[19,20] ,[20,21] num[21,22] ;[22,23] name[23,24] ;[24,25] )[25,26] name[26,27] ([27,28] )[28,29] ;[29,30] for[30,33] ([33,34] comment[34,42|36,40|34,36]/* num[42,43] ;[43,44] ;[44,45] )[45,46] ;[46,47] end=47
```

## parses: tree

```
Program[0,47] sourceType="module"
  body[0]: ForStatement[0,13]
    init: Literal[4,5] value=0 raw="0"
    test: Identifier[6,7] name="c"
    body: ExpressionStatement[9,13]
      expression: CallExpression[9,12]
        callee: Identifier[9,10] name="f"
  body[1]: ForStatement[13,30]
    init: SequenceExpression[17,22]
      expressions[0]: MemberExpression[17,20]
        object: Identifier[17,18] name="a"
        property: Identifier[19,20] name="b"
      expressions[1]: Literal[21,22] value=1 raw="1"
    test: Identifier[23,24] name="c"
    body: ExpressionStatement[26,30]
      expression: CallExpression[26,29]
        callee: Identifier[26,27] name="f"
  body[2]: ForStatement[30,47]
    init: Literal[42,43] value=0 raw="0"
    body: EmptyStatement[46,47]
```

## prints {"mode":"beautify"}: code

```
for (0; c;) f();
for (a.b, 1; c;) f();
for (0; ;) ;
```

## prints {"mode":"minify"}: code

```
for(0;c;)f();for(a.b,1;c;)f();for(0;;);
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
for(;c;)f();for(a.b;c;)f();for(/*! c */0;;);
```

## prints {"mode":"copy"}: code

```
for(0;c;)f();for(a.b,1;c;)f();for(/*! c */0;;);
```
