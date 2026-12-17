## tokenizes: tokens

```
for[0,3] ([4,5] ([5,6] name[6,7] in[8,10] name[11,12] )[12,13] ;[13,14] ;[14,15] )[15,16] {[17,18] }[18,19] for[20,23] ([24,25] name[25,26] =[26,27] ([27,28] name[28,29] in[30,32] name[33,34] )[34,35] ;[35,36] ;[36,37] )[37,38] {[39,40] }[40,41] for[42,45] ([46,47] name[47,50] name[51,52] =[53,54] ([55,56] name[56,57] in[58,60] name[61,62] )[62,63] ;[63,64] ;[65,66] )[67,68] ;[68,69] for[70,73] ([74,75] name[75,76] &&[77,79] ([80,81] name[81,82] in[83,85] name[86,87] )[87,88] ;[88,89] ;[90,91] )[92,93] ;[93,94] for[95,98] ([99,100] name[100,101] =>[102,104] ([105,106] name[106,107] in[108,110] name[111,112] )[112,113] ;[113,114] ;[115,116] )[117,118] ;[118,119] function[120,128] *[128,129] name[130,131] ([131,132] )[132,133] {[134,135] for[138,141] ([142,143] name[143,148] ([149,150] name[150,151] in[152,154] name[155,156] )[156,157] ;[157,158] ;[159,160] )[161,162] ;[162,163] }[164,165] name[166,171] function[172,180] name[181,182] ([182,183] )[183,184] {[185,186] for[189,192] ([193,194] name[194,199] ([200,201] name[201,202] in[203,205] name[206,207] )[207,208] ;[208,209] ;[210,211] )[212,213] ;[213,214] }[215,216] for[217,220] ([221,222] name[222,223] in[224,226] name[227,228] )[228,229] num[230,231] ;[231,232] end=233
```

## parses: tree

```
Program[0,233] sourceType="module"
  body[0]: ForStatement[0,19]
    init: BinaryExpression[6,12] operator="in"
      left: Identifier[6,7] name="x"
      right: Identifier[11,12] name="a"
    body: BlockStatement[17,19]
  body[1]: ForStatement[20,41]
    init: AssignmentExpression[25,35] operator="="
      left: Identifier[25,26] name="a"
      right: BinaryExpression[28,34] operator="in"
        left: Identifier[28,29] name="a"
        right: Identifier[33,34] name="b"
    body: BlockStatement[39,41]
  body[2]: ForStatement[42,69]
    init: VariableDeclaration[47,63] kind="let"
      declarations: VariableDeclarator[51,63]
        id: Identifier[51,52] name="a"
        init: BinaryExpression[56,62] operator="in"
          left: Identifier[56,57] name="b"
          right: Identifier[61,62] name="c"
    body: EmptyStatement[68,69]
  body[3]: ForStatement[70,94]
    init: LogicalExpression[75,88] operator="&&"
      left: Identifier[75,76] name="a"
      right: BinaryExpression[81,87] operator="in"
        left: Identifier[81,82] name="b"
        right: Identifier[86,87] name="c"
    body: EmptyStatement[93,94]
  body[4]: ForStatement[95,119]
    init: ArrowFunctionExpression[100,113] expression
      params: Identifier[100,101] name="a"
      body: BinaryExpression[106,112] operator="in"
        left: Identifier[106,107] name="b"
        right: Identifier[111,112] name="c"
    body: EmptyStatement[118,119]
  body[5]: FunctionDeclaration[120,165] generator
    id: Identifier[130,131] name="g"
    body: BlockStatement[134,165]
      body: ForStatement[138,163]
        init: YieldExpression[143,157]
          argument: BinaryExpression[150,156] operator="in"
            left: Identifier[150,151] name="a"
            right: Identifier[155,156] name="b"
        body: EmptyStatement[162,163]
  body[6]: FunctionDeclaration[166,216] async
    id: Identifier[181,182] name="f"
    body: BlockStatement[185,216]
      body: ForStatement[189,214]
        init: AwaitExpression[194,208]
          argument: BinaryExpression[201,207] operator="in"
            left: Identifier[201,202] name="a"
            right: Identifier[206,207] name="b"
        body: EmptyStatement[213,214]
  body[7]: ForInStatement[217,232]
    left: Identifier[222,223] name="a"
    right: Identifier[227,228] name="b"
    body: ExpressionStatement[230,232]
      expression: Literal[230,231] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
for ((x in a); ;) {}
for ((a = a in b); ;) {}
for (let a = (b in c); ;) ;
for ((a && b in c); ;) ;
for (((a) => b in c); ;) ;
function* g() {
  for ((yield a in b); ;) ;
}
async function f() {
  for ((await (a in b)); ;) ;
}
for (a in b) 0;
```

## prints {"mode":"minify"}: code

```
for((x in a);;){}for((a=a in b);;){}for(let a=(b in c);;);for((a&&b in c);;);for((a=>b in c);;);function*g(){for((yield a in b);;);}async function f(){for((await(a in b));;);}for(a in b)0;
```

## prints {"mode":"copy"}: code

```
for ((x in a);;) {}
for (a=(a in b);;) {}
for (let a = (b in c); ; );
for (a && (b in c); ; );
for (a => (b in c); ; );
function* g() {
  for (yield (a in b); ; );
}
async function f() {
  for (await (a in b); ; );
}
for (a in b) 0;

```
