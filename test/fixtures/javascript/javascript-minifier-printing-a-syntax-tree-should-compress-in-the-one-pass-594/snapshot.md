## tokenizes: tokens

```
for[0,3] ([3,4] ;[4,5] ;[5,6] )[6,7] break[7,12] ;[12,13] for[13,16] ([16,17] name[17,18] ([18,19] )[19,20] ;[20,21] ;[21,22] )[22,23] break[23,28] ;[28,29] for[29,32] ([32,33] ;[33,34] name[34,35] ([35,36] )[36,37] ;[37,38] )[38,39] break[39,44] ;[44,45] for[45,48] ([48,49] name[49,50] ([50,51] )[51,52] ;[52,53] name[53,54] ([54,55] )[55,56] ;[56,57] )[57,58] break[58,63] ;[63,64] for[64,67] ([67,68] ;[68,69] ;[69,70] name[70,71] ([71,72] )[72,73] )[73,74] break[74,79] ;[79,80] for[80,83] ([83,84] name[84,85] ([85,86] )[86,87] ;[87,88] ;[88,89] name[89,90] ([90,91] )[91,92] )[92,93] break[93,98] ;[98,99] for[99,102] ([102,103] ;[103,104] name[104,105] ([105,106] )[106,107] ;[107,108] name[108,109] ([109,110] )[110,111] )[111,112] break[112,117] ;[117,118] for[118,121] ([121,122] name[122,123] ([123,124] )[124,125] ;[125,126] name[126,127] ([127,128] )[128,129] ;[129,130] name[130,131] ([131,132] )[132,133] )[133,134] break[134,139] ;[139,140] while[140,145] ([145,146] name[146,147] ([147,148] )[148,149] )[149,150] break[150,155] ;[155,156] while[156,161] ([161,162] name[162,163] ([163,164] )[164,165] )[165,166] {[166,167] break[167,172] }[172,173] if[173,175] ([175,176] name[176,177] )[177,178] while[178,183] ([183,184] name[184,185] ([185,186] )[186,187] )[187,188] break[188,193] ;[193,194] else[194,198] name[199,200] ([200,201] )[201,202] ;[202,203] for[203,206] ([206,207] var[207,210] name[211,212] =[212,213] num[213,214] ;[214,215] name[215,216] ;[216,217] )[217,218] break[218,223] ;[223,224] name[224,225] :[225,226] while[226,231] ([231,232] name[232,233] ([233,234] )[234,235] )[235,236] break[236,241] ;[241,242] for[242,245] ([245,246] ([246,247] name[247,248] in[249,251] name[252,253] )[253,254] ;[254,255] name[255,256] ;[256,257] )[257,258] break[258,263] ;[263,264] for[264,267] ([267,268] ;[268,269] function[269,277] ([277,278] )[278,279] {[279,280] }[280,281] ([281,282] )[282,283] ;[283,284] )[284,285] break[285,290] end=290
```

## parses: tree

```
Program[0,290] sourceType="module"
  body[0]: ForStatement[0,13]
    body: BreakStatement[7,13]
  body[1]: ForStatement[13,29]
    init: CallExpression[17,20]
      callee: Identifier[17,18] name="a"
    body: BreakStatement[23,29]
  body[2]: ForStatement[29,45]
    test: CallExpression[34,37]
      callee: Identifier[34,35] name="b"
    body: BreakStatement[39,45]
  body[3]: ForStatement[45,64]
    init: CallExpression[49,52]
      callee: Identifier[49,50] name="c"
    test: CallExpression[53,56]
      callee: Identifier[53,54] name="d"
    body: BreakStatement[58,64]
  body[4]: ForStatement[64,80]
    update: CallExpression[70,73]
      callee: Identifier[70,71] name="e"
    body: BreakStatement[74,80]
  body[5]: ForStatement[80,99]
    init: CallExpression[84,87]
      callee: Identifier[84,85] name="f"
    update: CallExpression[89,92]
      callee: Identifier[89,90] name="g"
    body: BreakStatement[93,99]
  body[6]: ForStatement[99,118]
    test: CallExpression[104,107]
      callee: Identifier[104,105] name="h"
    update: CallExpression[108,111]
      callee: Identifier[108,109] name="i"
    body: BreakStatement[112,118]
  body[7]: ForStatement[118,140]
    init: CallExpression[122,125]
      callee: Identifier[122,123] name="j"
    test: CallExpression[126,129]
      callee: Identifier[126,127] name="k"
    update: CallExpression[130,133]
      callee: Identifier[130,131] name="l"
    body: BreakStatement[134,140]
  body[8]: WhileStatement[140,156]
    test: CallExpression[146,149]
      callee: Identifier[146,147] name="x"
    body: BreakStatement[150,156]
  body[9]: WhileStatement[156,173]
    test: CallExpression[162,165]
      callee: Identifier[162,163] name="x"
    body: BlockStatement[166,173]
      body: BreakStatement[167,172]
  body[10]: IfStatement[173,203]
    test: Identifier[176,177] name="a"
    consequent: WhileStatement[178,194]
      test: CallExpression[184,187]
        callee: Identifier[184,185] name="x"
      body: BreakStatement[188,194]
    alternate: ExpressionStatement[199,203]
      expression: CallExpression[199,202]
        callee: Identifier[199,200] name="y"
  body[11]: ForStatement[203,224]
    init: VariableDeclaration[207,214] kind="var"
      declarations: VariableDeclarator[211,214]
        id: Identifier[211,212] name="i"
        init: Literal[213,214] value=0 raw="0"
    test: Identifier[215,216] name="x"
    body: BreakStatement[218,224]
  body[12]: LabeledStatement[224,242]
    label: Identifier[224,225] name="l"
    body: WhileStatement[226,242]
      test: CallExpression[232,235]
        callee: Identifier[232,233] name="x"
      body: BreakStatement[236,242]
  body[13]: ForStatement[242,264]
    init: BinaryExpression[247,253] operator="in"
      left: Identifier[247,248] name="a"
      right: Identifier[252,253] name="b"
    test: Identifier[255,256] name="c"
    body: BreakStatement[258,264]
  body[14]: ForStatement[264,290]
    test: CallExpression[269,283]
      callee: FunctionExpression[269,281]
        body: BlockStatement[279,281]
    body: BreakStatement[285,290]
```

## prints {"mode":"beautify"}: code

```
for (;;) break;
for (a(); ;) break;
for (;b();) break;
for (c(); d();) break;
for (;;e()) break;
for (f(); ;g()) break;
for (;h(); i()) break;
for (j(); k(); l()) break;
while (x()) break;
while (x()) {
  break;
}
if (a) while (x()) break; else y();
for (var i = 0; x;) break;
l: while (x()) break;
for ((a in b); c;) break;
for (;function () {}();) break;
```

## prints {"mode":"minify"}: code

```
for(;;)break;for(a();;)break;for(;b();)break;for(c();d();)break;for(;;e())break;for(f();;g())break;for(;h();i())break;for(j();k();l())break;while(x())break;while(x()){break}if(a)while(x())break;else y();for(var i=0;x;)break;l:while(x())break;for((a in b);c;)break;for(;function(){}();)break;
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
a(),b(),c(),d(),f(),h(),j(),k(),x(),x(),a?x():y();var i=0;x,x(),a in b,c;
```

## prints {"mode":"copy"}: code

```
for(;;)break;for(a();;)break;for(;b();)break;for(c();d();)break;for(;;e())break;for(f();;g())break;for(;h();i())break;for(j();k();l())break;while(x())break;while(x()){break}if(a)while(x())break;else y();for(var i=0;x;)break;l:while(x())break;for((a in b);c;)break;for(;function(){}();)break
```

## prints {"mode":"minify","sourceType":"module","compress":{},"mangle":true,"check":{"fixture":"finalSequence"}}: code

```
a(),b(),c(),d(),f(),h(),j(),k(),x(),x(),a?x():y(),x,x(),a in b,c;
```

## prints {"mode":"minify","sourceType":"module","compress":{},"mangle":true,"check":{"fixture":"finalSequence"}}: check

```
{"profiles":94,"actualScript":47,"actualModule":47,"recovered":true}
```
