## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] name[13,16] name[17,18] =[18,19] num[19,20] ;[20,21] for[21,24] ([24,25] ;[25,26] name[26,27] </>/<=/>=[27,28] num[28,29] ;[29,30] name[30,31] ++/--[31,33] )[33,34] name[34,37] ([37,38] name[38,39] )[39,40] ;[40,41] name[41,44] ([44,45] name[45,46] )[46,47] }[47,48] function[48,56] name[57,58] ([58,59] )[59,60] {[60,61] var[61,64] name[65,66] =[66,67] num[67,68] ;[68,69] for[69,72] ([72,73] name[73,74] in[75,77] name[78,79] )[79,80] name[80,83] ([83,84] name[84,85] )[85,86] }[86,87] function[87,95] name[96,97] ([97,98] )[98,99] {[99,100] var[100,103] name[104,105] ,[105,106] name[106,107] ;[107,108] for[108,111] ([111,112] name[112,113] in[114,116] name[117,118] )[118,119] name[119,122] ([122,123] name[123,124] ,[124,125] name[125,126] )[126,127] }[127,128] function[128,136] name[137,138] ([138,139] )[139,140] {[140,141] var[141,144] name[145,146] ;[146,147] for[147,150] ([150,151] name[151,152] =[152,153] name[153,156] ([156,157] name[157,158] )[158,159] ;[159,160] ;[160,161] name[161,162] ++/--[162,164] )[164,165] name[165,168] ([168,169] name[169,170] )[170,171] }[171,172] function[172,180] name[181,182] ([182,183] )[183,184] {[184,185] name[185,186] ([186,187] )[187,188] ;[188,189] for[189,192] ([192,193] name[193,194] ([194,195] )[195,196] ;[196,197] ;[197,198] )[198,199] name[199,202] ([202,203] )[203,204] }[204,205] function[205,213] name[214,215] ([215,216] )[216,217] {[217,218] string[218,230|219,229]="use strict" ;[230,231] for[231,234] ([234,235] ;[235,236] ;[236,237] )[237,238] name[238,241] ([241,242] )[242,243] }[243,244] function[244,252] name[253,254] ([254,255] )[255,256] {[256,257] name[257,260] name[261,262] ;[262,263] for[263,266] ([266,267] name[267,268] =[268,269] name[269,272] ([272,273] )[273,274] ;[274,275] name[275,276] </>/<=/>=[276,277] num[277,278] ;[278,279] name[279,280] ++/--[280,282] )[282,283] name[283,286] ([286,287] name[287,288] )[288,289] }[289,290] function[290,298] name[299,300] ([300,301] )[301,302] {[302,303] var[303,306] name[307,308] =[308,309] name[309,312] ([312,313] )[313,314] ;[314,315] name[315,316] .[316,317] name[317,318] =[318,319] name[319,320] ;[320,321] for[321,324] ([324,325] ;[325,326] ;[326,327] )[327,328] name[328,331] ([331,332] )[332,333] }[333,334] function[334,342] name[343,344] ([344,345] )[345,346] {[346,347] var[347,350] name[351,352] =[352,353] name[353,356] ([356,357] )[357,358] ;[358,359] var[359,362] name[363,364] ;[364,365] for[365,368] ([368,369] name[369,370] in[371,373] name[374,375] )[375,376] name[376,379] ([379,380] name[380,381] ,[381,382] name[382,383] )[383,384] }[384,385] function[385,393] name[394,395] ([395,396] name[396,397] )[397,398] {[398,399] var[399,402] name[403,404] =[404,405] num[405,406] ;[406,407] for[407,410] ([410,411] ;[411,412] name[412,413] ;[413,414] )[414,415] name[415,416] ([416,417] name[417,418] )[418,419] }[419,420] function[420,428] name[429,430] ([430,431] name[431,432] )[432,433] {[433,434] var[434,437] name[438,439] ;[439,440] for[440,443] ([443,444] name[444,445] =[445,446] num[446,447] ;[447,448] name[448,449] ;[449,450] )[450,451] name[451,452] ([452,453] )[453,454] }[454,455] end=455
```

## parses: tree

```
Program[0,455] sourceType="module"
  body[0]: FunctionDeclaration[0,48]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,48]
      body[0]: VariableDeclaration[13,21] kind="let"
        declarations: VariableDeclarator[17,20]
          id: Identifier[17,18] name="a"
          init: Literal[19,20] value=0 raw="0"
      body[1]: ForStatement[21,41]
        test: BinaryExpression[26,29] operator="<"
          left: Identifier[26,27] name="a"
          right: Literal[28,29] value=9 raw="9"
        update: UpdateExpression[30,33] operator="++"
          argument: Identifier[30,31] name="a"
        body: ExpressionStatement[34,41]
          expression: CallExpression[34,40]
            callee: Identifier[34,37] name="use"
            arguments: Identifier[38,39] name="a"
      body[2]: ExpressionStatement[41,47]
        expression: CallExpression[41,47]
          callee: Identifier[41,44] name="use"
          arguments: Identifier[45,46] name="a"
  body[1]: FunctionDeclaration[48,87]
    id: Identifier[57,58] name="h"
    body: BlockStatement[60,87]
      body[0]: VariableDeclaration[61,69] kind="var"
        declarations: VariableDeclarator[65,68]
          id: Identifier[65,66] name="a"
          init: Literal[67,68] value=1 raw="1"
      body[1]: ForInStatement[69,86]
        left: Identifier[73,74] name="a"
        right: Identifier[78,79] name="b"
        body: ExpressionStatement[80,86]
          expression: CallExpression[80,86]
            callee: Identifier[80,83] name="use"
            arguments: Identifier[84,85] name="a"
  body[2]: FunctionDeclaration[87,128]
    id: Identifier[96,97] name="k"
    body: BlockStatement[99,128]
      body[0]: VariableDeclaration[100,108] kind="var"
        declarations[0]: VariableDeclarator[104,105]
          id: Identifier[104,105] name="a"
        declarations[1]: VariableDeclarator[106,107]
          id: Identifier[106,107] name="b"
      body[1]: ForInStatement[108,127]
        left: Identifier[112,113] name="b"
        right: Identifier[117,118] name="c"
        body: ExpressionStatement[119,127]
          expression: CallExpression[119,127]
            callee: Identifier[119,122] name="use"
            arguments[0]: Identifier[123,124] name="a"
            arguments[1]: Identifier[125,126] name="b"
  body[3]: FunctionDeclaration[128,172]
    id: Identifier[137,138] name="m"
    body: BlockStatement[140,172]
      body[0]: VariableDeclaration[141,147] kind="var"
        declarations: VariableDeclarator[145,146]
          id: Identifier[145,146] name="a"
      body[1]: ForStatement[147,171]
        init: AssignmentExpression[151,159] operator="="
          left: Identifier[151,152] name="a"
          right: CallExpression[153,159]
            callee: Identifier[153,156] name="use"
            arguments: Identifier[157,158] name="a"
        update: UpdateExpression[161,164] operator="++"
          argument: Identifier[161,162] name="a"
        body: ExpressionStatement[165,171]
          expression: CallExpression[165,171]
            callee: Identifier[165,168] name="use"
            arguments: Identifier[169,170] name="a"
  body[4]: FunctionDeclaration[172,205]
    id: Identifier[181,182] name="n"
    body: BlockStatement[184,205]
      body[0]: ExpressionStatement[185,189]
        expression: CallExpression[185,188]
          callee: Identifier[185,186] name="x"
      body[1]: ForStatement[189,204]
        init: CallExpression[193,196]
          callee: Identifier[193,194] name="y"
        body: ExpressionStatement[199,204]
          expression: CallExpression[199,204]
            callee: Identifier[199,202] name="use"
  body[5]: FunctionDeclaration[205,244]
    id: Identifier[214,215] name="p"
    body: BlockStatement[217,244]
      body[0]: ExpressionStatement[218,231] directive="use strict"
        expression: Literal[218,230] value="use strict" raw="\"use strict\""
      body[1]: ForStatement[231,243]
        body: ExpressionStatement[238,243]
          expression: CallExpression[238,243]
            callee: Identifier[238,241] name="use"
  body[6]: FunctionDeclaration[244,290]
    id: Identifier[253,254] name="r"
    body: BlockStatement[256,290]
      body[0]: VariableDeclaration[257,263] kind="let"
        declarations: VariableDeclarator[261,262]
          id: Identifier[261,262] name="a"
      body[1]: ForStatement[263,289]
        init: AssignmentExpression[267,274] operator="="
          left: Identifier[267,268] name="a"
          right: CallExpression[269,274]
            callee: Identifier[269,272] name="use"
        test: BinaryExpression[275,278] operator="<"
          left: Identifier[275,276] name="a"
          right: Literal[277,278] value=9 raw="9"
        update: UpdateExpression[279,282] operator="++"
          argument: Identifier[279,280] name="a"
        body: ExpressionStatement[283,289]
          expression: CallExpression[283,289]
            callee: Identifier[283,286] name="use"
            arguments: Identifier[287,288] name="a"
  body[7]: FunctionDeclaration[290,334]
    id: Identifier[299,300] name="u"
    body: BlockStatement[302,334]
      body[0]: VariableDeclaration[303,315] kind="var"
        declarations: VariableDeclarator[307,314]
          id: Identifier[307,308] name="a"
          init: CallExpression[309,314]
            callee: Identifier[309,312] name="use"
      body[1]: ExpressionStatement[315,321]
        expression: AssignmentExpression[315,320] operator="="
          left: MemberExpression[315,318]
            object: Identifier[315,316] name="x"
            property: Identifier[317,318] name="y"
          right: Identifier[319,320] name="a"
      body[2]: ForStatement[321,333]
        body: ExpressionStatement[328,333]
          expression: CallExpression[328,333]
            callee: Identifier[328,331] name="use"
  body[8]: FunctionDeclaration[334,385]
    id: Identifier[343,344] name="v"
    body: BlockStatement[346,385]
      body[0]: VariableDeclaration[347,359] kind="var"
        declarations: VariableDeclarator[351,358]
          id: Identifier[351,352] name="c"
          init: CallExpression[353,358]
            callee: Identifier[353,356] name="use"
      body[1]: VariableDeclaration[359,365] kind="var"
        declarations: VariableDeclarator[363,364]
          id: Identifier[363,364] name="a"
      body[2]: ForInStatement[365,384]
        left: Identifier[369,370] name="a"
        right: Identifier[374,375] name="b"
        body: ExpressionStatement[376,384]
          expression: CallExpression[376,384]
            callee: Identifier[376,379] name="use"
            arguments[0]: Identifier[380,381] name="a"
            arguments[1]: Identifier[382,383] name="c"
  body[9]: FunctionDeclaration[385,420]
    id: Identifier[394,395] name="w"
    params: Identifier[396,397] name="c"
    body: BlockStatement[398,420]
      body[0]: VariableDeclaration[399,407] kind="var"
        declarations: VariableDeclarator[403,406]
          id: Identifier[403,404] name="a"
          init: Literal[405,406] value=2 raw="2"
      body[1]: ForStatement[407,419]
        test: Identifier[412,413] name="c"
        body: ExpressionStatement[415,419]
          expression: CallExpression[415,419]
            callee: Identifier[415,416] name="c"
            arguments: Identifier[417,418] name="a"
  body[10]: FunctionDeclaration[420,455]
    id: Identifier[429,430] name="z"
    params: Identifier[431,432] name="c"
    body: BlockStatement[433,455]
      body[0]: VariableDeclaration[434,440] kind="var"
        declarations: VariableDeclarator[438,439]
          id: Identifier[438,439] name="a"
      body[1]: ForStatement[440,454]
        init: AssignmentExpression[444,447] operator="="
          left: Identifier[444,445] name="a"
          right: Literal[446,447] value=1 raw="1"
        test: Identifier[448,449] name="c"
        body: ExpressionStatement[451,454]
          expression: CallExpression[451,454]
            callee: Identifier[451,452] name="c"
```

## prints {"mode":"beautify"}: code

```
function f() {
  let a = 0;
  for (;a < 9; a++) use(a);
  use(a);
}
function h() {
  var a = 1;
  for (a in b) use(a);
}
function k() {
  var a, b;
  for (b in c) use(a, b);
}
function m() {
  var a;
  for (a = use(a); ;a++) use(a);
}
function n() {
  x();
  for (y(); ;) use();
}
function p() {
  "use strict";
  for (;;) use();
}
function r() {
  let a;
  for (a = use(); a < 9; a++) use(a);
}
function u() {
  var a = use();
  x.y = a;
  for (;;) use();
}
function v() {
  var c = use();
  var a;
  for (a in b) use(a, c);
}
function w(c) {
  var a = 2;
  for (;c;) c(a);
}
function z(c) {
  var a;
  for (a = 1; c;) c();
}
```

## prints {"mode":"minify"}: code

```
function f(){let a=0;for(;a<9;a++)use(a);use(a)}function h(){var a=1;for(a in b)use(a)}function k(){var a,b;for(b in c)use(a,b)}function m(){var a;for(a=use(a);;a++)use(a)}function n(){x();for(y();;)use()}function p(){"use strict";for(;;)use()}function r(){let a;for(a=use();a<9;a++)use(a)}function u(){var a=use();x.y=a;for(;;)use()}function v(){var c=use();var a;for(a in b)use(a,c)}function w(c){var a=2;for(;c;)c(a)}function z(c){var a;for(a=1;c;)c()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){let a=0;for(;a<9;a++)use(a);use(a)}function h(){var a=1;for(a in b)use(a)}function k(){var a,u;for(u in c)use(a,u)}function m(){for(var a=use(a);;a++)use(a)}function n(){for(x(),y();;)use()}function p(){"use strict";for(;;)use()}function r(){let a;for(a=use();a<9;a++)use(a)}function u(){var a=use();for(x.y=a;;)use()}function v(){var a=use(),u;for(u in b)use(u,a)}function w(a){for(;a;)a(2)}function z(a){for(;a;)a()}
```

## prints {"mode":"copy"}: code

```
function f(){let a=0;for(;a<9;a++)use(a);use(a)}function h(){var a=1;for(a in b)use(a)}function k(){var a,b;for(b in c)use(a,b)}function m(){var a;for(a=use(a);;a++)use(a)}function n(){x();for(y();;)use()}function p(){"use strict";for(;;)use()}function r(){let a;for(a=use();a<9;a++)use(a)}function u(){var a=use();x.y=a;for(;;)use()}function v(){var c=use();var a;for(a in b)use(a,c)}function w(c){var a=2;for(;c;)c(a)}function z(c){var a;for(a=1;c;)c()}
```
