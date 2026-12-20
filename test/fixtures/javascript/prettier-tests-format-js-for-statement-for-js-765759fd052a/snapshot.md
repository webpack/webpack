## tokenizes: tokens

```
for[0,3] ([4,5] ;[5,6] ;[6,7] )[7,8] {[9,10] }[10,11] for[12,15] ([16,17] name[17,27] ;[27,28] ;[28,29] )[29,30] {[31,32] }[32,33] for[34,37] ([38,39] ;[39,40] name[41,50] ;[50,51] )[51,52] {[53,54] }[54,55] for[56,59] ([60,61] var[61,64] name[65,66] =[67,68] num[69,70] ;[70,71] name[72,73] </>/<=/>=[74,75] num[76,78] ;[78,79] ++/--[80,82] name[82,83] )[83,84] {[85,86] }[86,87] for[89,92] ([93,94] ;[94,95] ;[95,96] )[96,97] num[98,99] ;[99,100] for[101,104] ([105,106] var[106,109] name[110,111] =[112,113] num[114,115] ;[115,116] name[117,118] </>/<=/>=[119,120] num[121,123] ;[123,124] ++/--[125,127] name[127,128] )[128,129] num[130,131] ;[131,132] end=133
```

## parses: tree

```
Program[0,133] sourceType="module"
  body[0]: ForStatement[0,11]
    body: BlockStatement[9,11]
  body[1]: ForStatement[12,33]
    init: Identifier[17,27] name="initialize"
    body: BlockStatement[31,33]
  body[2]: ForStatement[34,55]
    test: Identifier[41,50] name="condition"
    body: BlockStatement[53,55]
  body[3]: ForStatement[56,87]
    init: VariableDeclaration[61,70] kind="var"
      declarations: VariableDeclarator[65,70]
        id: Identifier[65,66] name="i"
        init: Literal[69,70] value=0 raw="0"
    test: BinaryExpression[72,78] operator="<"
      left: Identifier[72,73] name="i"
      right: Literal[76,78] value=10 raw="10"
    update: UpdateExpression[80,83] prefix operator="++"
      argument: Identifier[82,83] name="i"
    body: BlockStatement[85,87]
  body[4]: ForStatement[89,100]
    body: ExpressionStatement[98,100]
      expression: Literal[98,99] value=0 raw="0"
  body[5]: ForStatement[101,132]
    init: VariableDeclaration[106,115] kind="var"
      declarations: VariableDeclarator[110,115]
        id: Identifier[110,111] name="i"
        init: Literal[114,115] value=0 raw="0"
    test: BinaryExpression[117,123] operator="<"
      left: Identifier[117,118] name="i"
      right: Literal[121,123] value=10 raw="10"
    update: UpdateExpression[125,128] prefix operator="++"
      argument: Identifier[127,128] name="i"
    body: ExpressionStatement[130,132]
      expression: Literal[130,131] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
for (;;) {}
for (initialize; ;) {}
for (;condition;) {}
for (var i = 0; i < 10; ++i) {}

for (;;) 0;
for (var i = 0; i < 10; ++i) 0;
```

## prints {"mode":"minify"}: code

```
for(;;){}for(initialize;;){}for(;condition;){}for(var i=0;i<10;++i){}for(;;)0;for(var i=0;i<10;++i)0;
```

## prints {"mode":"copy"}: code

```
for (;;) {}
for (initialize;;) {}
for (; condition;) {}
for (var i = 0; i < 10; ++i) {}

for (;;) 0;
for (var i = 0; i < 10; ++i) 0;

```
