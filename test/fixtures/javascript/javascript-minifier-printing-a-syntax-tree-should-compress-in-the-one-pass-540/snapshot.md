## tokenizes: tokens

```
for[0,3] ([3,4] ;[4,5] ;[5,6] )[6,7] if[7,9] ([9,10] num[10,11] )[11,12] name[12,13] ([13,14] )[14,15] ;[15,16] while[16,21] ([21,22] name[22,23] )[23,24] if[24,26] ([26,27] num[27,28] )[28,29] name[29,30] ([30,31] )[31,32] ;[32,33] else[33,37] name[38,39] ([39,40] )[40,41] ;[41,42] if[42,44] ([44,45] name[45,46] )[46,47] if[47,49] ([49,50] num[50,51] )[51,52] name[52,53] ([53,54] )[54,55] ;[55,56] for[56,59] ([59,60] ;[60,61] ;[61,62] )[62,63] if[63,65] ([65,66] num[66,67] )[67,68] var[68,71] name[72,73] =[73,74] num[74,75] ;[75,76] name[76,81] :[81,82] if[82,84] ([84,85] num[85,86] )[86,87] name[87,88] ([88,89] )[89,90] end=90
```

## parses: tree

```
Program[0,90] sourceType="module"
  body[0]: ForStatement[0,16]
    body: IfStatement[7,16]
      test: Literal[10,11] value=1 raw="1"
      consequent: ExpressionStatement[12,16]
        expression: CallExpression[12,15]
          callee: Identifier[12,13] name="a"
  body[1]: WhileStatement[16,42]
    test: Identifier[22,23] name="x"
    body: IfStatement[24,42]
      test: Literal[27,28] value=0 raw="0"
      consequent: ExpressionStatement[29,33]
        expression: CallExpression[29,32]
          callee: Identifier[29,30] name="a"
      alternate: ExpressionStatement[38,42]
        expression: CallExpression[38,41]
          callee: Identifier[38,39] name="b"
  body[2]: IfStatement[42,56]
    test: Identifier[45,46] name="x"
    consequent: IfStatement[47,56]
      test: Literal[50,51] value=0 raw="0"
      consequent: ExpressionStatement[52,56]
        expression: CallExpression[52,55]
          callee: Identifier[52,53] name="a"
  body[3]: ForStatement[56,76]
    body: IfStatement[63,76]
      test: Literal[66,67] value=0 raw="0"
      consequent: VariableDeclaration[68,76] kind="var"
        declarations: VariableDeclarator[72,75]
          id: Identifier[72,73] name="v"
          init: Literal[74,75] value=1 raw="1"
  body[4]: LabeledStatement[76,90]
    label: Identifier[76,81] name="label"
    body: IfStatement[82,90]
      test: Literal[85,86] value=1 raw="1"
      consequent: ExpressionStatement[87,90]
        expression: CallExpression[87,90]
          callee: Identifier[87,88] name="a"
```

## prints {"mode":"beautify"}: code

```
for (;;) if (1) a();
while (x) if (0) a(); else b();
if (x) if (0) a();
for (;;) if (0) var v = 1;
label: if (1) a();
```

## prints {"mode":"minify"}: code

```
for(;;)if(1)a();while(x)if(0)a();else b();if(x)if(0)a();for(;;)if(0)var v=1;label:if(1)a();
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
for(;;)a();for(;x;)b();for(x;;)var v;a();
```

## prints {"mode":"copy"}: code

```
for(;;)if(1)a();while(x)if(0)a();else b();if(x)if(0)a();for(;;)if(0)var v=1;label:if(1)a()
```
