## tokenizes: tokens

```
for[0,3] ([3,4] name[4,5] name[6,8] name[9,10] )[10,11] {[11,12] if[12,14] ([14,15] false[15,20] )[20,21] {[21,22] name[22,23] ([23,24] )[24,25] ;[25,26] continue[26,34] }[34,35] else[35,39] ;[39,40] name[40,41] ([41,42] )[42,43] ;[43,44] continue[44,52] }[52,53] function[53,61] name[62,63] ([63,64] )[64,65] {[65,66] if[66,68] ([68,69] name[69,70] )[70,71] return[71,77] ;[77,78] if[78,80] ([80,81] name[81,82] )[82,83] return[83,89] }[89,90] function[90,98] name[99,100] ([100,101] )[101,102] {[102,103] try[103,106] {[106,107] name[107,108] ([108,109] )[109,110] ;[110,111] return[111,117] }[117,118] catch[118,123] ([123,124] name[124,125] )[125,126] {[126,127] name[127,128] ([128,129] )[129,130] ;[130,131] return[131,137] }[137,138] }[138,139] function[139,147] name[148,149] ([149,150] )[150,151] {[151,152] try[152,155] {[155,156] name[156,157] ([157,158] )[158,159] }[159,160] finally[160,167] {[167,168] return[168,174] }[174,175] }[175,176] function[176,184] name[185,186] ([186,187] )[187,188] {[188,189] name[189,190] :[190,191] {[191,192] name[192,193] ([193,194] )[194,195] ;[195,196] break[196,201] name[202,203] }[203,204] }[204,205] name[205,206] :[206,207] for[207,210] ([210,211] ;[211,212] ;[212,213] )[213,214] {[214,215] name[215,216] ([216,217] )[217,218] ;[218,219] continue[219,227] name[228,229] }[229,230] name[230,231] :[231,232] for[232,235] ([235,236] ;[236,237] ;[237,238] )[238,239] for[239,242] ([242,243] ;[243,244] ;[244,245] )[245,246] {[246,247] name[247,248] ([248,249] )[249,250] ;[250,251] continue[251,259] name[260,261] }[261,262] function[262,270] name[271,272] ([272,273] )[273,274] {[274,275] if[275,277] ([277,278] name[278,279] )[279,280] {[280,281] name[281,282] ([282,283] )[283,284] ;[284,285] return[285,291] }[291,292] else[292,296] {[296,297] name[297,298] ([298,299] )[299,300] ;[300,301] return[301,307] }[307,308] }[308,309] function[309,317] name[318,319] ([319,320] )[320,321] {[321,322] if[322,324] ([324,325] name[325,326] ([326,327] )[327,328] )[328,329] {[329,330] return[330,336] }[336,337] else[337,341] {[341,342] return[342,348] }[348,349] }[349,350] function[350,358] name[359,360] ([360,361] )[361,362] {[362,363] return[363,369] void[370,374] num[375,376] }[376,377] do[377,379] {[379,380] name[380,381] ([381,382] )[382,383] }[383,384] while[384,389] ([389,390] true[390,394] )[394,395] ;[395,396] for[396,399] ([399,400] ;[400,401] ;[401,402] )[402,403] {[403,404] name[404,405] ([405,406] )[406,407] ;[407,408] break[408,413] }[413,414] function[414,422] name[423,424] ([424,425] )[425,426] {[426,427] for[427,430] ([430,431] ;[431,432] ;[432,433] )[433,434] {[434,435] name[435,436] ([436,437] )[437,438] ;[438,439] return[439,445] }[445,446] }[446,447] function[447,455] *[455,456] name[456,457] ([457,458] )[458,459] {[459,460] name[460,461] ([461,462] )[462,463] ;[463,464] return[464,470] }[470,471] end=471
```

## parses: tree

```
Program[0,471] sourceType="module"
  body[0]: ForOfStatement[0,53]
    left: Identifier[4,5] name="x"
    right: Identifier[9,10] name="y"
    body: BlockStatement[11,53]
      body[0]: IfStatement[12,40]
        test: Literal[15,20] value=false raw="false"
        consequent: BlockStatement[21,35]
          body[0]: ExpressionStatement[22,26]
            expression: CallExpression[22,25]
              callee: Identifier[22,23] name="a"
          body[1]: ContinueStatement[26,34]
        alternate: EmptyStatement[39,40]
      body[1]: ExpressionStatement[40,44]
        expression: CallExpression[40,43]
          callee: Identifier[40,41] name="b"
      body[2]: ContinueStatement[44,52]
  body[1]: FunctionDeclaration[53,90]
    id: Identifier[62,63] name="f"
    body: BlockStatement[65,90]
      body[0]: IfStatement[66,78]
        test: Identifier[69,70] name="x"
        consequent: ReturnStatement[71,78]
      body[1]: IfStatement[78,89]
        test: Identifier[81,82] name="y"
        consequent: ReturnStatement[83,89]
  body[2]: FunctionDeclaration[90,139]
    id: Identifier[99,100] name="g"
    body: BlockStatement[102,139]
      body: TryStatement[103,138]
        block: BlockStatement[106,118]
          body[0]: ExpressionStatement[107,111]
            expression: CallExpression[107,110]
              callee: Identifier[107,108] name="a"
          body[1]: ReturnStatement[111,117]
        handler: CatchClause[118,138]
          param: Identifier[124,125] name="e"
          body: BlockStatement[126,138]
            body[0]: ExpressionStatement[127,131]
              expression: CallExpression[127,130]
                callee: Identifier[127,128] name="b"
            body[1]: ReturnStatement[131,137]
  body[3]: FunctionDeclaration[139,176]
    id: Identifier[148,149] name="h"
    body: BlockStatement[151,176]
      body: TryStatement[152,175]
        block: BlockStatement[155,160]
          body: ExpressionStatement[156,159]
            expression: CallExpression[156,159]
              callee: Identifier[156,157] name="a"
        finalizer: BlockStatement[167,175]
          body: ReturnStatement[168,174]
  body[4]: FunctionDeclaration[176,205]
    id: Identifier[185,186] name="i"
    body: BlockStatement[188,205]
      body: LabeledStatement[189,204]
        label: Identifier[189,190] name="l"
        body: BlockStatement[191,204]
          body[0]: ExpressionStatement[192,196]
            expression: CallExpression[192,195]
              callee: Identifier[192,193] name="a"
          body[1]: BreakStatement[196,203]
            label: Identifier[202,203] name="l"
  body[5]: LabeledStatement[205,230]
    label: Identifier[205,206] name="l"
    body: ForStatement[207,230]
      body: BlockStatement[214,230]
        body[0]: ExpressionStatement[215,219]
          expression: CallExpression[215,218]
            callee: Identifier[215,216] name="a"
        body[1]: ContinueStatement[219,229]
          label: Identifier[228,229] name="l"
  body[6]: LabeledStatement[230,262]
    label: Identifier[230,231] name="x"
    body: ForStatement[232,262]
      body: ForStatement[239,262]
        body: BlockStatement[246,262]
          body[0]: ExpressionStatement[247,251]
            expression: CallExpression[247,250]
              callee: Identifier[247,248] name="a"
          body[1]: ContinueStatement[251,261]
            label: Identifier[260,261] name="x"
  body[7]: FunctionDeclaration[262,309]
    id: Identifier[271,272] name="j"
    body: BlockStatement[274,309]
      body: IfStatement[275,308]
        test: Identifier[278,279] name="a"
        consequent: BlockStatement[280,292]
          body[0]: ExpressionStatement[281,285]
            expression: CallExpression[281,284]
              callee: Identifier[281,282] name="b"
          body[1]: ReturnStatement[285,291]
        alternate: BlockStatement[296,308]
          body[0]: ExpressionStatement[297,301]
            expression: CallExpression[297,300]
              callee: Identifier[297,298] name="c"
          body[1]: ReturnStatement[301,307]
  body[8]: FunctionDeclaration[309,350]
    id: Identifier[318,319] name="k"
    body: BlockStatement[321,350]
      body: IfStatement[322,349]
        test: CallExpression[325,328]
          callee: Identifier[325,326] name="a"
        consequent: BlockStatement[329,337]
          body: ReturnStatement[330,336]
        alternate: BlockStatement[341,349]
          body: ReturnStatement[342,348]
  body[9]: FunctionDeclaration[350,377]
    id: Identifier[359,360] name="m"
    body: BlockStatement[362,377]
      body: ReturnStatement[363,376]
        argument: UnaryExpression[370,376] prefix operator="void"
          argument: Literal[375,376] value=0 raw="0"
  body[10]: DoWhileStatement[377,396]
    body: BlockStatement[379,384]
      body: ExpressionStatement[380,383]
        expression: CallExpression[380,383]
          callee: Identifier[380,381] name="a"
    test: Literal[390,394] value=true raw="true"
  body[11]: ForStatement[396,414]
    body: BlockStatement[403,414]
      body[0]: ExpressionStatement[404,408]
        expression: CallExpression[404,407]
          callee: Identifier[404,405] name="a"
      body[1]: BreakStatement[408,413]
  body[12]: FunctionDeclaration[414,447]
    id: Identifier[423,424] name="n"
    body: BlockStatement[426,447]
      body: ForStatement[427,446]
        body: BlockStatement[434,446]
          body[0]: ExpressionStatement[435,439]
            expression: CallExpression[435,438]
              callee: Identifier[435,436] name="a"
          body[1]: ReturnStatement[439,445]
  body[13]: FunctionDeclaration[447,471] generator
    id: Identifier[456,457] name="o"
    body: BlockStatement[459,471]
      body[0]: ExpressionStatement[460,464]
        expression: CallExpression[460,463]
          callee: Identifier[460,461] name="a"
      body[1]: ReturnStatement[464,470]
```

## prints {"mode":"beautify"}: code

```
for (x of y) {
  if (false) {
    a();
    continue;
  } else ;
  b();
  continue;
}
function f() {
  if (x) return;
  if (y) return;
}
function g() {
  try {
    a();
    return;
  } catch (e) {
    b();
    return;
  }
}
function h() {
  try {
    a();
  } finally {
    return;
  }
}
function i() {
  l: {
    a();
    break l;
  }
}
l: for (;;) {
  a();
  continue l;
}
x: for (;;) for (;;) {
  a();
  continue x;
}
function j() {
  if (a) {
    b();
    return;
  } else {
    c();
    return;
  }
}
function k() {
  if (a()) {
    return;
  } else {
    return;
  }
}
function m() {
  return void 0;
}
do {
  a();
} while (true);
for (;;) {
  a();
  break;
}
function n() {
  for (;;) {
    a();
    return;
  }
}
function* o() {
  a();
  return;
}
```

## prints {"mode":"minify"}: code

```
for(x of y){if(false){a();continue}else;b();continue}function f(){if(x)return;if(y)return}function g(){try{a();return}catch(e){b();return}}function h(){try{a()}finally{return}}function i(){l:{a();break l}}l:for(;;){a();continue l}x:for(;;)for(;;){a();continue x}function j(){if(a){b();return}else{c();return}}function k(){if(a()){return}else{return}}function m(){return void 0}do{a()}while(true);for(;;){a();break}function n(){for(;;){a();return}}function*o(){a();return}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
for(x of y)b();function f(){x||y}function g(){try{a()}catch(n){b()}}function h(){try{a()}finally{return}}function i(){a()}for(;;)a();n:for(;;)for(;;){a();continue n}function j(){a?b():c()}function k(){a()}function m(){}for(;;)a();for(;;){a();break}function n(){for(;;){a();return}}function*o(){a()}
```

## prints {"mode":"copy"}: code

```
for(x of y){if(false){a();continue}else;b();continue}function f(){if(x)return;if(y)return}function g(){try{a();return}catch(e){b();return}}function h(){try{a()}finally{return}}function i(){l:{a();break l}}l:for(;;){a();continue l}x:for(;;)for(;;){a();continue x}function j(){if(a){b();return}else{c();return}}function k(){if(a()){return}else{return}}function m(){return void 0}do{a()}while(true);for(;;){a();break}function n(){for(;;){a();return}}function*o(){a();return}
```
