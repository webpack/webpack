## tokenizes: tokens

```
comment[0,79|2,79|0,2]// var[80,83] name[84,88] =[89,90] [[91,92] ][92,93] ;[93,94] var[95,98] name[99,100] =[101,102] num[103,104] ;[104,105] for[106,109] ([110,111] ;[111,112] ;[112,113] )[113,114] if[115,117] ([118,119] name[119,120] ++/--[120,122] </>/<=/>=[123,124] num[125,126] )[126,127] num[128,129] ;[129,130] else[131,135] break[136,141] ;[141,142] name[143,150] .[150,151] name[151,154] ([154,155] name[155,156] )[156,157] ;[157,158] comment[159,201|161,201|159,161]// name[202,203] =[204,205] num[206,207] ;[207,208] for[209,212] ([213,214] ;[214,215] ;[215,216] )[216,217] if[218,220] ([221,222] name[222,223] ++/--[223,225] </>/<=/>=[226,227] num[228,229] )[229,230] name[231,235] .[235,236] name[236,240] ([240,241] name[241,242] )[242,243] ;[243,244] else[245,249] break[250,255] ;[255,256] name[257,264] .[264,265] name[265,268] ([268,269] name[269,273] .[273,274] name[274,278] ([278,279] )[279,280] )[280,281] ;[281,282] comment[283,363|285,363|283,285]// for[364,367] ([368,369] name[369,374] ([375,376] )[376,377] =>[378,380] num[381,382] ;[382,383] ;[384,385] )[386,387] break[388,393] ;[393,394] for[395,398] ([399,400] num[400,401] ;[401,402] name[403,407] .[407,408] name[408,412] ([412,413] string[413,419|414,418]="test" )[419,420] ;[420,421] )[422,423] break[424,429] ;[429,430] if[431,433] ([434,435] name[435,436] )[436,437] for[438,441] ([442,443] num[443,444] ;[444,445] ;[446,447] )[448,449] break[450,455] ;[455,456] for[457,460] ([461,462] name[462,463] =[464,465] num[466,467] ;[467,468] name[469,473] .[473,474] name[474,478] ([478,479] string[479,485|480,484]="init" )[485,486] ;[486,487] )[488,489] break[490,495] ;[495,496] name[497,504] .[504,505] name[505,508] ([508,509] name[509,510] ,[510,511] name[512,516] .[516,517] name[517,521] ([521,522] )[522,523] )[523,524] ;[524,525] comment[526,601|528,601|526,528]// [[602,603] num[603,604] ][604,605] .[605,606] name[606,612] ([612,613] num[613,614] )[614,615] ;[615,616] [[617,618] num[618,619] ][619,620] .[620,621] name[621,627] ([627,628] [[628,629] num[629,630] ][630,631] ,[631,632] num[633,634] )[634,635] .[635,636] name[636,642] ([642,643] num[643,644] )[644,645] ;[645,646] name[647,653] ([653,654] num[654,656]=3n )[656,657] ;[657,658] name[659,666] .[666,667] name[667,670] ([670,671] [[671,672] num[672,673] ][673,674] .[674,675] name[675,681] ([681,682] num[682,683] )[683,684] .[684,685] name[685,691] ,[691,692] typeof[693,699] name[700,706] ([706,707] num[707,709]=3n )[709,710] )[710,711] ;[711,712] comment[713,757|715,757|713,715]// [[758,759] name[759,763] .[763,764] name[764,768] ([768,769] string[769,778|770,777]="element" )[778,779] ][779,780] .[780,781] name[781,787] ([787,788] num[788,789] )[789,790] ;[790,791] [[792,793] num[793,794] ][794,795] .[795,796] name[796,802] ([802,803] [[803,804] name[804,808] .[808,809] name[809,813] ([813,814] string[814,824|815,823]="argument" )[824,825] ][825,826] )[826,827] ;[827,828] [[829,830] num[830,831] ][831,832] .[832,833] name[833,839] ([839,840] name[840,844] )[844,845] ;[845,846] name[847,854] .[854,855] name[855,858] ([858,859] name[859,863] .[863,864] name[864,868] ([868,869] )[869,870] )[870,871] ;[871,872] end=873
```

## parses: tree

```
Program[0,873] sourceType="module"
  body[0]: VariableDeclaration[80,94] kind="var"
    declarations: VariableDeclarator[84,93]
      id: Identifier[84,88] name="seen"
      init: ArrayExpression[91,93]
  body[1]: VariableDeclaration[95,105] kind="var"
    declarations: VariableDeclarator[99,104]
      id: Identifier[99,100] name="n"
      init: Literal[103,104] value=0 raw="0"
  body[2]: ForStatement[106,142]
    body: IfStatement[115,142]
      test: BinaryExpression[119,126] operator="<"
        left: UpdateExpression[119,122] operator="++"
          argument: Identifier[119,120] name="n"
        right: Literal[125,126] value=3 raw="3"
      consequent: ExpressionStatement[128,130]
        expression: Literal[128,129] value=1 raw="1"
      alternate: BreakStatement[136,142]
  body[3]: ExpressionStatement[143,158]
    expression: CallExpression[143,157]
      callee: MemberExpression[143,154]
        object: Identifier[143,150] name="console"
        property: Identifier[151,154] name="log"
      arguments: Identifier[155,156] name="n"
  body[4]: ExpressionStatement[202,208]
    expression: AssignmentExpression[202,207] operator="="
      left: Identifier[202,203] name="n"
      right: Literal[206,207] value=0 raw="0"
  body[5]: ForStatement[209,256]
    body: IfStatement[218,256]
      test: BinaryExpression[222,229] operator="<"
        left: UpdateExpression[222,225] operator="++"
          argument: Identifier[222,223] name="n"
        right: Literal[228,229] value=2 raw="2"
      consequent: ExpressionStatement[231,244]
        expression: CallExpression[231,243]
          callee: MemberExpression[231,240]
            object: Identifier[231,235] name="seen"
            property: Identifier[236,240] name="push"
          arguments: Identifier[241,242] name="n"
      alternate: BreakStatement[250,256]
  body[6]: ExpressionStatement[257,282]
    expression: CallExpression[257,281]
      callee: MemberExpression[257,268]
        object: Identifier[257,264] name="console"
        property: Identifier[265,268] name="log"
      arguments: CallExpression[269,280]
        callee: MemberExpression[269,278]
          object: Identifier[269,273] name="seen"
          property: Identifier[274,278] name="join"
  body[7]: ForStatement[364,394]
    init: ArrowFunctionExpression[369,382] expression async
      body: Literal[381,382] value=1 raw="1"
    body: BreakStatement[388,394]
  body[8]: ForStatement[395,430]
    init: Literal[400,401] value=1 raw="1"
    test: CallExpression[403,420]
      callee: MemberExpression[403,412]
        object: Identifier[403,407] name="seen"
        property: Identifier[408,412] name="push"
      arguments: Literal[413,419] value="test" raw="\"test\""
    body: BreakStatement[424,430]
  body[9]: IfStatement[431,456]
    test: Identifier[435,436] name="n"
    consequent: ForStatement[438,456]
      init: Literal[443,444] value=1 raw="1"
      body: BreakStatement[450,456]
  body[10]: ForStatement[457,496]
    init: AssignmentExpression[462,467] operator="="
      left: Identifier[462,463] name="n"
      right: Literal[466,467] value=5 raw="5"
    test: CallExpression[469,486]
      callee: MemberExpression[469,478]
        object: Identifier[469,473] name="seen"
        property: Identifier[474,478] name="push"
      arguments: Literal[479,485] value="init" raw="\"init\""
    body: BreakStatement[490,496]
  body[11]: ExpressionStatement[497,525]
    expression: CallExpression[497,524]
      callee: MemberExpression[497,508]
        object: Identifier[497,504] name="console"
        property: Identifier[505,508] name="log"
      arguments[0]: Identifier[509,510] name="n"
      arguments[1]: CallExpression[512,523]
        callee: MemberExpression[512,521]
          object: Identifier[512,516] name="seen"
          property: Identifier[517,521] name="join"
  body[12]: ExpressionStatement[602,616]
    expression: CallExpression[602,615]
      callee: MemberExpression[602,612]
        object: ArrayExpression[602,605]
          elements: Literal[603,604] value=1 raw="1"
        property: Identifier[606,612] name="concat"
      arguments: Literal[613,614] value=2 raw="2"
  body[13]: ExpressionStatement[617,646]
    expression: CallExpression[617,645]
      callee: MemberExpression[617,642]
        object: CallExpression[617,635]
          callee: MemberExpression[617,627]
            object: ArrayExpression[617,620]
              elements: Literal[618,619] value=1 raw="1"
            property: Identifier[621,627] name="concat"
          arguments[0]: ArrayExpression[628,631]
            elements: Literal[629,630] value=2 raw="2"
          arguments[1]: Literal[633,634] value=3 raw="3"
        property: Identifier[636,642] name="concat"
      arguments: Literal[643,644] value=4 raw="4"
  body[14]: ExpressionStatement[647,658]
    expression: CallExpression[647,657]
      callee: Identifier[647,653] name="BigInt"
      arguments: Literal[654,656] value=3n raw="3n"
  body[15]: ExpressionStatement[659,712]
    expression: CallExpression[659,711]
      callee: MemberExpression[659,670]
        object: Identifier[659,666] name="console"
        property: Identifier[667,670] name="log"
      arguments[0]: MemberExpression[671,691]
        object: CallExpression[671,684]
          callee: MemberExpression[671,681]
            object: ArrayExpression[671,674]
              elements: Literal[672,673] value=1 raw="1"
            property: Identifier[675,681] name="concat"
          arguments: Literal[682,683] value=2 raw="2"
        property: Identifier[685,691] name="length"
      arguments[1]: UnaryExpression[693,710] prefix operator="typeof"
        argument: CallExpression[700,710]
          callee: Identifier[700,706] name="BigInt"
          arguments: Literal[707,709] value=3n raw="3n"
  body[16]: ExpressionStatement[758,791]
    expression: CallExpression[758,790]
      callee: MemberExpression[758,787]
        object: ArrayExpression[758,780]
          elements: CallExpression[759,779]
            callee: MemberExpression[759,768]
              object: Identifier[759,763] name="seen"
              property: Identifier[764,768] name="push"
            arguments: Literal[769,778] value="element" raw="\"element\""
        property: Identifier[781,787] name="concat"
      arguments: Literal[788,789] value=2 raw="2"
  body[17]: ExpressionStatement[792,828]
    expression: CallExpression[792,827]
      callee: MemberExpression[792,802]
        object: ArrayExpression[792,795]
          elements: Literal[793,794] value=1 raw="1"
        property: Identifier[796,802] name="concat"
      arguments: ArrayExpression[803,826]
        elements: CallExpression[804,825]
          callee: MemberExpression[804,813]
            object: Identifier[804,808] name="seen"
            property: Identifier[809,813] name="push"
          arguments: Literal[814,824] value="argument" raw="\"argument\""
  body[18]: ExpressionStatement[829,846]
    expression: CallExpression[829,845]
      callee: MemberExpression[829,839]
        object: ArrayExpression[829,832]
          elements: Literal[830,831] value=1 raw="1"
        property: Identifier[833,839] name="concat"
      arguments: Identifier[840,844] name="seen"
  body[19]: ExpressionStatement[847,872]
    expression: CallExpression[847,871]
      callee: MemberExpression[847,858]
        object: Identifier[847,854] name="console"
        property: Identifier[855,858] name="log"
      arguments: CallExpression[859,870]
        callee: MemberExpression[859,868]
          object: Identifier[859,863] name="seen"
          property: Identifier[864,868] name="join"
```

## prints {"mode":"beautify"}: code

```
var seen = [];
var n = 0;
for (;;) if (n++ < 3) 1; else break;
console.log(n);
n = 0;
for (;;) if (n++ < 2) seen.push(n); else break;
console.log(seen.join());
for (async () => 1; ;) break;
for (1; seen.push("test");) break;
if (n) for (1; ;) break;
for (n = 5; seen.push("init");) break;
console.log(n, seen.join());
[1].concat(2);
[1].concat([2], 3).concat(4);
BigInt(3n);
console.log([1].concat(2).length, typeof BigInt(3n));
[seen.push("element")].concat(2);
[1].concat([seen.push("argument")]);
[1].concat(seen);
console.log(seen.join());
```

## prints {"mode":"minify"}: code

```
var seen=[];var n=0;for(;;)if(n++<3)1;else break;console.log(n);n=0;for(;;)if(n++<2)seen.push(n);else break;console.log(seen.join());for(async()=>1;;)break;for(1;seen.push("test");)break;if(n)for(1;;)break;for(n=5;seen.push("init");)break;console.log(n,seen.join());[1].concat(2);[1].concat([2],3).concat(4);BigInt(3n);console.log([1].concat(2).length,typeof BigInt(3n));[seen.push("element")].concat(2);[1].concat([seen.push("argument")]);[1].concat(seen);console.log(seen.join());
```

## prints {"mode":"minify","compress":{"toplevel":true,"passes":2},"mangle":{"toplevel":true}}: code

```
for(var n=[],e=0;e++<3;);for(console.log(e),e=0;e++<2;)n.push(e);console.log(n.join()),n.push("test"),e=5,n.push("init"),console.log(e,n.join()),console.log(2,typeof 3n),[n.push("element"),2],[1,n.push("argument")],[1].concat(n),console.log(n.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
for(var seen=[],n=0;n++<3;);for(console.log(n),n=0;n++<2;)seen.push(n);console.log(seen.join()),seen.push("test"),n=5,seen.push("init"),console.log(n,seen.join()),console.log(2,typeof 3n),[seen.push("element"),2],[1,seen.push("argument")],[1].concat(seen),console.log(seen.join());
```

## prints {"mode":"minify","compress":{"toplevel":true,"inline":false},"mangle":false}: code

```
for(var seen=[],n=0;n++<3;);for(console.log(n),n=0;n++<2;)seen.push(n);console.log(seen.join()),seen.push("test"),n=5,seen.push("init"),console.log(n,seen.join()),console.log(2,typeof 3n),[seen.push("element"),2],[1,seen.push("argument")],[1].concat(seen),console.log(seen.join());
```

## prints {"mode":"copy"}: code

```
// The branch an `if(x)y;else break` leaves runs nothing: the loop's body goes.
var seen = [];
var n = 0;
for (;;) if (n++ < 3) 1;
else break;
console.log(n);
// A branch that may throw or write stays.
n = 0;
for (;;) if (n++ < 2) seen.push(n);
else break;
console.log(seen.join());
// A loop leaving at once runs its start and its test; one running nothing goes.
for (async () => 1; ; ) break;
for (1; seen.push("test"); ) break;
if (n) for (1; ; ) break;
for (n = 5; seen.push("init"); ) break;
console.log(n, seen.join());
// A `concat` joining literals and `BigInt` of a BigInt run nothing unread.
[1].concat(2);
[1].concat([2], 3).concat(4);
BigInt(3n);
console.log([1].concat(2).length, typeof BigInt(3n));
// What the elements or arguments run stays.
[seen.push("element")].concat(2);
[1].concat([seen.push("argument")]);
[1].concat(seen);
console.log(seen.join());

```
