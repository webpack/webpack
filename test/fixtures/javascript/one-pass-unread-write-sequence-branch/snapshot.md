## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] name[16,23] .[23,24] name[24,27] ([27,28] string[28,31|29,30]="f" )[31,32] ;[32,33] return[35,41] num[42,43] ;[43,44] }[45,46] function[47,55] name[56,57] ([57,58] )[58,59] {[60,61] name[63,70] .[70,71] name[71,74] ([74,75] string[75,78|76,77]="g" )[78,79] ;[79,80] return[82,88] num[89,90] ;[90,91] }[92,93] function[94,102] name[103,109] ([109,110] name[110,111] ,[111,112] name[113,114] )[114,115] {[116,117] if[119,121] ([122,123] name[123,124] )[124,125] return[126,132] ([133,134] name[134,135] =[136,137] ([138,139] name[139,140] ([140,141] )[141,142] ,[142,143] name[144,145] ([145,146] )[146,147] )[147,148] )[148,149] ;[149,150] return[152,158] num[159,160] ;[160,161] }[162,163] function[164,172] name[173,180] ([180,181] name[181,182] ,[182,183] name[184,185] ,[185,186] name[187,188] )[188,189] {[190,191] if[193,195] ([196,197] name[197,198] )[198,199] return[200,206] ([207,208] name[208,209] =[210,211] ([212,213] name[213,214] ([214,215] )[215,216] ,[216,217] name[218,219] ([219,220] )[220,221] )[221,222] )[222,223] ;[223,224] if[226,228] ([229,230] name[230,231] )[231,232] return[233,239] ([240,241] name[241,242] =[243,244] ([245,246] name[246,247] ([247,248] )[248,249] ,[249,250] name[251,252] ([252,253] )[253,254] )[254,255] )[255,256] ;[256,257] return[259,265] ([266,267] name[267,268] =[269,270] ([271,272] name[272,273] ([273,274] )[274,275] ,[275,276] num[277,278] )[278,279] )[279,280] ;[280,281] }[282,283] function[284,292] name[293,299] ([299,300] name[300,301] ,[301,302] name[303,304] )[304,305] {[306,307] if[309,311] ([312,313] name[313,314] )[314,315] throw[316,321] ([322,323] name[323,324] =[325,326] ([327,328] name[328,329] ([329,330] )[330,331] ,[331,332] name[333,334] ([334,335] )[335,336] )[336,337] )[337,338] ;[338,339] throw[341,346] ([347,348] name[348,349] =[350,351] ([352,353] name[353,354] ([354,355] )[355,356] ,[356,357] num[358,359] )[359,360] )[360,361] ;[361,362] }[363,364] function[365,373] name[374,380] ([380,381] name[381,382] ,[382,383] name[384,385] )[385,386] {[387,388] if[390,392] ([393,394] name[394,395] )[395,396] return[397,403] void[404,408] ([409,410] name[410,411] =[412,413] ([414,415] name[415,416] ([416,417] )[417,418] ,[418,419] name[420,421] ([421,422] )[422,423] )[423,424] )[424,425] ;[425,426] return[428,434] num[435,436] ;[436,437] }[438,439] name[440,447] .[447,448] name[448,451] ([451,452] name[452,458] ([458,459] num[459,460] ,[460,461] num[462,463] )[463,464] ,[464,465] name[466,472] ([472,473] num[473,474] ,[474,475] num[476,477] )[477,478] )[478,479] ;[479,480] name[481,488] .[488,489] name[489,492] ([492,493] name[493,500] ([500,501] num[501,502] ,[502,503] num[504,505] ,[505,506] num[507,508] )[508,509] ,[509,510] name[511,518] ([518,519] num[519,520] ,[520,521] num[522,523] ,[523,524] num[525,526] )[526,527] ,[527,528] name[529,536] ([536,537] num[537,538] ,[538,539] num[540,541] ,[541,542] num[543,544] )[544,545] )[545,546] ;[546,547] try[548,551] {[552,553] name[555,561] ([561,562] num[562,563] ,[563,564] num[565,566] )[566,567] ;[567,568] }[569,570] catch[571,576] ([577,578] name[578,579] )[579,580] {[581,582] name[584,591] .[591,592] name[592,595] ([595,596] string[596,604|597,603]="caught" ,[604,605] name[606,607] )[607,608] ;[608,609] }[610,611] try[612,615] {[616,617] name[619,625] ([625,626] num[626,627] ,[627,628] num[629,630] )[630,631] ;[631,632] }[633,634] catch[635,640] ([641,642] name[642,643] )[643,644] {[645,646] name[648,655] .[655,656] name[656,659] ([659,660] string[660,668|661,667]="caught" ,[668,669] name[670,671] )[671,672] ;[672,673] }[674,675] name[676,683] .[683,684] name[684,687] ([687,688] name[688,694] ([694,695] num[695,696] ,[696,697] num[698,699] )[699,700] ,[700,701] name[702,708] ([708,709] num[709,710] ,[710,711] num[712,713] )[713,714] )[714,715] ;[715,716] end=717
```

## parses: tree

```
Program[0,717] sourceType="module"
  body[0]: FunctionDeclaration[0,46]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,46]
      body[0]: ExpressionStatement[16,33]
        expression: CallExpression[16,32]
          callee: MemberExpression[16,27]
            object: Identifier[16,23] name="console"
            property: Identifier[24,27] name="log"
          arguments: Literal[28,31] value="f" raw="\"f\""
      body[1]: ReturnStatement[35,44]
        argument: Literal[42,43] value=1 raw="1"
  body[1]: FunctionDeclaration[47,93]
    id: Identifier[56,57] name="g"
    body: BlockStatement[60,93]
      body[0]: ExpressionStatement[63,80]
        expression: CallExpression[63,79]
          callee: MemberExpression[63,74]
            object: Identifier[63,70] name="console"
            property: Identifier[71,74] name="log"
          arguments: Literal[75,78] value="g" raw="\"g\""
      body[1]: ReturnStatement[82,91]
        argument: Literal[89,90] value=2 raw="2"
  body[2]: FunctionDeclaration[94,163]
    id: Identifier[103,109] name="picked"
    params[0]: Identifier[110,111] name="n"
    params[1]: Identifier[113,114] name="c"
    body: BlockStatement[116,163]
      body[0]: IfStatement[119,150]
        test: Identifier[123,124] name="c"
        consequent: ReturnStatement[126,150]
          argument: AssignmentExpression[134,148] operator="="
            left: Identifier[134,135] name="n"
            right: SequenceExpression[139,147]
              expressions[0]: CallExpression[139,142]
                callee: Identifier[139,140] name="f"
              expressions[1]: CallExpression[144,147]
                callee: Identifier[144,145] name="g"
      body[1]: ReturnStatement[152,161]
        argument: Literal[159,160] value=0 raw="0"
  body[3]: FunctionDeclaration[164,283]
    id: Identifier[173,180] name="chained"
    params[0]: Identifier[181,182] name="n"
    params[1]: Identifier[184,185] name="c"
    params[2]: Identifier[187,188] name="d"
    body: BlockStatement[190,283]
      body[0]: IfStatement[193,224]
        test: Identifier[197,198] name="c"
        consequent: ReturnStatement[200,224]
          argument: AssignmentExpression[208,222] operator="="
            left: Identifier[208,209] name="n"
            right: SequenceExpression[213,221]
              expressions[0]: CallExpression[213,216]
                callee: Identifier[213,214] name="f"
              expressions[1]: CallExpression[218,221]
                callee: Identifier[218,219] name="g"
      body[1]: IfStatement[226,257]
        test: Identifier[230,231] name="d"
        consequent: ReturnStatement[233,257]
          argument: AssignmentExpression[241,255] operator="="
            left: Identifier[241,242] name="n"
            right: SequenceExpression[246,254]
              expressions[0]: CallExpression[246,249]
                callee: Identifier[246,247] name="g"
              expressions[1]: CallExpression[251,254]
                callee: Identifier[251,252] name="f"
      body[2]: ReturnStatement[259,281]
        argument: AssignmentExpression[267,279] operator="="
          left: Identifier[267,268] name="n"
          right: SequenceExpression[272,278]
            expressions[0]: CallExpression[272,275]
              callee: Identifier[272,273] name="f"
            expressions[1]: Literal[277,278] value=3 raw="3"
  body[4]: FunctionDeclaration[284,364]
    id: Identifier[293,299] name="thrown"
    params[0]: Identifier[300,301] name="n"
    params[1]: Identifier[303,304] name="c"
    body: BlockStatement[306,364]
      body[0]: IfStatement[309,339]
        test: Identifier[313,314] name="c"
        consequent: ThrowStatement[316,339]
          argument: AssignmentExpression[323,337] operator="="
            left: Identifier[323,324] name="n"
            right: SequenceExpression[328,336]
              expressions[0]: CallExpression[328,331]
                callee: Identifier[328,329] name="f"
              expressions[1]: CallExpression[333,336]
                callee: Identifier[333,334] name="g"
      body[1]: ThrowStatement[341,362]
        argument: AssignmentExpression[348,360] operator="="
          left: Identifier[348,349] name="n"
          right: SequenceExpression[353,359]
            expressions[0]: CallExpression[353,356]
              callee: Identifier[353,354] name="g"
            expressions[1]: Literal[358,359] value=4 raw="4"
  body[5]: FunctionDeclaration[365,439]
    id: Identifier[374,380] name="voided"
    params[0]: Identifier[381,382] name="n"
    params[1]: Identifier[384,385] name="c"
    body: BlockStatement[387,439]
      body[0]: IfStatement[390,426]
        test: Identifier[394,395] name="c"
        consequent: ReturnStatement[397,426]
          argument: UnaryExpression[404,425] prefix operator="void"
            argument: AssignmentExpression[410,424] operator="="
              left: Identifier[410,411] name="n"
              right: SequenceExpression[415,423]
                expressions[0]: CallExpression[415,418]
                  callee: Identifier[415,416] name="f"
                expressions[1]: CallExpression[420,423]
                  callee: Identifier[420,421] name="g"
      body[1]: ReturnStatement[428,437]
        argument: Literal[435,436] value=0 raw="0"
  body[6]: ExpressionStatement[440,480]
    expression: CallExpression[440,479]
      callee: MemberExpression[440,451]
        object: Identifier[440,447] name="console"
        property: Identifier[448,451] name="log"
      arguments[0]: CallExpression[452,464]
        callee: Identifier[452,458] name="picked"
        arguments[0]: Literal[459,460] value=0 raw="0"
        arguments[1]: Literal[462,463] value=1 raw="1"
      arguments[1]: CallExpression[466,478]
        callee: Identifier[466,472] name="picked"
        arguments[0]: Literal[473,474] value=0 raw="0"
        arguments[1]: Literal[476,477] value=0 raw="0"
  body[7]: ExpressionStatement[481,547]
    expression: CallExpression[481,546]
      callee: MemberExpression[481,492]
        object: Identifier[481,488] name="console"
        property: Identifier[489,492] name="log"
      arguments[0]: CallExpression[493,509]
        callee: Identifier[493,500] name="chained"
        arguments[0]: Literal[501,502] value=0 raw="0"
        arguments[1]: Literal[504,505] value=1 raw="1"
        arguments[2]: Literal[507,508] value=0 raw="0"
      arguments[1]: CallExpression[511,527]
        callee: Identifier[511,518] name="chained"
        arguments[0]: Literal[519,520] value=0 raw="0"
        arguments[1]: Literal[522,523] value=0 raw="0"
        arguments[2]: Literal[525,526] value=1 raw="1"
      arguments[2]: CallExpression[529,545]
        callee: Identifier[529,536] name="chained"
        arguments[0]: Literal[537,538] value=0 raw="0"
        arguments[1]: Literal[540,541] value=0 raw="0"
        arguments[2]: Literal[543,544] value=0 raw="0"
  body[8]: TryStatement[548,611]
    block: BlockStatement[552,570]
      body: ExpressionStatement[555,568]
        expression: CallExpression[555,567]
          callee: Identifier[555,561] name="thrown"
          arguments[0]: Literal[562,563] value=0 raw="0"
          arguments[1]: Literal[565,566] value=1 raw="1"
    handler: CatchClause[571,611]
      param: Identifier[578,579] name="e"
      body: BlockStatement[581,611]
        body: ExpressionStatement[584,609]
          expression: CallExpression[584,608]
            callee: MemberExpression[584,595]
              object: Identifier[584,591] name="console"
              property: Identifier[592,595] name="log"
            arguments[0]: Literal[596,604] value="caught" raw="\"caught\""
            arguments[1]: Identifier[606,607] name="e"
  body[9]: TryStatement[612,675]
    block: BlockStatement[616,634]
      body: ExpressionStatement[619,632]
        expression: CallExpression[619,631]
          callee: Identifier[619,625] name="thrown"
          arguments[0]: Literal[626,627] value=0 raw="0"
          arguments[1]: Literal[629,630] value=0 raw="0"
    handler: CatchClause[635,675]
      param: Identifier[642,643] name="e"
      body: BlockStatement[645,675]
        body: ExpressionStatement[648,673]
          expression: CallExpression[648,672]
            callee: MemberExpression[648,659]
              object: Identifier[648,655] name="console"
              property: Identifier[656,659] name="log"
            arguments[0]: Literal[660,668] value="caught" raw="\"caught\""
            arguments[1]: Identifier[670,671] name="e"
  body[10]: ExpressionStatement[676,716]
    expression: CallExpression[676,715]
      callee: MemberExpression[676,687]
        object: Identifier[676,683] name="console"
        property: Identifier[684,687] name="log"
      arguments[0]: CallExpression[688,700]
        callee: Identifier[688,694] name="voided"
        arguments[0]: Literal[695,696] value=0 raw="0"
        arguments[1]: Literal[698,699] value=1 raw="1"
      arguments[1]: CallExpression[702,714]
        callee: Identifier[702,708] name="voided"
        arguments[0]: Literal[709,710] value=0 raw="0"
        arguments[1]: Literal[712,713] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
function f() {
  console.log("f");
  return 1;
}
function g() {
  console.log("g");
  return 2;
}
function picked(n, c) {
  if (c) return n = (f(), g());
  return 0;
}
function chained(n, c, d) {
  if (c) return n = (f(), g());
  if (d) return n = (g(), f());
  return n = (f(), 3);
}
function thrown(n, c) {
  if (c) throw n = (f(), g());
  throw n = (g(), 4);
}
function voided(n, c) {
  if (c) return void (n = (f(), g()));
  return 0;
}
console.log(picked(0, 1), picked(0, 0));
console.log(chained(0, 1, 0), chained(0, 0, 1), chained(0, 0, 0));
try {
  thrown(0, 1);
} catch (e) {
  console.log("caught", e);
}
try {
  thrown(0, 0);
} catch (e) {
  console.log("caught", e);
}
console.log(voided(0, 1), voided(0, 0));
```

## prints {"mode":"minify"}: code

```
function f(){console.log("f");return 1}function g(){console.log("g");return 2}function picked(n,c){if(c)return n=(f(),g());return 0}function chained(n,c,d){if(c)return n=(f(),g());if(d)return n=(g(),f());return n=(f(),3)}function thrown(n,c){if(c)throw n=(f(),g());throw n=(g(),4)}function voided(n,c){if(c)return void(n=(f(),g()));return 0}console.log(picked(0,1),picked(0,0));console.log(chained(0,1,0),chained(0,0,1),chained(0,0,0));try{thrown(0,1)}catch(e){console.log("caught",e)}try{thrown(0,0)}catch(e){console.log("caught",e)}console.log(voided(0,1),voided(0,0));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function f(){return console.log("f"),1}function g(){return console.log("g"),2}function picked(n,c){return c?(f(),g()):0}function chained(n,c,d){return c?(f(),g()):d?(g(),f()):(f(),3)}function thrown(n,c){throw c?(f(),g()):(g(),4)}function voided(n,c){return c?void(f(),g()):0}console.log(picked(0,1),picked(0,0)),console.log(chained(0,1,0),chained(0,0,1),chained(0,0,0));try{thrown(0,1)}catch(e){console.log("caught",e)}try{thrown(0,0)}catch(e){console.log("caught",e)}console.log(voided(0,1),voided(0,0));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(){return console.log("f"),1}function g(){return console.log("g"),2}function picked(n,c){return c?(f(),g()):0}function chained(n,c,d){return c?(f(),g()):d?(g(),f()):(f(),3)}function thrown(n,c){throw c?(f(),g()):(g(),4)}function voided(n,c){return c?void(f(),g()):0}console.log(picked(0,1),picked(0,0)),console.log(chained(0,1,0),chained(0,0,1),chained(0,0,0));try{thrown(0,1)}catch(e){console.log("caught",e)}try{thrown(0,0)}catch(e){console.log("caught",e)}console.log(voided(0,1),voided(0,0));
```

## prints {"mode":"copy"}: code

```
function f() {
	console.log("f");
	return 1;
}
function g() {
	console.log("g");
	return 2;
}
function picked(n, c) {
	if (c) return (n = (f(), g()));
	return 0;
}
function chained(n, c, d) {
	if (c) return (n = (f(), g()));
	if (d) return (n = (g(), f()));
	return (n = (f(), 3));
}
function thrown(n, c) {
	if (c) throw (n = (f(), g()));
	throw (n = (g(), 4));
}
function voided(n, c) {
	if (c) return void (n = (f(), g()));
	return 0;
}
console.log(picked(0, 1), picked(0, 0));
console.log(chained(0, 1, 0), chained(0, 0, 1), chained(0, 0, 0));
try {
	thrown(0, 1);
} catch (e) {
	console.log("caught", e);
}
try {
	thrown(0, 0);
} catch (e) {
	console.log("caught", e);
}
console.log(voided(0, 1), voided(0, 0));

```
