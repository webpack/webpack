## tokenizes: tokens

```
do[0,2] {[2,3] name[3,6] ([6,7] )[7,8] ;[8,9] break[9,14] }[14,15] while[15,20] ([20,21] num[21,22] )[22,23] ;[23,24] do[24,26] {[26,27] break[27,32] }[32,33] while[33,38] ([38,39] !/~[39,40] new[40,43] name[44,48] ([48,49] )[49,50] )[50,51] ;[51,52] do[52,54] {[54,55] name[55,58] ([58,59] )[59,60] ;[60,61] break[61,66] }[66,67] while[67,72] ([72,73] name[73,74] ([74,75] )[75,76] )[76,77] ;[77,78] if[78,80] ([80,81] name[81,82] )[82,83] do[83,85] {[85,86] name[86,87] ([87,88] )[88,89] ;[89,90] name[90,91] ([91,92] )[92,93] ;[93,94] break[94,99] }[99,100] while[100,105] ([105,106] name[106,107] )[107,108] ;[108,109] else[109,113] name[114,115] ([115,116] )[116,117] ;[117,118] for[118,121] ([121,122] ;[122,123] ;[123,124] )[124,125] do[125,127] {[127,128] break[128,133] }[133,134] while[134,139] ([139,140] name[140,141] )[141,142] ;[142,143] do[143,145] {[145,146] name[146,149] name[150,151] =[151,152] name[152,153] ([153,154] )[154,155] ,[155,156] name[156,157] =[157,158] name[158,159] ([159,160] )[160,161] ;[161,162] name[162,163] ([163,164] name[164,165] ,[165,166] name[166,167] ,[167,168] name[168,169] ,[169,170] name[170,171] )[171,172] ;[172,173] break[173,178] }[178,179] while[179,184] ([184,185] name[185,186] )[186,187] ;[187,188] do[188,190] {[190,191] name[191,192] =[192,193] {[193,194] }[194,195] ;[195,196] break[196,201] }[201,202] while[202,207] ([207,208] name[208,209] )[209,210] ;[210,211] do[211,213] {[213,214] for[214,217] ([217,218] ;[218,219] ;[219,220] )[220,221] {[221,222] }[222,223] break[223,228] }[228,229] while[229,234] ([234,235] name[235,236] )[236,237] ;[237,238] do[238,240] {[240,241] if[241,243] ([243,244] name[244,245] )[245,246] break[246,251] ;[251,252] name[252,253] ([253,254] )[254,255] ;[255,256] break[256,261] }[261,262] while[262,267] ([267,268] name[268,269] )[269,270] end=270
```

## parses: tree

```
Program[0,270] sourceType="module"
  body[0]: DoWhileStatement[0,24]
    body: BlockStatement[2,15]
      body[0]: ExpressionStatement[3,9]
        expression: CallExpression[3,8]
          callee: Identifier[3,6] name="foo"
      body[1]: BreakStatement[9,14]
    test: Literal[21,22] value=0 raw="0"
  body[1]: DoWhileStatement[24,52]
    body: BlockStatement[26,33]
      body: BreakStatement[27,32]
    test: UnaryExpression[39,50] prefix operator="!"
      argument: NewExpression[40,50]
        callee: Identifier[44,48] name="Date"
  body[2]: DoWhileStatement[52,78]
    body: BlockStatement[54,67]
      body[0]: ExpressionStatement[55,61]
        expression: CallExpression[55,60]
          callee: Identifier[55,58] name="foo"
      body[1]: BreakStatement[61,66]
    test: CallExpression[73,76]
      callee: Identifier[73,74] name="x"
  body[3]: IfStatement[78,118]
    test: Identifier[81,82] name="a"
    consequent: DoWhileStatement[83,109]
      body: BlockStatement[85,100]
        body[0]: ExpressionStatement[86,90]
          expression: CallExpression[86,89]
            callee: Identifier[86,87] name="f"
        body[1]: ExpressionStatement[90,94]
          expression: CallExpression[90,93]
            callee: Identifier[90,91] name="g"
        body[2]: BreakStatement[94,99]
      test: Identifier[106,107] name="x"
    alternate: ExpressionStatement[114,118]
      expression: CallExpression[114,117]
        callee: Identifier[114,115] name="h"
  body[4]: ForStatement[118,143]
    body: DoWhileStatement[125,143]
      body: BlockStatement[127,134]
        body: BreakStatement[128,133]
      test: Identifier[140,141] name="x"
  body[5]: DoWhileStatement[143,188]
    body: BlockStatement[145,179]
      body[0]: VariableDeclaration[146,162] kind="let"
        declarations[0]: VariableDeclarator[150,155]
          id: Identifier[150,151] name="q"
          init: CallExpression[152,155]
            callee: Identifier[152,153] name="f"
        declarations[1]: VariableDeclarator[156,161]
          id: Identifier[156,157] name="r"
          init: CallExpression[158,161]
            callee: Identifier[158,159] name="g"
      body[1]: ExpressionStatement[162,173]
        expression: CallExpression[162,172]
          callee: Identifier[162,163] name="h"
          arguments[0]: Identifier[164,165] name="q"
          arguments[1]: Identifier[166,167] name="r"
          arguments[2]: Identifier[168,169] name="q"
          arguments[3]: Identifier[170,171] name="r"
      body[2]: BreakStatement[173,178]
    test: Identifier[185,186] name="x"
  body[6]: DoWhileStatement[188,211]
    body: BlockStatement[190,202]
      body[0]: ExpressionStatement[191,196]
        expression: AssignmentExpression[191,195] operator="="
          left: Identifier[191,192] name="a"
          right: ObjectExpression[193,195]
      body[1]: BreakStatement[196,201]
    test: Identifier[208,209] name="x"
  body[7]: DoWhileStatement[211,238]
    body: BlockStatement[213,229]
      body[0]: ForStatement[214,223]
        body: BlockStatement[221,223]
      body[1]: BreakStatement[223,228]
    test: Identifier[235,236] name="x"
  body[8]: DoWhileStatement[238,270]
    body: BlockStatement[240,262]
      body[0]: IfStatement[241,252]
        test: Identifier[244,245] name="a"
        consequent: BreakStatement[246,252]
      body[1]: ExpressionStatement[252,256]
        expression: CallExpression[252,255]
          callee: Identifier[252,253] name="f"
      body[2]: BreakStatement[256,261]
    test: Identifier[268,269] name="x"
```

## prints {"mode":"beautify"}: code

```
do {
  foo();
  break;
} while (0);
do {
  break;
} while (!new Date());
do {
  foo();
  break;
} while (x());
if (a) do {
  f();
  g();
  break;
} while (x); else h();
for (;;) do {
  break;
} while (x);
do {
  let q = f(), r = g();
  h(q, r, q, r);
  break;
} while (x);
do {
  a = {};
  break;
} while (x);
do {
  for (;;) {}
  break;
} while (x);
do {
  if (a) break;
  f();
  break;
} while (x);
```

## prints {"mode":"minify"}: code

```
do{foo();break}while(0);do{break}while(!new Date);do{foo();break}while(x());if(a)do{f();g();break}while(x);else h();for(;;)do{break}while(x);do{let q=f(),r=g();h(q,r,q,r);break}while(x);do{a={};break}while(x);do{for(;;){}break}while(x);do{if(a)break;f();break}while(x);
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
foo();foo();if(a){f(),g()}else h();for(;;);{let e=f(),o=g();h(e,o,e,o)}a={};for(;;);do{if(a)break;f();break}while(x);
```

## prints {"mode":"copy"}: code

```
do{foo();break}while(0);do{break}while(!new Date());do{foo();break}while(x());if(a)do{f();g();break}while(x);else h();for(;;)do{break}while(x);do{let q=f(),r=g();h(q,r,q,r);break}while(x);do{a={};break}while(x);do{for(;;){}break}while(x);do{if(a)break;f();break}while(x)
```
