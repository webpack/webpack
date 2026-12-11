## tokenizes: tokens

```
var[0,3] name[4,5] =[5,6] num[6,7] ;[7,8] function[8,16] name[17,18] ([18,19] )[19,20] {[20,21] if[21,23] ([23,24] ++/--[24,26] name[26,27] </>/<=/>=[27,28] num[28,29] )[29,30] throw[30,35] name[36,37] }[37,38] try[38,41] {[41,42] do[42,44] {[44,45] name[45,46] ([46,47] )[47,48] }[48,49] while[49,54] ([54,55] num[55,56] )[56,57] }[57,58] catch[58,63] ([63,64] name[64,65] )[65,66] {[66,67] name[67,74] .[74,75] name[75,78] ([78,79] name[79,80] )[80,81] }[81,82] name[82,83] =[83,84] num[84,85] ;[85,86] try[86,89] {[89,90] do[90,92] {[92,93] name[93,94] ([94,95] )[95,96] ;[96,97] name[97,98] ([98,99] )[99,100] }[100,101] while[101,106] ([106,107] !/~[107,108] num[108,109] )[109,110] }[110,111] catch[111,116] ([116,117] name[117,118] )[118,119] {[119,120] name[120,127] .[127,128] name[128,131] ([131,132] name[132,133] )[133,134] }[134,135] name[135,136] =[136,137] num[137,138] ;[138,139] try[139,142] {[142,143] if[143,145] ([145,146] name[146,147] </>/<=/>=[147,148] num[148,149] )[149,150] do[150,152] {[152,153] if[153,155] ([155,156] name[156,157] ([157,158] )[158,159] )[159,160] name[160,161] ([161,162] )[162,163] }[163,164] while[164,169] ([169,170] num[170,171] )[171,172] ;[172,173] else[173,177] name[178,179] ([179,180] )[180,181] }[181,182] catch[182,187] ([187,188] name[188,189] )[189,190] {[190,191] name[191,198] .[198,199] name[199,202] ([202,203] name[203,204] )[204,205] }[205,206] name[206,207] =[207,208] num[208,209] ;[209,210] do[210,212] {[212,213] name[213,214] ([214,215] )[215,216] ;[216,217] if[217,219] ([219,220] name[220,221] </>/<=/>=[221,222] num[222,223] )[223,224] break[224,229] }[229,230] while[230,235] ([235,236] num[236,237] )[237,238] ;[238,239] do[239,241] {[241,242] name[242,243] ([243,244] )[244,245] }[245,246] while[246,251] ([251,252] name[252,253] </>/<=/>=[253,254] num[254,255] )[255,256] ;[256,257] name[257,264] .[264,265] name[265,268] ([268,269] name[269,270] )[270,271] ;[271,272] function[272,280] name[281,282] ([282,283] )[283,284] {[284,285] do[285,287] {[287,288] }[288,289] while[289,294] ([294,295] num[295,296] )[296,297] ;[297,298] do[298,300] {[300,301] break[301,306] }[306,307] while[307,312] ([312,313] num[313,314] )[314,315] ;[315,316] do[316,318] {[318,319] name[319,320] ([320,321] )[321,322] }[322,323] while[323,328] ([328,329] comment[329,337|331,335|329,331]/* num[337,338] )[338,339] }[339,340] end=340
```

## parses: tree

```
Program[0,340] sourceType="module"
  body[0]: VariableDeclaration[0,8] kind="var"
    declarations: VariableDeclarator[4,7]
      id: Identifier[4,5] name="n"
      init: Literal[6,7] value=0 raw="0"
  body[1]: FunctionDeclaration[8,38]
    id: Identifier[17,18] name="c"
    body: BlockStatement[20,38]
      body: IfStatement[21,37]
        test: BinaryExpression[24,29] operator=">"
          left: UpdateExpression[24,27] prefix operator="++"
            argument: Identifier[26,27] name="n"
          right: Literal[28,29] value=3 raw="3"
        consequent: ThrowStatement[30,37]
          argument: Identifier[36,37] name="n"
  body[2]: TryStatement[38,82]
    block: BlockStatement[41,58]
      body: DoWhileStatement[42,57]
        body: BlockStatement[44,49]
          body: ExpressionStatement[45,48]
            expression: CallExpression[45,48]
              callee: Identifier[45,46] name="c"
        test: Literal[55,56] value=1 raw="1"
    handler: CatchClause[58,82]
      param: Identifier[64,65] name="e"
      body: BlockStatement[66,82]
        body: ExpressionStatement[67,81]
          expression: CallExpression[67,81]
            callee: MemberExpression[67,78]
              object: Identifier[67,74] name="console"
              property: Identifier[75,78] name="log"
            arguments: Identifier[79,80] name="e"
  body[3]: ExpressionStatement[82,86]
    expression: AssignmentExpression[82,85] operator="="
      left: Identifier[82,83] name="n"
      right: Literal[84,85] value=0 raw="0"
  body[4]: TryStatement[86,135]
    block: BlockStatement[89,111]
      body: DoWhileStatement[90,110]
        body: BlockStatement[92,101]
          body[0]: ExpressionStatement[93,97]
            expression: CallExpression[93,96]
              callee: Identifier[93,94] name="c"
          body[1]: ExpressionStatement[97,100]
            expression: CallExpression[97,100]
              callee: Identifier[97,98] name="c"
        test: UnaryExpression[107,109] prefix operator="!"
          argument: Literal[108,109] value=0 raw="0"
    handler: CatchClause[111,135]
      param: Identifier[117,118] name="e"
      body: BlockStatement[119,135]
        body: ExpressionStatement[120,134]
          expression: CallExpression[120,134]
            callee: MemberExpression[120,131]
              object: Identifier[120,127] name="console"
              property: Identifier[128,131] name="log"
            arguments: Identifier[132,133] name="e"
  body[5]: ExpressionStatement[135,139]
    expression: AssignmentExpression[135,138] operator="="
      left: Identifier[135,136] name="n"
      right: Literal[137,138] value=0 raw="0"
  body[6]: TryStatement[139,206]
    block: BlockStatement[142,182]
      body: IfStatement[143,181]
        test: BinaryExpression[146,149] operator="<"
          left: Identifier[146,147] name="n"
          right: Literal[148,149] value=1 raw="1"
        consequent: DoWhileStatement[150,173]
          body: BlockStatement[152,164]
            body: IfStatement[153,163]
              test: CallExpression[156,159]
                callee: Identifier[156,157] name="c"
              consequent: ExpressionStatement[160,163]
                expression: CallExpression[160,163]
                  callee: Identifier[160,161] name="c"
          test: Literal[170,171] value=1 raw="1"
        alternate: ExpressionStatement[178,181]
          expression: CallExpression[178,181]
            callee: Identifier[178,179] name="c"
    handler: CatchClause[182,206]
      param: Identifier[188,189] name="e"
      body: BlockStatement[190,206]
        body: ExpressionStatement[191,205]
          expression: CallExpression[191,205]
            callee: MemberExpression[191,202]
              object: Identifier[191,198] name="console"
              property: Identifier[199,202] name="log"
            arguments: Identifier[203,204] name="e"
  body[7]: ExpressionStatement[206,210]
    expression: AssignmentExpression[206,209] operator="="
      left: Identifier[206,207] name="n"
      right: Literal[208,209] value=0 raw="0"
  body[8]: DoWhileStatement[210,239]
    body: BlockStatement[212,230]
      body[0]: ExpressionStatement[213,217]
        expression: CallExpression[213,216]
          callee: Identifier[213,214] name="c"
      body[1]: IfStatement[217,229]
        test: BinaryExpression[220,223] operator=">"
          left: Identifier[220,221] name="n"
          right: Literal[222,223] value=1 raw="1"
        consequent: BreakStatement[224,229]
    test: Literal[236,237] value=1 raw="1"
  body[9]: DoWhileStatement[239,257]
    body: BlockStatement[241,246]
      body: ExpressionStatement[242,245]
        expression: CallExpression[242,245]
          callee: Identifier[242,243] name="c"
    test: BinaryExpression[252,255] operator="<"
      left: Identifier[252,253] name="n"
      right: Literal[254,255] value=2 raw="2"
  body[10]: ExpressionStatement[257,272]
    expression: CallExpression[257,271]
      callee: MemberExpression[257,268]
        object: Identifier[257,264] name="console"
        property: Identifier[265,268] name="log"
      arguments: Identifier[269,270] name="n"
  body[11]: FunctionDeclaration[272,340]
    id: Identifier[281,282] name="g"
    body: BlockStatement[284,340]
      body[0]: DoWhileStatement[285,298]
        body: BlockStatement[287,289]
        test: Literal[295,296] value=1 raw="1"
      body[1]: DoWhileStatement[298,316]
        body: BlockStatement[300,307]
          body: BreakStatement[301,306]
        test: Literal[313,314] value=1 raw="1"
      body[2]: DoWhileStatement[316,339]
        body: BlockStatement[318,323]
          body: ExpressionStatement[319,322]
            expression: CallExpression[319,322]
              callee: Identifier[319,320] name="c"
        test: Literal[337,338] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
var n = 0;
function c() {
  if (++n > 3) throw n;
}
try {
  do {
    c();
  } while (1);
} catch (e) {
  console.log(e);
}
n = 0;
try {
  do {
    c();
    c();
  } while (!0);
} catch (e) {
  console.log(e);
}
n = 0;
try {
  if (n < 1) do {
    if (c()) c();
  } while (1); else c();
} catch (e) {
  console.log(e);
}
n = 0;
do {
  c();
  if (n > 1) break;
} while (1);
do {
  c();
} while (n < 2);
console.log(n);
function g() {
  do {} while (1);
  do {
    break;
  } while (1);
  do {
    c();
  } while (1);
}
```

## prints {"mode":"minify"}: code

```
var n=0;function c(){if(++n>3)throw n}try{do{c()}while(1)}catch(e){console.log(e)}n=0;try{do{c();c()}while(!0)}catch(e){console.log(e)}n=0;try{if(n<1)do{if(c())c()}while(1);else c()}catch(e){console.log(e)}n=0;do{c();if(n>1)break}while(1);do{c()}while(n<2);console.log(n);function g(){do{}while(1);do{break}while(1);do{c()}while(1)}
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
var n=0;function c(){if(++n>3)throw n}try{for(;;)c()}catch(o){console.log(o)}n=0;try{for(;;)c(),c()}catch(o){console.log(o)}n=0;try{if(n<1)for(;;){if(c())c()}else c()}catch(o){console.log(o)}n=0;for(;;){c();if(n>1)break}do{c()}while(n<2);console.log(n);function g(){for(;;);do{c()}while(/*! k */1)}
```

## prints {"mode":"copy"}: code

```
var n=0;function c(){if(++n>3)throw n}try{do{c()}while(1)}catch(e){console.log(e)}n=0;try{do{c();c()}while(!0)}catch(e){console.log(e)}n=0;try{if(n<1)do{if(c())c()}while(1);else c()}catch(e){console.log(e)}n=0;do{c();if(n>1)break}while(1);do{c()}while(n<2);console.log(n);function g(){do{}while(1);do{break}while(1);do{c()}while(/*! k */1)}
```
