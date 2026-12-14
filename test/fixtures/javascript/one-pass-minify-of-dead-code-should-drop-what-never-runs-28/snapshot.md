## tokenizes: tokens

```
for[0,3] ([4,5] var[5,8] name[9,10] =[11,12] num[13,14] ;[14,15] name[16,17] </>/<=/>=[18,19] num[20,21] ;[21,22] name[23,24] ++/--[24,26] )[26,27] for[28,31] ([32,33] var[33,36] name[37,38] =[39,40] num[41,42] ;[42,43] name[44,45] </>/<=/>=[46,47] num[48,49] ;[49,50] name[51,52] ++/--[52,54] )[54,55] break[56,61] ;[61,62] for[63,66] ([67,68] var[68,71] name[72,73] =[74,75] num[76,77] ;[77,78] name[79,80] ([80,81] )[81,82] ;[82,83] name[84,85] ++/--[85,87] )[87,88] break[89,94] ;[94,95] for[96,99] ([100,101] name[101,104] name[105,106] =[107,108] num[109,110] ;[110,111] ;[112,113] name[114,115] ++/--[115,117] )[117,118] break[119,124] ;[124,125] for[126,129] ([130,131] var[131,134] name[135,136] =[137,138] ([139,140] name[140,141] in[142,144] name[145,146] )[146,147] ;[147,148] num[149,150] ;[150,151] )[151,152] ;[152,153] end=154
```

## parses: tree

```
Program[0,154] sourceType="module"
  body[0]: ForStatement[0,62]
    init: VariableDeclaration[5,14] kind="var"
      declarations: VariableDeclarator[9,14]
        id: Identifier[9,10] name="x"
        init: Literal[13,14] value=0 raw="0"
    test: BinaryExpression[16,21] operator="<"
      left: Identifier[16,17] name="x"
      right: Literal[20,21] value=3 raw="3"
    update: UpdateExpression[23,26] operator="++"
      argument: Identifier[23,24] name="x"
    body: ForStatement[28,62]
      init: VariableDeclaration[33,42] kind="var"
        declarations: VariableDeclarator[37,42]
          id: Identifier[37,38] name="y"
          init: Literal[41,42] value=0 raw="0"
      test: BinaryExpression[44,49] operator="<"
        left: Identifier[44,45] name="y"
        right: Literal[48,49] value=2 raw="2"
      update: UpdateExpression[51,54] operator="++"
        argument: Identifier[51,52] name="y"
      body: BreakStatement[56,62]
  body[1]: ForStatement[63,95]
    init: VariableDeclaration[68,77] kind="var"
      declarations: VariableDeclarator[72,77]
        id: Identifier[72,73] name="i"
        init: Literal[76,77] value=0 raw="0"
    test: CallExpression[79,82]
      callee: Identifier[79,80] name="f"
    update: UpdateExpression[84,87] operator="++"
      argument: Identifier[84,85] name="i"
    body: BreakStatement[89,95]
  body[2]: ForStatement[96,125]
    init: VariableDeclaration[101,110] kind="let"
      declarations: VariableDeclarator[105,110]
        id: Identifier[105,106] name="j"
        init: Literal[109,110] value=0 raw="0"
    update: UpdateExpression[114,117] operator="++"
      argument: Identifier[114,115] name="j"
    body: BreakStatement[119,125]
  body[3]: ForStatement[126,153]
    init: VariableDeclaration[131,147] kind="var"
      declarations: VariableDeclarator[135,147]
        id: Identifier[135,136] name="k"
        init: BinaryExpression[140,146] operator="in"
          left: Identifier[140,141] name="a"
          right: Identifier[145,146] name="b"
    test: Literal[149,150] value=0 raw="0"
    body: EmptyStatement[152,153]
```

## prints {"mode":"beautify"}: code

```
for (var x = 0; x < 3; x++) for (var y = 0; y < 2; y++) break;
for (var i = 0; f(); i++) break;
for (let j = 0; ;j++) break;
for (var k = (a in b); 0;) ;
```

## prints {"mode":"minify"}: code

```
for(var x=0;x<3;x++)for(var y=0;y<2;y++)break;for(var i=0;f();i++)break;for(let j=0;;j++)break;for(var k=(a in b);0;);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
for(var x=0;x<3;x++)for(var y=0;y<2;y++)break;for(var i=0;f();i++)break;var k=a in b;
```

## prints {"mode":"copy"}: code

```
for (var x = 0; x < 3; x++) for (var y = 0; y < 2; y++) break; for (var i = 0; f(); i++) break; for (let j = 0; ; j++) break; for (var k = (a in b); 0;);

```
