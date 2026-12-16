## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,10] ;[10,11] var[12,15] name[16,17] =[18,19] num[20,21] ;[21,22] function[23,31] name[32,33] ([33,34] )[34,35] {[36,37] name[39,40] ++/--[40,42] ;[42,43] return[45,51] name[52,53] ;[53,54] }[55,56] !/~[57,58] function[58,66] ([67,68] name[68,71] )[71,72] {[73,74] for[76,79] ([80,81] var[81,84] name[85,88] in[89,91] string[92,96|93,95]="hi" )[96,97] var[98,101] name[102,103] =[104,105] name[106,109] .[109,110] name[110,113] ,[113,114] name[115,116] =[117,118] [[119,120] name[120,121] =[122,123] num[124,126] ][126,127] ;[127,128] }[129,130] ([130,131] {[131,132] name[133,136] :[136,137] num[138,139] }[140,141] )[141,142] ;[142,143] !/~[144,145] function[145,153] ([154,155] )[155,156] {[157,158] for[160,163] ([164,165] var[165,168] name[169,170] =[171,172] num[173,174] ;[174,175] name[176,177] </>/<=/>=[178,179] num[180,181] ;[181,182] name[183,184] ++/--[184,186] )[186,187] var[188,191] name[192,193] =[194,195] name[196,197] ([197,198] )[198,199] ,[199,200] name[201,202] =[203,204] name[205,206] ;[206,207] name[209,216] .[216,217] name[217,220] ([220,221] string[221,227|222,226]="kept" ,[227,228] name[229,230] ,[230,231] name[232,233] )[233,234] ;[234,235] }[236,237] ([237,238] )[238,239] ;[239,240] !/~[241,242] function[242,250] ([251,252] name[252,253] )[253,254] {[255,256] for[258,261] ([262,263] var[263,266] name[267,268] in[269,271] name[272,273] )[273,274] var[275,278] name[279,280] =[281,282] num[283,284] ;[284,285] for[287,290] ([291,292] var[292,295] name[296,297] name[298,300] [[301,302] num[302,303] ,[303,304] num[305,306] ][306,307] )[307,308] var[309,312] name[313,314] =[315,316] name[317,318] ([318,319] )[319,320] ,[320,321] name[322,323] =[324,325] name[326,327] ([327,328] )[328,329] ;[329,330] name[332,339] .[339,340] name[340,343] ([343,344] string[344,352|345,351]="for-of" ,[352,353] name[354,355] ,[355,356] name[357,358] )[358,359] ;[359,360] }[361,362] ([362,363] {[363,364] name[365,366] :[366,367] num[368,369] ,[369,370] name[371,372] :[372,373] num[374,375] }[376,377] )[377,378] ;[378,379] !/~[380,381] function[381,389] ([390,391] name[391,392] )[392,393] {[394,395] while[397,402] ([403,404] name[404,405] ++/--[405,407] )[407,408] var[409,412] name[413,414] =[415,416] name[417,418] ([418,419] )[419,420] ,[420,421] name[422,423] =[424,425] ([426,427] function[427,435] ([436,437] )[437,438] {[439,440] return[443,449] name[450,451] ;[451,452] }[454,455] )[455,456] ([456,457] )[457,458] ;[458,459] name[461,468] .[468,469] name[469,472] ([472,473] string[473,480|474,479]="while" ,[480,481] name[482,483] ,[483,484] name[485,486] )[486,487] ;[487,488] }[489,490] ([490,491] num[491,492] )[492,493] ;[493,494] !/~[495,496] function[496,504] ([505,506] )[506,507] {[508,509] for[511,514] ([515,516] var[516,519] name[520,521] =[522,523] num[524,525] ;[525,526] name[527,528] </>/<=/>=[529,530] num[531,532] ;[532,533] name[534,535] ++/--[535,537] )[537,538] var[539,542] name[543,544] =[545,546] name[547,548] ([548,549] )[549,550] ;[550,551] name[553,560] .[560,561] name[561,564] ([564,565] string[565,571|566,570]="read" ,[571,572] name[573,574] )[574,575] ;[575,576] }[577,578] ([578,579] )[579,580] ;[580,581] name[582,589] .[589,590] name[590,593] ([593,594] name[594,595] ,[595,596] name[597,598] )[598,599] ;[599,600] end=601
```

## parses: tree

```
Program[0,601] sourceType="module"
  body[0]: VariableDeclaration[0,11] kind="var"
    declarations: VariableDeclarator[4,10]
      id: Identifier[4,5] name="b"
      init: Literal[8,10] value=10 raw="10"
  body[1]: VariableDeclaration[12,22] kind="var"
    declarations: VariableDeclarator[16,21]
      id: Identifier[16,17] name="c"
      init: Literal[20,21] value=0 raw="0"
  body[2]: FunctionDeclaration[23,56]
    id: Identifier[32,33] name="f"
    body: BlockStatement[36,56]
      body[0]: ExpressionStatement[39,43]
        expression: UpdateExpression[39,42] operator="++"
          argument: Identifier[39,40] name="c"
      body[1]: ReturnStatement[45,54]
        argument: Identifier[52,53] name="c"
  body[3]: ExpressionStatement[57,143]
    expression: UnaryExpression[57,142] prefix operator="!"
      argument: CallExpression[58,142]
        callee: FunctionExpression[58,130]
          params: Identifier[68,71] name="arg"
          body: BlockStatement[73,130]
            body: ForInStatement[76,128]
              left: VariableDeclaration[81,88] kind="var"
                declarations: VariableDeclarator[85,88]
                  id: Identifier[85,88] name="key"
              right: Literal[92,96] value="hi" raw="\"hi\""
              body: VariableDeclaration[98,128] kind="var"
                declarations[0]: VariableDeclarator[102,113]
                  id: Identifier[102,103] name="n"
                  init: MemberExpression[106,113]
                    object: Identifier[106,109] name="arg"
                    property: Identifier[110,113] name="baz"
                declarations[1]: VariableDeclarator[115,127]
                  id: Identifier[115,116] name="n"
                  init: ArrayExpression[119,127]
                    elements: AssignmentExpression[120,126] operator="="
                      left: Identifier[120,121] name="b"
                      right: Literal[124,126] value=42 raw="42"
        arguments: ObjectExpression[131,141]
          properties: Property[133,139] kind="init"
            key: Identifier[133,136] name="baz"
            value: Literal[138,139] value=1 raw="1"
  body[4]: ExpressionStatement[144,240]
    expression: UnaryExpression[144,239] prefix operator="!"
      argument: CallExpression[145,239]
        callee: FunctionExpression[145,237]
          body: BlockStatement[157,237]
            body[0]: ForStatement[160,207]
              init: VariableDeclaration[165,174] kind="var"
                declarations: VariableDeclarator[169,174]
                  id: Identifier[169,170] name="i"
                  init: Literal[173,174] value=0 raw="0"
              test: BinaryExpression[176,181] operator="<"
                left: Identifier[176,177] name="i"
                right: Literal[180,181] value=3 raw="3"
              update: UpdateExpression[183,186] operator="++"
                argument: Identifier[183,184] name="i"
              body: VariableDeclaration[188,207] kind="var"
                declarations[0]: VariableDeclarator[192,199]
                  id: Identifier[192,193] name="n"
                  init: CallExpression[196,199]
                    callee: Identifier[196,197] name="f"
                declarations[1]: VariableDeclarator[201,206]
                  id: Identifier[201,202] name="m"
                  init: Identifier[205,206] name="i"
            body[1]: ExpressionStatement[209,235]
              expression: CallExpression[209,234]
                callee: MemberExpression[209,220]
                  object: Identifier[209,216] name="console"
                  property: Identifier[217,220] name="log"
                arguments[0]: Literal[221,227] value="kept" raw="\"kept\""
                arguments[1]: Identifier[229,230] name="m"
                arguments[2]: Identifier[232,233] name="c"
  body[5]: ExpressionStatement[241,379]
    expression: UnaryExpression[241,378] prefix operator="!"
      argument: CallExpression[242,378]
        callee: FunctionExpression[242,362]
          params: Identifier[252,253] name="o"
          body: BlockStatement[255,362]
            body[0]: ForInStatement[258,285]
              left: VariableDeclaration[263,268] kind="var"
                declarations: VariableDeclarator[267,268]
                  id: Identifier[267,268] name="k"
              right: Identifier[272,273] name="o"
              body: VariableDeclaration[275,285] kind="var"
                declarations: VariableDeclarator[279,284]
                  id: Identifier[279,280] name="n"
                  init: Literal[283,284] value=1 raw="1"
            body[1]: ForOfStatement[287,330]
              left: VariableDeclaration[292,297] kind="var"
                declarations: VariableDeclarator[296,297]
                  id: Identifier[296,297] name="j"
              right: ArrayExpression[301,307]
                elements[0]: Literal[302,303] value=1 raw="1"
                elements[1]: Literal[305,306] value=2 raw="2"
              body: VariableDeclaration[309,330] kind="var"
                declarations[0]: VariableDeclarator[313,320]
                  id: Identifier[313,314] name="p"
                  init: CallExpression[317,320]
                    callee: Identifier[317,318] name="f"
                declarations[1]: VariableDeclarator[322,329]
                  id: Identifier[322,323] name="q"
                  init: CallExpression[326,329]
                    callee: Identifier[326,327] name="f"
            body[2]: ExpressionStatement[332,360]
              expression: CallExpression[332,359]
                callee: MemberExpression[332,343]
                  object: Identifier[332,339] name="console"
                  property: Identifier[340,343] name="log"
                arguments[0]: Literal[344,352] value="for-of" raw="\"for-of\""
                arguments[1]: Identifier[354,355] name="j"
                arguments[2]: Identifier[357,358] name="c"
        arguments: ObjectExpression[363,377]
          properties[0]: Property[365,369] kind="init"
            key: Identifier[365,366] name="a"
            value: Literal[368,369] value=1 raw="1"
          properties[1]: Property[371,375] kind="init"
            key: Identifier[371,372] name="b"
            value: Literal[374,375] value=2 raw="2"
  body[6]: ExpressionStatement[380,494]
    expression: UnaryExpression[380,493] prefix operator="!"
      argument: CallExpression[381,493]
        callee: FunctionExpression[381,490]
          params: Identifier[391,392] name="x"
          body: BlockStatement[394,490]
            body[0]: WhileStatement[397,459]
              test: UpdateExpression[404,407] operator="--"
                argument: Identifier[404,405] name="x"
              body: VariableDeclaration[409,459] kind="var"
                declarations[0]: VariableDeclarator[413,420]
                  id: Identifier[413,414] name="n"
                  init: CallExpression[417,420]
                    callee: Identifier[417,418] name="f"
                declarations[1]: VariableDeclarator[422,458]
                  id: Identifier[422,423] name="r"
                  init: CallExpression[426,458]
                    callee: FunctionExpression[427,455]
                      body: BlockStatement[439,455]
                        body: ReturnStatement[443,452]
                          argument: Identifier[450,451] name="c"
            body[1]: ExpressionStatement[461,488]
              expression: CallExpression[461,487]
                callee: MemberExpression[461,472]
                  object: Identifier[461,468] name="console"
                  property: Identifier[469,472] name="log"
                arguments[0]: Literal[473,480] value="while" raw="\"while\""
                arguments[1]: Identifier[482,483] name="x"
                arguments[2]: Identifier[485,486] name="c"
        arguments: Literal[491,492] value=2 raw="2"
  body[7]: ExpressionStatement[495,581]
    expression: UnaryExpression[495,580] prefix operator="!"
      argument: CallExpression[496,580]
        callee: FunctionExpression[496,578]
          body: BlockStatement[508,578]
            body[0]: ForStatement[511,551]
              init: VariableDeclaration[516,525] kind="var"
                declarations: VariableDeclarator[520,525]
                  id: Identifier[520,521] name="i"
                  init: Literal[524,525] value=0 raw="0"
              test: BinaryExpression[527,532] operator="<"
                left: Identifier[527,528] name="i"
                right: Literal[531,532] value=2 raw="2"
              update: UpdateExpression[534,537] operator="++"
                argument: Identifier[534,535] name="i"
              body: VariableDeclaration[539,551] kind="var"
                declarations: VariableDeclarator[543,550]
                  id: Identifier[543,544] name="n"
                  init: CallExpression[547,550]
                    callee: Identifier[547,548] name="f"
            body[1]: ExpressionStatement[553,576]
              expression: CallExpression[553,575]
                callee: MemberExpression[553,564]
                  object: Identifier[553,560] name="console"
                  property: Identifier[561,564] name="log"
                arguments[0]: Literal[565,571] value="read" raw="\"read\""
                arguments[1]: Identifier[573,574] name="n"
  body[8]: ExpressionStatement[582,600]
    expression: CallExpression[582,599]
      callee: MemberExpression[582,593]
        object: Identifier[582,589] name="console"
        property: Identifier[590,593] name="log"
      arguments[0]: Identifier[594,595] name="b"
      arguments[1]: Identifier[597,598] name="c"
```

## prints {"mode":"beautify"}: code

```
var b = 10;
var c = 0;
function f() {
  c++;
  return c;
}
!function (arg) {
  for (var key in "hi") var n = arg.baz, n = [b = 42];
}({ baz: 1 });
!function () {
  for (var i = 0; i < 3; i++) var n = f(), m = i;
  console.log("kept", m, c);
}();
!function (o) {
  for (var k in o) var n = 1;
  for (var j of [1, 2]) var p = f(), q = f();
  console.log("for-of", j, c);
}({ a: 1, b: 2 });
!function (x) {
  while (x--) var n = f(),
  r =
    function () {
      return c;
    }();
  console.log("while", x, c);
}(2);
!function () {
  for (var i = 0; i < 2; i++) var n = f();
  console.log("read", n);
}();
console.log(b, c);
```

## prints {"mode":"minify"}: code

```
var b=10;var c=0;function f(){c++;return c}!function(arg){for(var key in"hi")var n=arg.baz,n=[b=42]}({baz:1});!function(){for(var i=0;i<3;i++)var n=f(),m=i;console.log("kept",m,c)}();!function(o){for(var k in o)var n=1;for(var j of[1,2])var p=f(),q=f();console.log("for-of",j,c)}({a:1,b:2});!function(x){while(x--)var n=f(),r=function(){return c}();console.log("while",x,c)}(2);!function(){for(var i=0;i<2;i++)var n=f();console.log("read",n)}();console.log(b,c);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var b=10,c=0;function f(){return c++,c}!function(arg){for(var key in"hi")arg.baz,b=42}({baz:1}),!function(){for(var i=0;i<3;i++){f();var m=i}console.log("kept",m,c)}(),!function(o){for(var k in o);for(var j of[1,2])f(),f();console.log("for-of",j,c)}({a:1,b:2}),!function(x){while(x--)f();console.log("while",x,c)}(2),!function(){for(var i=0;i<2;i++)var n=f();console.log("read",n)}(),console.log(b,c);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var b=10,c=0;function f(){return c++,c}!function(o){for(var n in"hi")o.baz,b=42}({baz:1}),!function(){for(var o=0;o<3;o++){f();var n=o}console.log("kept",n,c)}(),!function(o){for(var n in o);for(var r of[1,2])f(),f();console.log("for-of",r,c)}({a:1,b:2}),!function(o){while(o--)f();console.log("while",o,c)}(2),!function(){for(var o=0;o<2;o++)var n=f();console.log("read",n)}(),console.log(b,c);
```

## prints {"mode":"copy"}: code

```
var b = 10;
var c = 0;
function f() {
	c++;
	return c;
}
!function (arg) {
	for (var key in "hi") var n = arg.baz, n = [b = 42];
}({ baz: 1 });
!function () {
	for (var i = 0; i < 3; i++) var n = f(), m = i;
	console.log("kept", m, c);
}();
!function (o) {
	for (var k in o) var n = 1;
	for (var j of [1, 2]) var p = f(), q = f();
	console.log("for-of", j, c);
}({ a: 1, b: 2 });
!function (x) {
	while (x--) var n = f(), r = (function () {
		return c;
	})();
	console.log("while", x, c);
}(2);
!function () {
	for (var i = 0; i < 2; i++) var n = f();
	console.log("read", n);
}();
console.log(b, c);

```
