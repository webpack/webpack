## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] {[8,9] name[10,11] :[11,12] num[13,14] }[15,16] ;[16,17] function[18,26] name[27,28] ([28,29] name[29,30] )[30,31] {[32,33] name[35,42] .[42,43] name[43,46] ([46,47] string[47,50|48,49]="f" ,[50,51] name[52,53] )[53,54] ;[54,55] return[57,63] name[64,65] ;[65,66] }[67,68] function[69,77] name[78,85] ([85,86] )[86,87] {[88,89] name[91,92] :[92,93] for[94,97] ([98,99] var[99,102] name[103,104] =[105,106] name[107,108] ([108,109] num[109,110] )[110,111] ;[111,112] !/~[113,114] num[114,115] ;[115,116] )[117,118] continue[119,127] name[128,129] ;[129,130] }[131,132] function[133,141] name[142,148] ([148,149] )[149,150] {[151,152] for[154,157] ([158,159] var[159,162] name[163,164] =[165,166] name[167,168] ([168,169] num[169,170] )[170,171] ,[171,172] name[173,174] =[175,176] num[177,178] ;[178,179] num[180,181] ;[181,182] )[183,184] ;[184,185] }[186,187] function[188,196] name[197,201] ([201,202] )[202,203] {[204,205] for[207,210] ([211,212] var[212,215] name[216,217] =[218,219] [[220,221] name[221,222] ([222,223] num[223,224] )[224,225] ][225,226] ;[226,227] num[228,229] ;[229,230] )[231,232] ;[232,233] }[234,235] function[236,244] name[245,252] ([252,253] name[253,254] )[254,255] {[256,257] for[259,262] ([263,264] var[264,267] name[268,269] =[270,271] name[272,273] ([273,274] num[274,275] )[275,276] ;[276,277] name[278,279] </>/<=/>=[280,281] num[282,283] ;[283,284] name[285,286] ++/--[286,288] )[288,289] name[290,297] .[297,298] name[298,301] ([301,302] name[302,303] )[303,304] ;[304,305] for[307,310] ([311,312] name[312,315] name[316,317] =[318,319] name[320,321] ([321,322] num[322,323] )[323,324] ;[324,325] name[326,327] </>/<=/>=[328,329] num[330,331] ;[331,332] name[333,334] ++/--[334,336] )[336,337] name[338,345] .[345,346] name[346,349] ([349,350] name[350,351] )[351,352] ;[352,353] for[355,358] ([359,360] var[360,363] name[364,365] =[366,367] name[368,369] ([369,370] string[370,373|371,372]="x" in[374,376] name[377,378] )[378,379] ;[379,380] name[381,382] </>/<=/>=[383,384] num[385,386] ;[386,387] name[388,389] ++/--[389,391] )[391,392] name[393,400] .[400,401] name[401,404] ([404,405] name[405,406] )[406,407] ;[407,408] }[409,410] function[411,419] name[420,424] ([424,425] )[425,426] {[427,428] if[430,432] ([433,434] name[434,435] )[435,436] for[437,440] ([441,442] var[442,445] name[446,447] =[448,449] name[450,451] ([451,452] num[452,454] )[454,455] ;[455,456] num[457,458] ;[458,459] )[460,461] continue[462,470] ;[470,471] for[473,476] ([477,478] name[478,481] name[482,483] =[484,485] name[486,487] ([487,488] num[488,490] )[490,491] ;[491,492] num[493,494] ;[494,495] )[496,497] ;[497,498] }[499,500] name[501,508] ([508,509] )[509,510] ;[510,511] name[512,518] ([518,519] )[519,520] ;[520,521] name[522,526] ([526,527] )[527,528] ;[528,529] name[530,537] ([537,538] num[538,539] )[539,540] ;[540,541] name[542,546] ([546,547] )[547,548] ;[548,549] name[550,557] ([557,558] )[558,559] ;[559,560] name[561,567] ([567,568] )[568,569] ;[569,570] name[571,575] ([575,576] )[576,577] ;[577,578] name[579,586] ([586,587] num[587,588] )[588,589] ;[589,590] name[591,595] ([595,596] )[596,597] ;[597,598] end=599
```

## parses: tree

```
Program[0,599] sourceType="module"
  body[0]: VariableDeclaration[0,17] kind="var"
    declarations: VariableDeclarator[4,16]
      id: Identifier[4,5] name="o"
      init: ObjectExpression[8,16]
        properties: Property[10,14] kind="init"
          key: Identifier[10,11] name="x"
          value: Literal[13,14] value=1 raw="1"
  body[1]: FunctionDeclaration[18,68]
    id: Identifier[27,28] name="f"
    params: Identifier[29,30] name="n"
    body: BlockStatement[32,68]
      body[0]: ExpressionStatement[35,55]
        expression: CallExpression[35,54]
          callee: MemberExpression[35,46]
            object: Identifier[35,42] name="console"
            property: Identifier[43,46] name="log"
          arguments[0]: Literal[47,50] value="f" raw="\"f\""
          arguments[1]: Identifier[52,53] name="n"
      body[1]: ReturnStatement[57,66]
        argument: Identifier[64,65] name="n"
  body[2]: FunctionDeclaration[69,132]
    id: Identifier[78,85] name="labeled"
    body: BlockStatement[88,132]
      body: LabeledStatement[91,130]
        label: Identifier[91,92] name="L"
        body: ForStatement[94,130]
          init: VariableDeclaration[99,111] kind="var"
            declarations: VariableDeclarator[103,111]
              id: Identifier[103,104] name="b"
              init: CallExpression[107,111]
                callee: Identifier[107,108] name="f"
                arguments: Literal[109,110] value=1 raw="1"
          test: UnaryExpression[113,115] prefix operator="!"
            argument: Literal[114,115] value=1 raw="1"
          body: ContinueStatement[119,130]
            label: Identifier[128,129] name="L"
  body[3]: FunctionDeclaration[133,187]
    id: Identifier[142,148] name="listed"
    body: BlockStatement[151,187]
      body: ForStatement[154,185]
        init: VariableDeclaration[159,178] kind="var"
          declarations[0]: VariableDeclarator[163,171]
            id: Identifier[163,164] name="b"
            init: CallExpression[167,171]
              callee: Identifier[167,168] name="f"
              arguments: Literal[169,170] value=2 raw="2"
          declarations[1]: VariableDeclarator[173,178]
            id: Identifier[173,174] name="c"
            init: Literal[177,178] value=3 raw="3"
        test: Literal[180,181] value=0 raw="0"
        body: EmptyStatement[184,185]
  body[4]: FunctionDeclaration[188,235]
    id: Identifier[197,201] name="held"
    body: BlockStatement[204,235]
      body: ForStatement[207,233]
        init: VariableDeclaration[212,226] kind="var"
          declarations: VariableDeclarator[216,226]
            id: Identifier[216,217] name="d"
            init: ArrayExpression[220,226]
              elements: CallExpression[221,225]
                callee: Identifier[221,222] name="f"
                arguments: Literal[223,224] value=4 raw="4"
        test: Literal[228,229] value=0 raw="0"
        body: EmptyStatement[232,233]
  body[5]: FunctionDeclaration[236,410]
    id: Identifier[245,252] name="looping"
    params: Identifier[253,254] name="i"
    body: BlockStatement[256,410]
      body[0]: ForStatement[259,305]
        init: VariableDeclaration[264,276] kind="var"
          declarations: VariableDeclarator[268,276]
            id: Identifier[268,269] name="a"
            init: CallExpression[272,276]
              callee: Identifier[272,273] name="f"
              arguments: Literal[274,275] value=7 raw="7"
        test: BinaryExpression[278,283] operator="<"
          left: Identifier[278,279] name="i"
          right: Literal[282,283] value=2 raw="2"
        update: UpdateExpression[285,288] operator="++"
          argument: Identifier[285,286] name="i"
        body: ExpressionStatement[290,305]
          expression: CallExpression[290,304]
            callee: MemberExpression[290,301]
              object: Identifier[290,297] name="console"
              property: Identifier[298,301] name="log"
            arguments: Identifier[302,303] name="i"
      body[1]: ForStatement[307,353]
        init: VariableDeclaration[312,324] kind="let"
          declarations: VariableDeclarator[316,324]
            id: Identifier[316,317] name="a"
            init: CallExpression[320,324]
              callee: Identifier[320,321] name="f"
              arguments: Literal[322,323] value=8 raw="8"
        test: BinaryExpression[326,331] operator="<"
          left: Identifier[326,327] name="i"
          right: Literal[330,331] value=4 raw="4"
        update: UpdateExpression[333,336] operator="++"
          argument: Identifier[333,334] name="i"
        body: ExpressionStatement[338,353]
          expression: CallExpression[338,352]
            callee: MemberExpression[338,349]
              object: Identifier[338,345] name="console"
              property: Identifier[346,349] name="log"
            arguments: Identifier[350,351] name="i"
      body[2]: ForStatement[355,408]
        init: VariableDeclaration[360,379] kind="var"
          declarations: VariableDeclarator[364,379]
            id: Identifier[364,365] name="g"
            init: CallExpression[368,379]
              callee: Identifier[368,369] name="f"
              arguments: BinaryExpression[370,378] operator="in"
                left: Literal[370,373] value="x" raw="\"x\""
                right: Identifier[377,378] name="o"
        test: BinaryExpression[381,386] operator="<"
          left: Identifier[381,382] name="i"
          right: Literal[385,386] value=5 raw="5"
        update: UpdateExpression[388,391] operator="++"
          argument: Identifier[388,389] name="i"
        body: ExpressionStatement[393,408]
          expression: CallExpression[393,407]
            callee: MemberExpression[393,404]
              object: Identifier[393,400] name="console"
              property: Identifier[401,404] name="log"
            arguments: Identifier[405,406] name="i"
  body[6]: FunctionDeclaration[411,500]
    id: Identifier[420,424] name="kept"
    body: BlockStatement[427,500]
      body[0]: IfStatement[430,471]
        test: Identifier[434,435] name="o"
        consequent: ForStatement[437,471]
          init: VariableDeclaration[442,455] kind="var"
            declarations: VariableDeclarator[446,455]
              id: Identifier[446,447] name="m"
              init: CallExpression[450,455]
                callee: Identifier[450,451] name="f"
                arguments: Literal[452,454] value=12 raw="12"
          test: Literal[457,458] value=0 raw="0"
          body: ContinueStatement[462,471]
      body[1]: ForStatement[473,498]
        init: VariableDeclaration[478,491] kind="let"
          declarations: VariableDeclarator[482,491]
            id: Identifier[482,483] name="n"
            init: CallExpression[486,491]
              callee: Identifier[486,487] name="f"
              arguments: Literal[488,490] value=13 raw="13"
        test: Literal[493,494] value=0 raw="0"
        body: EmptyStatement[497,498]
  body[7]: ExpressionStatement[501,511]
    expression: CallExpression[501,510]
      callee: Identifier[501,508] name="labeled"
  body[8]: ExpressionStatement[512,521]
    expression: CallExpression[512,520]
      callee: Identifier[512,518] name="listed"
  body[9]: ExpressionStatement[522,529]
    expression: CallExpression[522,528]
      callee: Identifier[522,526] name="held"
  body[10]: ExpressionStatement[530,541]
    expression: CallExpression[530,540]
      callee: Identifier[530,537] name="looping"
      arguments: Literal[538,539] value=0 raw="0"
  body[11]: ExpressionStatement[542,549]
    expression: CallExpression[542,548]
      callee: Identifier[542,546] name="kept"
  body[12]: ExpressionStatement[550,560]
    expression: CallExpression[550,559]
      callee: Identifier[550,557] name="labeled"
  body[13]: ExpressionStatement[561,570]
    expression: CallExpression[561,569]
      callee: Identifier[561,567] name="listed"
  body[14]: ExpressionStatement[571,578]
    expression: CallExpression[571,577]
      callee: Identifier[571,575] name="held"
  body[15]: ExpressionStatement[579,590]
    expression: CallExpression[579,589]
      callee: Identifier[579,586] name="looping"
      arguments: Literal[587,588] value=3 raw="3"
  body[16]: ExpressionStatement[591,598]
    expression: CallExpression[591,597]
      callee: Identifier[591,595] name="kept"
```

## prints {"mode":"beautify"}: code

```
var o = { x: 1 };
function f(n) {
  console.log("f", n);
  return n;
}
function labeled() {
  L: for (var b = f(1); !1;) continue L;
}
function listed() {
  for (var b = f(2), c = 3; 0;) ;
}
function held() {
  for (var d = [f(4)]; 0;) ;
}
function looping(i) {
  for (var a = f(7); i < 2; i++) console.log(i);
  for (let a = f(8); i < 4; i++) console.log(i);
  for (var g = (f("x" in o)); i < 5; i++) console.log(i);
}
function kept() {
  if (o) for (var m = f(12); 0;) continue;
  for (let n = f(13); 0;) ;
}
labeled();
listed();
held();
looping(0);
kept();
labeled();
listed();
held();
looping(3);
kept();
```

## prints {"mode":"minify"}: code

```
var o={x:1};function f(n){console.log("f",n);return n}function labeled(){L:for(var b=f(1);!1;)continue L}function listed(){for(var b=f(2),c=3;0;);}function held(){for(var d=[f(4)];0;);}function looping(i){for(var a=f(7);i<2;i++)console.log(i);for(let a=f(8);i<4;i++)console.log(i);for(var g=(f("x"in o));i<5;i++)console.log(i)}function kept(){if(o)for(var m=f(12);0;)continue;for(let n=f(13);0;);}labeled();listed();held();looping(0);kept();labeled();listed();held();looping(3);kept();
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var o={x:1};function f(n){return console.log("f",n),n}function labeled(){f(1)}function listed(){f(2)}function held(){f(4)}function looping(i){for(f(7);i<2;i++)console.log(i);for(f(8);i<4;i++)console.log(i);for((f("x"in o));i<5;i++)console.log(i)}function kept(){if(o)for(var m=f(12);0;)continue;for(let n=f(13);0;);}labeled(),listed(),held(),looping(0),kept(),labeled(),listed(),held(),looping(3),kept();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var o={x:1};function f(n){return console.log("f",n),n}function labeled(){f(1)}function listed(){f(2)}function held(){f(4)}function looping(i){for(f(7);i<2;i++)console.log(i);for(f(8);i<4;i++)console.log(i);for((f("x"in o));i<5;i++)console.log(i)}function kept(){if(o)for(var m=f(12);0;)continue;for(let n=f(13);0;);}labeled(),listed(),held(),looping(0),kept(),labeled(),listed(),held(),looping(3),kept();
```

## prints {"mode":"minify","compress":{"keep_fnames":true},"mangle":{"keep_fnames":true}}: code

```
var o={x:1};function f(n){return console.log("f",n),n}function labeled(){f(1)}function listed(){f(2)}function held(){f(4)}function looping(n){for(f(7);n<2;n++)console.log(n);for(f(8);n<4;n++)console.log(n);for((f("x"in o));n<5;n++)console.log(n)}function kept(){if(o)for(var n=f(12);0;)continue;for(let n=f(13);0;);}labeled(),listed(),held(),looping(0),kept(),labeled(),listed(),held(),looping(3),kept();
```

## prints {"mode":"copy"}: code

```
var o = { x: 1 };
function f(n) {
	console.log("f", n);
	return n;
}
function labeled() {
	L: for (var b = f(1); !1; ) continue L;
}
function listed() {
	for (var b = f(2), c = 3; 0; );
}
function held() {
	for (var d = [f(4)]; 0; );
}
function looping(i) {
	for (var a = f(7); i < 2; i++) console.log(i);
	for (let a = f(8); i < 4; i++) console.log(i);
	for (var g = f("x" in o); i < 5; i++) console.log(i);
}
function kept() {
	if (o) for (var m = f(12); 0; ) continue;
	for (let n = f(13); 0; );
}
labeled();
listed();
held();
looping(0);
kept();
labeled();
listed();
held();
looping(3);
kept();

```
