## tokenizes: tokens

```
function[0,8] name[9,17] ([17,18] name[18,19] ,[19,20] name[21,22] ,[22,23] name[24,25] )[25,26] {[27,28] if[30,32] ([33,34] name[34,35] )[35,36] if[37,39] ([40,41] name[41,42] )[42,43] if[44,46] ([47,48] name[48,49] )[49,50] return[51,57] string[58,61|59,60]="c" ;[61,62] else[63,67] return[68,74] string[75,78|76,77]="d" ;[78,79] else[80,84] return[85,91] string[92,95|93,94]="b" ;[95,96] else[98,102] return[103,109] string[110,117|111,116]="outer" ;[117,118] }[119,120] name[121,128] .[128,129] name[129,132] ([132,133] name[133,141] ([141,142] num[142,143] ,[143,144] num[145,146] ,[146,147] num[148,149] )[149,150] ,[150,151] name[152,160] ([160,161] num[161,162] ,[162,163] num[164,165] ,[165,166] num[167,168] )[168,169] ,[169,170] name[171,179] ([179,180] num[180,181] ,[181,182] num[183,184] ,[184,185] num[186,187] )[187,188] ,[188,189] name[190,198] ([198,199] num[199,200] ,[200,201] num[202,203] ,[203,204] num[205,206] )[206,207] )[207,208] ;[208,209] function[211,219] name[220,227] ([227,228] name[228,229] ,[229,230] name[231,232] )[232,233] {[234,235] if[237,239] ([240,241] name[241,242] )[242,243] if[244,246] ([247,248] name[248,249] )[249,250] return[251,257] string[258,266|259,265]="return" ;[266,267] else[268,272] {[273,274] name[277,284] .[284,285] name[285,288] ([288,289] typeof[289,295] name[296,301] )[301,302] ;[302,303] name[306,309] name[310,315] =[316,317] num[318,319] ;[319,320] return[323,329] name[330,335] ;[335,336] }[338,339] return[341,347] string[348,353|349,352]="end" ;[353,354] }[355,356] try[357,360] {[361,362] name[363,370] .[370,371] name[371,374] ([374,375] name[375,382] ([382,383] num[383,384] ,[384,385] num[386,387] )[387,388] )[388,389] ;[389,390] }[391,392] catch[393,398] ([399,400] name[400,405] )[405,406] {[407,408] name[409,416] .[416,417] name[417,420] ([420,421] name[421,426] .[426,427] name[427,431] )[431,432] ;[432,433] }[434,435] name[436,443] .[443,444] name[444,447] ([447,448] name[448,455] ([455,456] num[456,457] ,[457,458] num[459,460] )[460,461] ,[461,462] name[463,470] ([470,471] num[471,472] ,[472,473] num[474,475] )[475,476] )[476,477] ;[477,478] function[480,488] name[489,502] ([502,503] name[503,504] ,[504,505] name[506,507] )[507,508] {[509,510] if[512,514] ([515,516] name[516,517] )[517,518] if[519,521] ([522,523] name[523,524] )[524,525] return[526,532] string[533,541|534,540]="return" ;[541,542] else[543,547] {[548,549] function[550,558] name[559,564] ([564,565] )[565,566] {[567,568] }[568,569] }[570,571] return[573,579] typeof[580,586] name[587,592] ;[592,593] }[594,595] name[596,603] .[603,604] name[604,607] ([607,608] name[608,621] ([621,622] num[622,623] ,[623,624] num[625,626] )[626,627] ,[627,628] name[629,642] ([642,643] num[643,644] ,[644,645] num[646,647] )[647,648] ,[648,649] name[650,663] ([663,664] num[664,665] ,[665,666] num[667,668] )[668,669] )[669,670] ;[670,671] function[673,681] name[682,686] ([686,687] )[687,688] {[689,690] var[692,695] name[696,699] =[700,701] [[702,703] ][703,704] ,[704,705] name[706,707] =[708,709] num[710,711] ;[711,712] while[714,719] ([720,721] name[721,722] ++/--[722,724] </>/<=/>=[725,726] num[727,728] )[728,729] if[730,732] ([733,734] true[734,738] )[738,739] if[740,742] ([743,744] name[744,745] </>/<=/>=[746,747] num[748,750] )[750,751] return[752,758] string[759,764|760,763]="bad" ;[764,765] else[766,770] name[771,774] .[774,775] name[775,779] ([779,780] name[780,781] )[781,782] ;[782,783] return[785,791] name[792,795] .[795,796] name[796,800] ([800,801] string[801,804|802,803]="|" )[804,805] ;[805,806] }[807,808] name[809,816] .[816,817] name[817,820] ([820,821] name[821,825] ([825,826] )[826,827] )[827,828] ;[828,829] function[831,839] name[840,849] ([849,850] name[850,851] ,[851,852] name[853,854] )[854,855] {[856,857] if[859,861] ([862,863] name[863,864] )[864,865] comment[866,879|868,877|866,868]/* if[880,882] ([883,884] name[884,885] )[885,886] return[887,893] string[894,902|895,901]="return" ;[902,903] else[904,908] comment[909,921|911,919|909,911]/* name[922,929] .[929,930] name[930,933] ([933,934] string[934,940|935,939]="else" )[940,941] ;[941,942] }[943,944] name[945,954] ([954,955] num[955,956] ,[956,957] num[958,959] )[959,960] ;[960,961] end=962
```

## parses: tree

```
Program[0,962] sourceType="module"
  body[0]: FunctionDeclaration[0,120]
    id: Identifier[9,17] name="dangling"
    params[0]: Identifier[18,19] name="a"
    params[1]: Identifier[21,22] name="b"
    params[2]: Identifier[24,25] name="c"
    body: BlockStatement[27,120]
      body: IfStatement[30,118]
        test: Identifier[34,35] name="a"
        consequent: IfStatement[37,96]
          test: Identifier[41,42] name="b"
          consequent: IfStatement[44,79]
            test: Identifier[48,49] name="c"
            consequent: ReturnStatement[51,62]
              argument: Literal[58,61] value="c" raw="\"c\""
            alternate: ReturnStatement[68,79]
              argument: Literal[75,78] value="d" raw="\"d\""
          alternate: ReturnStatement[85,96]
            argument: Literal[92,95] value="b" raw="\"b\""
        alternate: ReturnStatement[103,118]
          argument: Literal[110,117] value="outer" raw="\"outer\""
  body[1]: ExpressionStatement[121,209]
    expression: CallExpression[121,208]
      callee: MemberExpression[121,132]
        object: Identifier[121,128] name="console"
        property: Identifier[129,132] name="log"
      arguments[0]: CallExpression[133,150]
        callee: Identifier[133,141] name="dangling"
        arguments[0]: Literal[142,143] value=1 raw="1"
        arguments[1]: Literal[145,146] value=1 raw="1"
        arguments[2]: Literal[148,149] value=1 raw="1"
      arguments[1]: CallExpression[152,169]
        callee: Identifier[152,160] name="dangling"
        arguments[0]: Literal[161,162] value=1 raw="1"
        arguments[1]: Literal[164,165] value=1 raw="1"
        arguments[2]: Literal[167,168] value=0 raw="0"
      arguments[2]: CallExpression[171,188]
        callee: Identifier[171,179] name="dangling"
        arguments[0]: Literal[180,181] value=1 raw="1"
        arguments[1]: Literal[183,184] value=0 raw="0"
        arguments[2]: Literal[186,187] value=0 raw="0"
      arguments[3]: CallExpression[190,207]
        callee: Identifier[190,198] name="dangling"
        arguments[0]: Literal[199,200] value=0 raw="0"
        arguments[1]: Literal[202,203] value=0 raw="0"
        arguments[2]: Literal[205,206] value=0 raw="0"
  body[2]: FunctionDeclaration[211,356]
    id: Identifier[220,227] name="lexical"
    params[0]: Identifier[228,229] name="a"
    params[1]: Identifier[231,232] name="b"
    body: BlockStatement[234,356]
      body[0]: IfStatement[237,339]
        test: Identifier[241,242] name="a"
        consequent: IfStatement[244,339]
          test: Identifier[248,249] name="b"
          consequent: ReturnStatement[251,267]
            argument: Literal[258,266] value="return" raw="\"return\""
          alternate: BlockStatement[273,339]
            body[0]: ExpressionStatement[277,303]
              expression: CallExpression[277,302]
                callee: MemberExpression[277,288]
                  object: Identifier[277,284] name="console"
                  property: Identifier[285,288] name="log"
                arguments: UnaryExpression[289,301] prefix operator="typeof"
                  argument: Identifier[296,301] name="value"
            body[1]: VariableDeclaration[306,320] kind="let"
              declarations: VariableDeclarator[310,319]
                id: Identifier[310,315] name="value"
                init: Literal[318,319] value=2 raw="2"
            body[2]: ReturnStatement[323,336]
              argument: Identifier[330,335] name="value"
      body[1]: ReturnStatement[341,354]
        argument: Literal[348,353] value="end" raw="\"end\""
  body[3]: TryStatement[357,435]
    block: BlockStatement[361,392]
      body: ExpressionStatement[363,390]
        expression: CallExpression[363,389]
          callee: MemberExpression[363,374]
            object: Identifier[363,370] name="console"
            property: Identifier[371,374] name="log"
          arguments: CallExpression[375,388]
            callee: Identifier[375,382] name="lexical"
            arguments[0]: Literal[383,384] value=1 raw="1"
            arguments[1]: Literal[386,387] value=0 raw="0"
    handler: CatchClause[393,435]
      param: Identifier[400,405] name="error"
      body: BlockStatement[407,435]
        body: ExpressionStatement[409,433]
          expression: CallExpression[409,432]
            callee: MemberExpression[409,420]
              object: Identifier[409,416] name="console"
              property: Identifier[417,420] name="log"
            arguments: MemberExpression[421,431]
              object: Identifier[421,426] name="error"
              property: Identifier[427,431] name="name"
  body[4]: ExpressionStatement[436,478]
    expression: CallExpression[436,477]
      callee: MemberExpression[436,447]
        object: Identifier[436,443] name="console"
        property: Identifier[444,447] name="log"
      arguments[0]: CallExpression[448,461]
        callee: Identifier[448,455] name="lexical"
        arguments[0]: Literal[456,457] value=1 raw="1"
        arguments[1]: Literal[459,460] value=1 raw="1"
      arguments[1]: CallExpression[463,476]
        callee: Identifier[463,470] name="lexical"
        arguments[0]: Literal[471,472] value=0 raw="0"
        arguments[1]: Literal[474,475] value=0 raw="0"
  body[5]: FunctionDeclaration[480,595]
    id: Identifier[489,502] name="blockFunction"
    params[0]: Identifier[503,504] name="a"
    params[1]: Identifier[506,507] name="b"
    body: BlockStatement[509,595]
      body[0]: IfStatement[512,571]
        test: Identifier[516,517] name="a"
        consequent: IfStatement[519,571]
          test: Identifier[523,524] name="b"
          consequent: ReturnStatement[526,542]
            argument: Literal[533,541] value="return" raw="\"return\""
          alternate: BlockStatement[548,571]
            body: FunctionDeclaration[550,569]
              id: Identifier[559,564] name="inner"
              body: BlockStatement[567,569]
      body[1]: ReturnStatement[573,593]
        argument: UnaryExpression[580,592] prefix operator="typeof"
          argument: Identifier[587,592] name="inner"
  body[6]: ExpressionStatement[596,671]
    expression: CallExpression[596,670]
      callee: MemberExpression[596,607]
        object: Identifier[596,603] name="console"
        property: Identifier[604,607] name="log"
      arguments[0]: CallExpression[608,627]
        callee: Identifier[608,621] name="blockFunction"
        arguments[0]: Literal[622,623] value=1 raw="1"
        arguments[1]: Literal[625,626] value=0 raw="0"
      arguments[1]: CallExpression[629,648]
        callee: Identifier[629,642] name="blockFunction"
        arguments[0]: Literal[643,644] value=1 raw="1"
        arguments[1]: Literal[646,647] value=1 raw="1"
      arguments[2]: CallExpression[650,669]
        callee: Identifier[650,663] name="blockFunction"
        arguments[0]: Literal[664,665] value=0 raw="0"
        arguments[1]: Literal[667,668] value=0 raw="0"
  body[7]: FunctionDeclaration[673,808]
    id: Identifier[682,686] name="loop"
    body: BlockStatement[689,808]
      body[0]: VariableDeclaration[692,712] kind="var"
        declarations[0]: VariableDeclarator[696,704]
          id: Identifier[696,699] name="log"
          init: ArrayExpression[702,704]
        declarations[1]: VariableDeclarator[706,711]
          id: Identifier[706,707] name="n"
          init: Literal[710,711] value=0 raw="0"
      body[1]: WhileStatement[714,783]
        test: BinaryExpression[721,728] operator="<"
          left: UpdateExpression[721,724] operator="++"
            argument: Identifier[721,722] name="n"
          right: Literal[727,728] value=2 raw="2"
        body: IfStatement[730,783]
          test: Literal[734,738] value=true raw="true"
          consequent: IfStatement[740,783]
            test: BinaryExpression[744,750] operator=">"
              left: Identifier[744,745] name="n"
              right: Literal[748,750] value=10 raw="10"
            consequent: ReturnStatement[752,765]
              argument: Literal[759,764] value="bad" raw="\"bad\""
            alternate: ExpressionStatement[771,783]
              expression: CallExpression[771,782]
                callee: MemberExpression[771,779]
                  object: Identifier[771,774] name="log"
                  property: Identifier[775,779] name="push"
                arguments: Identifier[780,781] name="n"
      body[2]: ReturnStatement[785,806]
        argument: CallExpression[792,805]
          callee: MemberExpression[792,800]
            object: Identifier[792,795] name="log"
            property: Identifier[796,800] name="join"
          arguments: Literal[801,804] value="|" raw="\"|\""
  body[8]: ExpressionStatement[809,829]
    expression: CallExpression[809,828]
      callee: MemberExpression[809,820]
        object: Identifier[809,816] name="console"
        property: Identifier[817,820] name="log"
      arguments: CallExpression[821,827]
        callee: Identifier[821,825] name="loop"
  body[9]: FunctionDeclaration[831,944]
    id: Identifier[840,849] name="commented"
    params[0]: Identifier[850,851] name="a"
    params[1]: Identifier[853,854] name="b"
    body: BlockStatement[856,944]
      body: IfStatement[859,942]
        test: Identifier[863,864] name="a"
        consequent: IfStatement[880,942]
          test: Identifier[884,885] name="b"
          consequent: ReturnStatement[887,903]
            argument: Literal[894,902] value="return" raw="\"return\""
          alternate: ExpressionStatement[922,942]
            expression: CallExpression[922,941]
              callee: MemberExpression[922,933]
                object: Identifier[922,929] name="console"
                property: Identifier[930,933] name="log"
              arguments: Literal[934,940] value="else" raw="\"else\""
  body[10]: ExpressionStatement[945,961]
    expression: CallExpression[945,960]
      callee: Identifier[945,954] name="commented"
      arguments[0]: Literal[955,956] value=1 raw="1"
      arguments[1]: Literal[958,959] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
function dangling(a, b, c) {
  if (a) if (b) if (
    c
  ) return "c"; else return "d"; else return "b"; else return "outer";
}
console.log(
  dangling(1, 1, 1),
  dangling(1, 1, 0),
  dangling(1, 0, 0),
  dangling(0, 0, 0)
);

function lexical(a, b) {
  if (a) if (b) return "return"; else {
    console.log(typeof value);
    let value = 2;
    return value;
  }
  return "end";
}
try {
  console.log(lexical(1, 0));
} catch (error) {
  console.log(error.name);
}
console.log(lexical(1, 1), lexical(0, 0));

function blockFunction(a, b) {
  if (a) if (b) return "return"; else {
    function inner() {}
  }
  return typeof inner;
}
console.log(blockFunction(1, 0), blockFunction(1, 1), blockFunction(0, 0));

function loop() {
  var log = [], n = 0;
  while (n++ < 2) if (true) if (n > 10) return "bad"; else log.push(n);
  return log.join("|");
}
console.log(loop());

function commented(a, b) {
  if (a) if (b) return "return"; else console.log("else");
}
commented(1, 0);
```

## prints {"mode":"minify"}: code

```
function dangling(a,b,c){if(a)if(b)if(c)return"c";else return"d";else return"b";else return"outer"}console.log(dangling(1,1,1),dangling(1,1,0),dangling(1,0,0),dangling(0,0,0));function lexical(a,b){if(a)if(b)return"return";else{console.log(typeof value);let value=2;return value}return"end"}try{console.log(lexical(1,0))}catch(error){console.log(error.name)}console.log(lexical(1,1),lexical(0,0));function blockFunction(a,b){if(a)if(b)return"return";else{function inner(){}}return typeof inner}console.log(blockFunction(1,0),blockFunction(1,1),blockFunction(0,0));function loop(){var log=[],n=0;while(n++<2)if(true)if(n>10)return"bad";else log.push(n);return log.join("|")}console.log(loop());function commented(a,b){if(a)if(b)return"return";else console.log("else")}commented(1,0);
```

## prints {"mode":"minify","module":false,"ecma":2020,"compress":{},"mangle":false}: code

```
function dangling(a,b,c){return a?b?c?`c`:`d`:`b`:`outer`}console.log(dangling(1,1,1),dangling(1,1,0),dangling(1,0,0),dangling(0,0,0));function lexical(a,b){if(a)if(b)return`return`;else{console.log(typeof value);let value=2;return 2}return`end`}try{console.log(lexical(1,0))}catch(error){console.log(error.name)}console.log(lexical(1,1),lexical(0,0));function blockFunction(a,b){if(a)if(b)return`return`;else{function inner(){}}return typeof inner}console.log(blockFunction(1,0),blockFunction(1,1),blockFunction(0,0));function loop(){for(var log=[],n=0;n++<2;)if(n>10)return`bad`;else log.push(n);return log.join(`|`)}console.log(loop());function commented(a,b){if(a)/*! before */if(b)return`return`;else/*! after */console.log(`else`)}commented(1,0);
```

## prints {"mode":"minify","module":false,"ecma":2020,"compress":{},"mangle":true}: code

```
function dangling(n,e,o){return n?e?o?`c`:`d`:`b`:`outer`}console.log(dangling(1,1,1),dangling(1,1,0),dangling(1,0,0),dangling(0,0,0));function lexical(n,e){if(n)if(e)return`return`;else{console.log(typeof n);let n=2;return 2}return`end`}try{console.log(lexical(1,0))}catch(n){console.log(n.name)}console.log(lexical(1,1),lexical(0,0));function blockFunction(n,e){if(n)if(e)return`return`;else{function o(){}}return typeof o}console.log(blockFunction(1,0),blockFunction(1,1),blockFunction(0,0));function loop(){for(var n=[],e=0;e++<2;)if(e>10)return`bad`;else n.push(e);return n.join(`|`)}console.log(loop());function commented(n,e){if(n)/*! before */if(e)return`return`;else/*! after */console.log(`else`)}commented(1,0);
```

## prints {"mode":"minify","module":false,"ecma":2020,"compress":{"conditionals":false},"mangle":false}: code

```
function dangling(a,b,c){if(a)if(b)if(c)return`c`;else return`d`;else return`b`;return`outer`}console.log(dangling(1,1,1),dangling(1,1,0),dangling(1,0,0),dangling(0,0,0));function lexical(a,b){if(a)if(b)return`return`;else{console.log(typeof value);let value=2;return 2}return`end`}try{console.log(lexical(1,0))}catch(error){console.log(error.name)}console.log(lexical(1,1),lexical(0,0));function blockFunction(a,b){if(a)if(b)return`return`;else{function inner(){}}return typeof inner}console.log(blockFunction(1,0),blockFunction(1,1),blockFunction(0,0));function loop(){for(var log=[],n=0;n++<2;)if(n>10)return`bad`;else log.push(n);return log.join(`|`)}console.log(loop());function commented(a,b){if(a)/*! before */if(b)return`return`;else/*! after */console.log(`else`)}commented(1,0);
```

## prints {"mode":"copy"}: code

```
function dangling(a, b, c) {
	if (a) if (b) if (c) return "c"; else return "d"; else return "b";
	else return "outer";
}
console.log(dangling(1, 1, 1), dangling(1, 1, 0), dangling(1, 0, 0), dangling(0, 0, 0));

function lexical(a, b) {
	if (a) if (b) return "return"; else {
		console.log(typeof value);
		let value = 2;
		return value;
	}
	return "end";
}
try { console.log(lexical(1, 0)); } catch (error) { console.log(error.name); }
console.log(lexical(1, 1), lexical(0, 0));

function blockFunction(a, b) {
	if (a) if (b) return "return"; else { function inner() {} }
	return typeof inner;
}
console.log(blockFunction(1, 0), blockFunction(1, 1), blockFunction(0, 0));

function loop() {
	var log = [], n = 0;
	while (n++ < 2) if (true) if (n > 10) return "bad"; else log.push(n);
	return log.join("|");
}
console.log(loop());

function commented(a, b) {
	if (a) /*! before */ if (b) return "return"; else /*! after */ console.log("else");
}
commented(1, 0);

```
