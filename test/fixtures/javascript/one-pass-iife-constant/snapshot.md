## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,24] ([24,25] )[25,26] {[27,28] name[29,32] .[32,33] name[33,37] ([37,38] string[38,41|39,40]="a" )[41,42] ;[42,43] return[44,50] num[51,52] ;[52,53] }[54,55] function[56,64] name[65,66] ([66,67] )[67,68] {[69,70] name[71,74] .[74,75] name[75,79] ([79,80] string[80,83|81,82]="b" )[83,84] ;[84,85] }[86,87] name[88,95] .[95,96] name[96,99] ([99,100] function[100,108] ([109,110] )[110,111] {[112,113] return[114,120] num[121,122] ;[122,123] }[124,125] ([125,126] name[126,127] ([127,128] )[128,129] ,[129,130] name[131,132] ([132,133] )[133,134] )[134,135] )[135,136] ;[136,137] name[138,145] .[145,146] name[146,149] ([149,150] ([150,151] ([151,152] )[152,153] =>[154,156] string[157,160|158,159]="x" )[160,161] ([161,162] name[162,163] ([163,164] )[164,165] )[165,166] )[166,167] ;[167,168] name[169,176] .[176,177] name[177,180] ([180,181] function[181,189] ([190,191] name[191,192] ,[192,193] name[194,195] )[195,196] {[197,198] return[199,205] true[206,210] ;[210,211] }[212,213] ([213,214] name[214,215] ([215,216] )[216,217] ,[217,218] name[219,220] ([220,221] )[221,222] )[222,223] )[223,224] ;[224,225] var[226,229] name[230,231] =[232,233] ([234,235] ([235,236] )[236,237] =>[238,240] null[241,245] )[245,246] ([246,247] name[247,248] ([248,249] )[249,250] )[250,251] ;[251,252] name[253,260] .[260,261] name[261,264] ([264,265] name[265,266] ,[266,267] name[268,271] .[271,272] name[272,276] ([276,277] )[277,278] )[278,279] ;[279,280] name[281,288] .[288,289] name[289,292] ([292,293] function[293,301] ([302,303] name[303,304] )[304,305] {[306,307] return[308,314] name[315,316] ;[316,317] }[318,319] ([319,320] name[320,321] ([321,322] )[322,323] )[323,324] )[324,325] ;[325,326] name[327,334] .[334,335] name[335,338] ([338,339] function[339,347] ([348,349] )[349,350] {[351,352] return[353,359] num[360,361] ;[361,362] }[363,364] ([364,365] ...[365,368] [[368,369] name[369,370] ([370,371] )[371,372] ][372,373] )[373,374] )[374,375] ;[375,376] name[377,384] .[384,385] name[385,388] ([388,389] ([389,390] name[390,395] ([396,397] )[397,398] =>[399,401] num[402,403] )[403,404] ([404,405] name[405,406] ([406,407] )[407,408] )[408,409] instanceof[410,420] name[421,428] )[428,429] ;[429,430] name[431,438] .[438,439] name[439,442] ([442,443] function[443,451] ([452,453] )[453,454] {[455,456] return[457,463] name[464,473] .[473,474] name[474,480] ;[480,481] }[482,483] ([483,484] name[484,485] ([485,486] )[486,487] ,[487,488] name[489,490] ([490,491] )[491,492] )[492,493] )[493,494] ;[494,495] name[496,503] .[503,504] name[504,507] ([507,508] ([508,509] name[509,510] ([510,511] )[511,512] ,[512,513] ([514,515] ([515,516] )[516,517] =>[518,520] num[521,522] )[522,523] ([523,524] name[524,525] ([525,526] )[526,527] )[527,528] )[528,529] ,[529,530] name[531,534] .[534,535] name[535,541] )[541,542] ;[542,543] var[544,547] name[548,549] =[550,551] ([552,553] ([553,554] ([554,555] name[555,556] )[556,557] =>[558,560] num[561,562] )[562,563] ([563,564] name[564,565] ([565,566] )[566,567] )[567,568] ,[568,569] name[570,571] ([571,572] )[572,573] )[573,574] ;[574,575] name[576,583] .[583,584] name[584,587] ([587,588] name[588,589] )[589,590] ;[590,591] comment[592,652|594,652|592,594]// name[653,660] .[660,661] name[661,664] ([664,665] ([665,666] function[666,674] ([675,676] name[676,677] ,[677,678] name[679,680] )[680,681] {[682,683] return[684,690] num[691,692] ;[692,693] }[694,695] )[695,696] ([696,697] name[697,700] .[700,701] name[701,705] ([705,706] string[706,712|707,711]="kept" )[712,713] ,[713,714] num[715,716] )[716,717] )[717,718] ;[718,719] name[720,727] .[727,728] name[728,731] ([731,732] ([732,733] function[733,741] ([742,743] name[743,744] )[744,745] {[746,747] return[748,754] num[755,756] ;[756,757] }[758,759] )[759,760] ([760,761] ([761,762] num[762,763] ,[763,764] name[765,768] .[768,769] name[769,773] ([773,774] string[774,784|775,783]="sequence" )[784,785] )[785,786] )[786,787] )[787,788] ;[788,789] end=790
```

## parses: tree

```
Program[0,790] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,55]
    id: Identifier[23,24] name="a"
    body: BlockStatement[27,55]
      body[0]: ExpressionStatement[29,43]
        expression: CallExpression[29,42]
          callee: MemberExpression[29,37]
            object: Identifier[29,32] name="log"
            property: Identifier[33,37] name="push"
          arguments: Literal[38,41] value="a" raw="\"a\""
      body[1]: ReturnStatement[44,53]
        argument: Literal[51,52] value=1 raw="1"
  body[2]: FunctionDeclaration[56,87]
    id: Identifier[65,66] name="b"
    body: BlockStatement[69,87]
      body: ExpressionStatement[71,85]
        expression: CallExpression[71,84]
          callee: MemberExpression[71,79]
            object: Identifier[71,74] name="log"
            property: Identifier[75,79] name="push"
          arguments: Literal[80,83] value="b" raw="\"b\""
  body[3]: ExpressionStatement[88,137]
    expression: CallExpression[88,136]
      callee: MemberExpression[88,99]
        object: Identifier[88,95] name="console"
        property: Identifier[96,99] name="log"
      arguments: CallExpression[100,135]
        callee: FunctionExpression[100,125]
          body: BlockStatement[112,125]
            body: ReturnStatement[114,123]
              argument: Literal[121,122] value=6 raw="6"
        arguments[0]: CallExpression[126,129]
          callee: Identifier[126,127] name="a"
        arguments[1]: CallExpression[131,134]
          callee: Identifier[131,132] name="b"
  body[4]: ExpressionStatement[138,168]
    expression: CallExpression[138,167]
      callee: MemberExpression[138,149]
        object: Identifier[138,145] name="console"
        property: Identifier[146,149] name="log"
      arguments: CallExpression[150,166]
        callee: ArrowFunctionExpression[151,160] expression
          body: Literal[157,160] value="x" raw="\"x\""
        arguments: CallExpression[162,165]
          callee: Identifier[162,163] name="a"
  body[5]: ExpressionStatement[169,225]
    expression: CallExpression[169,224]
      callee: MemberExpression[169,180]
        object: Identifier[169,176] name="console"
        property: Identifier[177,180] name="log"
      arguments: CallExpression[181,223]
        callee: FunctionExpression[181,213]
          params[0]: Identifier[191,192] name="x"
          params[1]: Identifier[194,195] name="y"
          body: BlockStatement[197,213]
            body: ReturnStatement[199,211]
              argument: Literal[206,210] value=true raw="true"
        arguments[0]: CallExpression[214,217]
          callee: Identifier[214,215] name="a"
        arguments[1]: CallExpression[219,222]
          callee: Identifier[219,220] name="b"
  body[6]: VariableDeclaration[226,252] kind="var"
    declarations: VariableDeclarator[230,251]
      id: Identifier[230,231] name="r"
      init: CallExpression[234,251]
        callee: ArrowFunctionExpression[235,245] expression
          body: Literal[241,245] raw="null"
        arguments: CallExpression[247,250]
          callee: Identifier[247,248] name="b"
  body[7]: ExpressionStatement[253,280]
    expression: CallExpression[253,279]
      callee: MemberExpression[253,264]
        object: Identifier[253,260] name="console"
        property: Identifier[261,264] name="log"
      arguments[0]: Identifier[265,266] name="r"
      arguments[1]: CallExpression[268,278]
        callee: MemberExpression[268,276]
          object: Identifier[268,271] name="log"
          property: Identifier[272,276] name="join"
  body[8]: ExpressionStatement[281,326]
    expression: CallExpression[281,325]
      callee: MemberExpression[281,292]
        object: Identifier[281,288] name="console"
        property: Identifier[289,292] name="log"
      arguments: CallExpression[293,324]
        callee: FunctionExpression[293,319]
          params: Identifier[303,304] name="x"
          body: BlockStatement[306,319]
            body: ReturnStatement[308,317]
              argument: Identifier[315,316] name="x"
        arguments: CallExpression[320,323]
          callee: Identifier[320,321] name="a"
  body[9]: ExpressionStatement[327,376]
    expression: CallExpression[327,375]
      callee: MemberExpression[327,338]
        object: Identifier[327,334] name="console"
        property: Identifier[335,338] name="log"
      arguments: CallExpression[339,374]
        callee: FunctionExpression[339,364]
          body: BlockStatement[351,364]
            body: ReturnStatement[353,362]
              argument: Literal[360,361] value=6 raw="6"
        arguments: SpreadElement[365,373]
          argument: ArrayExpression[368,373]
            elements: CallExpression[369,372]
              callee: Identifier[369,370] name="a"
  body[10]: ExpressionStatement[377,430]
    expression: CallExpression[377,429]
      callee: MemberExpression[377,388]
        object: Identifier[377,384] name="console"
        property: Identifier[385,388] name="log"
      arguments: BinaryExpression[389,428] operator="instanceof"
        left: CallExpression[389,409]
          callee: ArrowFunctionExpression[390,403] expression async
            body: Literal[402,403] value=1 raw="1"
          arguments: CallExpression[405,408]
            callee: Identifier[405,406] name="a"
        right: Identifier[421,428] name="Promise"
  body[11]: ExpressionStatement[431,495]
    expression: CallExpression[431,494]
      callee: MemberExpression[431,442]
        object: Identifier[431,438] name="console"
        property: Identifier[439,442] name="log"
      arguments: CallExpression[443,493]
        callee: FunctionExpression[443,483]
          body: BlockStatement[455,483]
            body: ReturnStatement[457,481]
              argument: MemberExpression[464,480]
                object: Identifier[464,473] name="arguments"
                property: Identifier[474,480] name="length"
        arguments[0]: CallExpression[484,487]
          callee: Identifier[484,485] name="a"
        arguments[1]: CallExpression[489,492]
          callee: Identifier[489,490] name="b"
  body[12]: ExpressionStatement[496,543]
    expression: CallExpression[496,542]
      callee: MemberExpression[496,507]
        object: Identifier[496,503] name="console"
        property: Identifier[504,507] name="log"
      arguments[0]: SequenceExpression[509,528]
        expressions[0]: CallExpression[509,512]
          callee: Identifier[509,510] name="b"
        expressions[1]: CallExpression[514,528]
          callee: ArrowFunctionExpression[515,522] expression
            body: Literal[521,522] value=7 raw="7"
          arguments: CallExpression[524,527]
            callee: Identifier[524,525] name="a"
      arguments[1]: MemberExpression[531,541]
        object: Identifier[531,534] name="log"
        property: Identifier[535,541] name="length"
  body[13]: VariableDeclaration[544,575] kind="var"
    declarations: VariableDeclarator[548,574]
      id: Identifier[548,549] name="s"
      init: SequenceExpression[553,573]
        expressions[0]: CallExpression[553,568]
          callee: ArrowFunctionExpression[554,562] expression
            params: Identifier[555,556] name="x"
            body: Literal[561,562] value=8 raw="8"
          arguments: CallExpression[564,567]
            callee: Identifier[564,565] name="a"
        expressions[1]: CallExpression[570,573]
          callee: Identifier[570,571] name="b"
  body[14]: ExpressionStatement[576,591]
    expression: CallExpression[576,590]
      callee: MemberExpression[576,587]
        object: Identifier[576,583] name="console"
        property: Identifier[584,587] name="log"
      arguments: Identifier[588,589] name="s"
  body[15]: ExpressionStatement[653,719]
    expression: CallExpression[653,718]
      callee: MemberExpression[653,664]
        object: Identifier[653,660] name="console"
        property: Identifier[661,664] name="log"
      arguments: CallExpression[665,717]
        callee: FunctionExpression[666,695]
          params[0]: Identifier[676,677] name="a"
          params[1]: Identifier[679,680] name="b"
          body: BlockStatement[682,695]
            body: ReturnStatement[684,693]
              argument: Literal[691,692] value=7 raw="7"
        arguments[0]: CallExpression[697,713]
          callee: MemberExpression[697,705]
            object: Identifier[697,700] name="log"
            property: Identifier[701,705] name="push"
          arguments: Literal[706,712] value="kept" raw="\"kept\""
        arguments[1]: Literal[715,716] value=3 raw="3"
  body[16]: ExpressionStatement[720,789]
    expression: CallExpression[720,788]
      callee: MemberExpression[720,731]
        object: Identifier[720,727] name="console"
        property: Identifier[728,731] name="log"
      arguments: CallExpression[732,787]
        callee: FunctionExpression[733,759]
          params: Identifier[743,744] name="a"
          body: BlockStatement[746,759]
            body: ReturnStatement[748,757]
              argument: Literal[755,756] value=8 raw="8"
        arguments: SequenceExpression[762,785]
          expressions[0]: Literal[762,763] value=1 raw="1"
          expressions[1]: CallExpression[765,785]
            callee: MemberExpression[765,773]
              object: Identifier[765,768] name="log"
              property: Identifier[769,773] name="push"
            arguments: Literal[774,784] value="sequence" raw="\"sequence\""
```

## prints {"mode":"beautify"}: code

```
var log = [];
function a() {
  log.push("a");
  return 1;
}
function b() {
  log.push("b");
}
console.log(
  function() {
    return 6;
  }(a(), b())
);
console.log((() => "x")(a()));
console.log(
  function(x, y) {
    return true;
  }(a(), b())
);
var r = (() => null)(b());
console.log(r, log.join());
console.log(
  function(x) {
    return x;
  }(a())
);
console.log(
  function() {
    return 6;
  }(...[a()])
);
console.log((async () => 1)(a()) instanceof Promise);
console.log(
  function() {
    return arguments.length;
  }(a(), b())
);
console.log((b(), (() => 7)(a())), log.length);
var s = ((x => 8)(a()), b());
console.log(s);
console.log(
  function(a, b) {
    return 7;
  }(log.push("kept"), 3)
);
console.log(
  function(a) {
    return 8;
  }((1, log.push("sequence")))
);
```

## prints {"mode":"minify"}: code

```
var log=[];function a(){log.push("a");return 1}function b(){log.push("b")}console.log(function(){return 6}(a(),b()));console.log((()=>"x")(a()));console.log(function(x,y){return true}(a(),b()));var r=(()=>null)(b());console.log(r,log.join());console.log(function(x){return x}(a()));console.log(function(){return 6}(...[a()]));console.log((async()=>1)(a())instanceof Promise);console.log(function(){return arguments.length}(a(),b()));console.log((b(),(()=>7)(a())),log.length);var s=((x=>8)(a()),b());console.log(s);console.log(function(a,b){return 7}(log.push("kept"),3));console.log(function(a){return 8}((1,log.push("sequence"))));
```

## prints {"mode":"minify","compress":{"toplevel":true,"passes":2},"mangle":{"toplevel":true}}: code

```
var o=[];function n(){return o.push("a"),1}function l(){o.push("b")}console.log((n(),l(),6)),console.log((n(),"x")),console.log((n(),l(),!0));var e=(l(),null);console.log(e,o.join()),console.log(n()),console.log(function(){return 6}(n())),console.log((async()=>1)(n())instanceof Promise),console.log(function(){return arguments.length}(n(),l())),console.log((l(),n(),7),o.length);var u=(n(),l());console.log(u),console.log((o.push("kept"),7)),console.log(function(){return 8}(o.push("sequence")));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function a(){return log.push("a"),1}function b(){log.push("b")}console.log((a(),b(),6)),console.log((a(),"x")),console.log((a(),b(),!0));var r=(b(),null);console.log(r,log.join()),console.log(a()),console.log(function(){return 6}(a())),console.log((async()=>1)(a())instanceof Promise),console.log(function(){return arguments.length}(a(),b())),console.log((b(),a(),7),log.length);var s=(a(),b());console.log(s),console.log((log.push("kept"),7)),console.log(function(){return 8}(log.push("sequence")));
```

## prints {"mode":"minify","compress":{"toplevel":true,"inline":false},"mangle":false}: code

```
var log=[];function a(){return log.push("a"),1}function b(){log.push("b")}console.log(function(){return 6}(a(),b())),console.log((()=>"x")(a())),console.log(function(){return!0}(a(),b()));var r=(()=>null)(b());console.log(r,log.join()),console.log(a()),console.log(function(){return 6}(a())),console.log((async()=>1)(a())instanceof Promise),console.log(function(){return arguments.length}(a(),b())),console.log((b(),(()=>7)(a())),log.length);var s=(a(),b());console.log(s),console.log(function(){return 7}(log.push("kept"))),console.log(function(){return 8}(log.push("sequence")));
```

## prints {"mode":"copy"}: code

```
var log = [];
function a() { log.push("a"); return 1; }
function b() { log.push("b"); }
console.log(function () { return 6; }(a(), b()));
console.log((() => "x")(a()));
console.log(function (x, y) { return true; }(a(), b()));
var r = (() => null)(b());
console.log(r, log.join());
console.log(function (x) { return x; }(a()));
console.log(function () { return 6; }(...[a()]));
console.log((async () => 1)(a()) instanceof Promise);
console.log(function () { return arguments.length; }(a(), b()));
console.log((b(), (() => 7)(a())), log.length);
var s = (((x) => 8)(a()), b());
console.log(s);
// A pure argument goes; a sequence argument keeps the call.
console.log((function (a, b) { return 7; })(log.push("kept"), 3));
console.log((function (a) { return 8; })((1, log.push("sequence"))));

```
