## tokenizes: tokens

```
function[0,8] name[9,20] ([20,21] name[21,24] )[24,25] {[26,27] string[30,42|31,41]="use strict" ;[42,43] name[46,49] ([49,50] string[50,58|51,57]="strict" ,[58,59] this[60,64] ==/!=/===/!==[65,68] name[69,78] )[78,79] ;[79,80] function[83,91] name[92,97] ([97,98] )[98,99] {[100,101] return[102,108] this[109,113] ;[113,114] }[115,116] name[119,122] ([122,123] string[123,133|124,132]="receiver" ,[133,134] name[135,140] ([140,141] )[141,142] ==/!=/===/!==[143,146] name[147,156] )[156,157] ;[157,158] }[159,160] name[161,172] ([172,173] name[173,180] .[180,181] name[181,184] )[184,185] ;[185,186] name[187,198] ([198,199] name[199,206] .[206,207] name[207,210] )[210,211] ;[211,212] function[213,221] name[222,232] ([232,233] name[233,236] )[236,237] {[238,239] name[242,245] ([245,246] string[246,254|247,253]="before" ,[254,255] name[256,261] ([261,262] )[262,263] )[263,264] ;[264,265] function[268,276] name[277,282] ([282,283] )[283,284] {[285,286] return[287,293] num[294,295] ;[295,296] }[297,298] name[301,304] ([304,305] string[305,314|306,313]="between" ,[314,315] name[316,321] ([321,322] )[322,323] )[323,324] ;[324,325] function[328,336] name[337,342] ([342,343] )[343,344] {[345,346] return[347,353] num[354,355] ;[355,356] }[357,358] name[361,364] ([364,365] string[365,372|366,371]="after" ,[372,373] name[374,379] ([379,380] )[380,381] )[381,382] ;[382,383] }[384,385] name[386,396] ([396,397] name[397,404] .[404,405] name[405,408] )[408,409] ;[409,410] name[411,421] ([421,422] name[422,429] .[429,430] name[430,433] )[433,434] ;[434,435] function[436,444] name[445,454] ([454,455] name[455,458] )[458,459] {[460,461] name[464,467] ([467,468] string[468,475|469,474]="first" )[475,476] ;[476,477] name[480,483] name[484,489] =[490,491] num[492,493] ;[493,494] function[497,505] name[506,511] ([511,512] )[512,513] {[514,515] return[516,522] name[523,528] ;[528,529] }[530,531] name[534,537] ([537,538] string[538,544|539,543]="last" ,[544,545] name[546,551] ([551,552] )[552,553] )[553,554] ;[554,555] }[556,557] name[558,567] ([567,568] name[568,575] .[575,576] name[576,579] )[579,580] ;[580,581] name[582,591] ([591,592] name[592,599] .[599,600] name[600,603] )[603,604] ;[604,605] function[606,614] name[615,623] ([623,624] name[624,627] )[627,628] {[629,630] name[633,636] ([636,637] string[637,653|638,652]="before comment" )[653,654] ;[654,655] comment[658,682|660,680|658,660]/* function[685,693] name[694,699] ([699,700] )[700,701] {[702,703] return[704,710] num[711,712] ;[712,713] }[714,715] name[718,721] ([721,722] string[722,737|723,736]="after comment" ,[737,738] name[739,744] ([744,745] )[745,746] )[746,747] ;[747,748] }[749,750] name[751,759] ([759,760] name[760,767] .[767,768] name[768,771] )[771,772] ;[772,773] name[774,782] ([782,783] name[783,790] .[790,791] name[791,794] )[794,795] ;[795,796] function[797,805] name[806,820] ([820,821] name[821,824] )[824,825] {[826,827] name[830,833] ([833,834] string[834,852|835,851]="before generator" )[852,853] ;[853,854] function[857,865] *[865,866] name[867,872] ([872,873] )[873,874] {[875,876] name[877,882] num[883,884] ;[884,885] }[886,887] name[890,893] ([893,894] string[894,911|895,910]="after generator" ,[911,912] name[913,918] ([918,919] )[919,920] .[920,921] name[921,925] ([925,926] )[926,927] .[927,928] name[928,933] )[933,934] ;[934,935] }[936,937] name[938,952] ([952,953] name[953,960] .[960,961] name[961,964] )[964,965] ;[965,966] name[967,981] ([981,982] name[982,989] .[989,990] name[990,993] )[993,994] ;[994,995] end=996
```

## parses: tree

```
Program[0,996] sourceType="module"
  body[0]: FunctionDeclaration[0,160]
    id: Identifier[9,20] name="strictOwner"
    params: Identifier[21,24] name="log"
    body: BlockStatement[26,160]
      body[0]: ExpressionStatement[30,43] directive="use strict"
        expression: Literal[30,42] value="use strict" raw="\"use strict\""
      body[1]: ExpressionStatement[46,80]
        expression: CallExpression[46,79]
          callee: Identifier[46,49] name="log"
          arguments[0]: Literal[50,58] value="strict" raw="\"strict\""
          arguments[1]: BinaryExpression[60,78] operator="==="
            left: ThisExpression[60,64]
            right: Identifier[69,78] name="undefined"
      body[2]: FunctionDeclaration[83,116]
        id: Identifier[92,97] name="inner"
        body: BlockStatement[100,116]
          body: ReturnStatement[102,114]
            argument: ThisExpression[109,113]
      body[3]: ExpressionStatement[119,158]
        expression: CallExpression[119,157]
          callee: Identifier[119,122] name="log"
          arguments[0]: Literal[123,133] value="receiver" raw="\"receiver\""
          arguments[1]: BinaryExpression[135,156] operator="==="
            left: CallExpression[135,142]
              callee: Identifier[135,140] name="inner"
            right: Identifier[147,156] name="undefined"
  body[1]: ExpressionStatement[161,186]
    expression: CallExpression[161,185]
      callee: Identifier[161,172] name="strictOwner"
      arguments: MemberExpression[173,184]
        object: Identifier[173,180] name="console"
        property: Identifier[181,184] name="log"
  body[2]: ExpressionStatement[187,212]
    expression: CallExpression[187,211]
      callee: Identifier[187,198] name="strictOwner"
      arguments: MemberExpression[199,210]
        object: Identifier[199,206] name="console"
        property: Identifier[207,210] name="log"
  body[3]: FunctionDeclaration[213,385]
    id: Identifier[222,232] name="duplicates"
    params: Identifier[233,236] name="log"
    body: BlockStatement[238,385]
      body[0]: ExpressionStatement[242,265]
        expression: CallExpression[242,264]
          callee: Identifier[242,245] name="log"
          arguments[0]: Literal[246,254] value="before" raw="\"before\""
          arguments[1]: CallExpression[256,263]
            callee: Identifier[256,261] name="which"
      body[1]: FunctionDeclaration[268,298]
        id: Identifier[277,282] name="which"
        body: BlockStatement[285,298]
          body: ReturnStatement[287,296]
            argument: Literal[294,295] value=1 raw="1"
      body[2]: ExpressionStatement[301,325]
        expression: CallExpression[301,324]
          callee: Identifier[301,304] name="log"
          arguments[0]: Literal[305,314] value="between" raw="\"between\""
          arguments[1]: CallExpression[316,323]
            callee: Identifier[316,321] name="which"
      body[3]: FunctionDeclaration[328,358]
        id: Identifier[337,342] name="which"
        body: BlockStatement[345,358]
          body: ReturnStatement[347,356]
            argument: Literal[354,355] value=2 raw="2"
      body[4]: ExpressionStatement[361,383]
        expression: CallExpression[361,382]
          callee: Identifier[361,364] name="log"
          arguments[0]: Literal[365,372] value="after" raw="\"after\""
          arguments[1]: CallExpression[374,381]
            callee: Identifier[374,379] name="which"
  body[4]: ExpressionStatement[386,410]
    expression: CallExpression[386,409]
      callee: Identifier[386,396] name="duplicates"
      arguments: MemberExpression[397,408]
        object: Identifier[397,404] name="console"
        property: Identifier[405,408] name="log"
  body[5]: ExpressionStatement[411,435]
    expression: CallExpression[411,434]
      callee: Identifier[411,421] name="duplicates"
      arguments: MemberExpression[422,433]
        object: Identifier[422,429] name="console"
        property: Identifier[430,433] name="log"
  body[6]: FunctionDeclaration[436,557]
    id: Identifier[445,454] name="separated"
    params: Identifier[455,458] name="log"
    body: BlockStatement[460,557]
      body[0]: ExpressionStatement[464,477]
        expression: CallExpression[464,476]
          callee: Identifier[464,467] name="log"
          arguments: Literal[468,475] value="first" raw="\"first\""
      body[1]: VariableDeclaration[480,494] kind="let"
        declarations: VariableDeclarator[484,493]
          id: Identifier[484,489] name="value"
          init: Literal[492,493] value=1 raw="1"
      body[2]: FunctionDeclaration[497,531]
        id: Identifier[506,511] name="inner"
        body: BlockStatement[514,531]
          body: ReturnStatement[516,529]
            argument: Identifier[523,528] name="value"
      body[3]: ExpressionStatement[534,555]
        expression: CallExpression[534,554]
          callee: Identifier[534,537] name="log"
          arguments[0]: Literal[538,544] value="last" raw="\"last\""
          arguments[1]: CallExpression[546,553]
            callee: Identifier[546,551] name="inner"
  body[7]: ExpressionStatement[558,581]
    expression: CallExpression[558,580]
      callee: Identifier[558,567] name="separated"
      arguments: MemberExpression[568,579]
        object: Identifier[568,575] name="console"
        property: Identifier[576,579] name="log"
  body[8]: ExpressionStatement[582,605]
    expression: CallExpression[582,604]
      callee: Identifier[582,591] name="separated"
      arguments: MemberExpression[592,603]
        object: Identifier[592,599] name="console"
        property: Identifier[600,603] name="log"
  body[9]: FunctionDeclaration[606,750]
    id: Identifier[615,623] name="comments"
    params: Identifier[624,627] name="log"
    body: BlockStatement[629,750]
      body[0]: ExpressionStatement[633,655]
        expression: CallExpression[633,654]
          callee: Identifier[633,636] name="log"
          arguments: Literal[637,653] value="before comment" raw="\"before comment\""
      body[1]: FunctionDeclaration[685,715]
        id: Identifier[694,699] name="inner"
        body: BlockStatement[702,715]
          body: ReturnStatement[704,713]
            argument: Literal[711,712] value=3 raw="3"
      body[2]: ExpressionStatement[718,748]
        expression: CallExpression[718,747]
          callee: Identifier[718,721] name="log"
          arguments[0]: Literal[722,737] value="after comment" raw="\"after comment\""
          arguments[1]: CallExpression[739,746]
            callee: Identifier[739,744] name="inner"
  body[10]: ExpressionStatement[751,773]
    expression: CallExpression[751,772]
      callee: Identifier[751,759] name="comments"
      arguments: MemberExpression[760,771]
        object: Identifier[760,767] name="console"
        property: Identifier[768,771] name="log"
  body[11]: ExpressionStatement[774,796]
    expression: CallExpression[774,795]
      callee: Identifier[774,782] name="comments"
      arguments: MemberExpression[783,794]
        object: Identifier[783,790] name="console"
        property: Identifier[791,794] name="log"
  body[12]: FunctionDeclaration[797,937]
    id: Identifier[806,820] name="generatorOwner"
    params: Identifier[821,824] name="log"
    body: BlockStatement[826,937]
      body[0]: ExpressionStatement[830,854]
        expression: CallExpression[830,853]
          callee: Identifier[830,833] name="log"
          arguments: Literal[834,852] value="before generator" raw="\"before generator\""
      body[1]: FunctionDeclaration[857,887] generator
        id: Identifier[867,872] name="inner"
        body: BlockStatement[875,887]
          body: ExpressionStatement[877,885]
            expression: YieldExpression[877,884]
              argument: Literal[883,884] value=4 raw="4"
      body[2]: ExpressionStatement[890,935]
        expression: CallExpression[890,934]
          callee: Identifier[890,893] name="log"
          arguments[0]: Literal[894,911] value="after generator" raw="\"after generator\""
          arguments[1]: MemberExpression[913,933]
            object: CallExpression[913,927]
              callee: MemberExpression[913,925]
                object: CallExpression[913,920]
                  callee: Identifier[913,918] name="inner"
                property: Identifier[921,925] name="next"
            property: Identifier[928,933] name="value"
  body[13]: ExpressionStatement[938,966]
    expression: CallExpression[938,965]
      callee: Identifier[938,952] name="generatorOwner"
      arguments: MemberExpression[953,964]
        object: Identifier[953,960] name="console"
        property: Identifier[961,964] name="log"
  body[14]: ExpressionStatement[967,995]
    expression: CallExpression[967,994]
      callee: Identifier[967,981] name="generatorOwner"
      arguments: MemberExpression[982,993]
        object: Identifier[982,989] name="console"
        property: Identifier[990,993] name="log"
```

## prints {"mode":"beautify"}: code

```
function strictOwner(log) {
  "use strict";
  log("strict", this === undefined);
  function inner() {
    return this;
  }
  log("receiver", inner() === undefined);
}
strictOwner(console.log);
strictOwner(console.log);
function duplicates(log) {
  log("before", which());
  function which() {
    return 1;
  }
  log("between", which());
  function which() {
    return 2;
  }
  log("after", which());
}
duplicates(console.log);
duplicates(console.log);
function separated(log) {
  log("first");
  let value = 1;
  function inner() {
    return value;
  }
  log("last", inner());
}
separated(console.log);
separated(console.log);
function comments(log) {
  log("before comment");
  function inner() {
    return 3;
  }
  log("after comment", inner());
}
comments(console.log);
comments(console.log);
function generatorOwner(log) {
  log("before generator");
  function* inner() {
    yield 4;
  }
  log("after generator", inner().next().value);
}
generatorOwner(console.log);
generatorOwner(console.log);
```

## prints {"mode":"minify"}: code

```
function strictOwner(log){"use strict";log("strict",this===undefined);function inner(){return this}log("receiver",inner()===undefined)}strictOwner(console.log);strictOwner(console.log);function duplicates(log){log("before",which());function which(){return 1}log("between",which());function which(){return 2}log("after",which())}duplicates(console.log);duplicates(console.log);function separated(log){log("first");let value=1;function inner(){return value}log("last",inner())}separated(console.log);separated(console.log);function comments(log){log("before comment");function inner(){return 3}log("after comment",inner())}comments(console.log);comments(console.log);function generatorOwner(log){log("before generator");function*inner(){yield 4}log("after generator",inner().next().value)}generatorOwner(console.log);generatorOwner(console.log);
```

## prints {"mode":"minify","module":false,"compress":{"defaults":true,"reduce_funcs":false,"reduce_vars":false,"toplevel":true},"mangle":false}: code

```
function strictOwner(log){"use strict";log("strict",this===void 0),log("receiver",function(){return this}()===void 0)}strictOwner(console.log),strictOwner(console.log);function duplicates(log){log("before",2),log("between",2),log("after",2)}duplicates(console.log),duplicates(console.log);function separated(log){log("first"),log("last",1)}separated(console.log),separated(console.log);function comments(log){log("before comment");
/*! retained function */
function inner(){return 3}log("after comment",inner())}comments(console.log),comments(console.log);function generatorOwner(log){log("before generator"),log("after generator",function*(){yield 4}().next().value)}generatorOwner(console.log),generatorOwner(console.log);
```

## prints {"mode":"minify","module":false,"compress":{"defaults":true,"reduce_funcs":false,"reduce_vars":false,"toplevel":true},"mangle":true}: code

```
function strictOwner(e){"use strict";e("strict",this===void 0),e("receiver",function(){return this}()===void 0)}strictOwner(console.log),strictOwner(console.log);function duplicates(e){e("before",2),e("between",2),e("after",2)}duplicates(console.log),duplicates(console.log);function separated(e){e("first"),e("last",1)}separated(console.log),separated(console.log);function comments(e){e("before comment");
/*! retained function */
function n(){return 3}e("after comment",n())}comments(console.log),comments(console.log);function generatorOwner(e){e("before generator"),e("after generator",function*(){yield 4}().next().value)}generatorOwner(console.log),generatorOwner(console.log);
```

## prints {"mode":"minify","module":false,"compress":{"defaults":true,"reduce_funcs":false,"reduce_vars":false,"toplevel":true},"mangle":false,"format":{"comments":true}}: code

```
function strictOwner(log){"use strict";log("strict",this===void 0),log("receiver",function(){return this}()===void 0)}strictOwner(console.log),strictOwner(console.log);function duplicates(log){log("before",2),log("between",2),log("after",2)}duplicates(console.log),duplicates(console.log);function separated(log){log("first"),log("last",1)}separated(console.log),separated(console.log);function comments(log){log("before comment");
/*! retained function */
function inner(){return 3}log("after comment",inner())}comments(console.log),comments(console.log);function generatorOwner(log){log("before generator"),log("after generator",function*(){yield 4}().next().value)}generatorOwner(console.log),generatorOwner(console.log);
```

## prints {"mode":"minify","module":false,"compress":{"defaults":false,"sequences":true},"mangle":false}: code

```
function strictOwner(log){"use strict";log("strict",this===void 0),log("receiver",function(){return this}()===void 0)}strictOwner(console.log),strictOwner(console.log);function duplicates(log){log("before",2),log("between",2),log("after",2)}duplicates(console.log),duplicates(console.log);function separated(log){log("first"),log("last",1)}separated(console.log),separated(console.log);function comments(log){log("before comment");
/*! retained function */
function inner(){return 3}log("after comment",inner())}comments(console.log),comments(console.log);function generatorOwner(log){log("before generator"),log("after generator",function*(){yield 4}().next().value)}generatorOwner(console.log),generatorOwner(console.log);
```

## prints {"mode":"copy"}: code

```
function strictOwner(log) {
  "use strict";
  log("strict", this === undefined);
  function inner() { return this; }
  log("receiver", inner() === undefined);
}
strictOwner(console.log);
strictOwner(console.log);
function duplicates(log) {
  log("before", which());
  function which() { return 1; }
  log("between", which());
  function which() { return 2; }
  log("after", which());
}
duplicates(console.log);
duplicates(console.log);
function separated(log) {
  log("first");
  let value = 1;
  function inner() { return value; }
  log("last", inner());
}
separated(console.log);
separated(console.log);
function comments(log) {
  log("before comment");
  /*! retained function */
  function inner() { return 3; }
  log("after comment", inner());
}
comments(console.log);
comments(console.log);
function generatorOwner(log) {
  log("before generator");
  function* inner() { yield 4; }
  log("after generator", inner().next().value);
}
generatorOwner(console.log);
generatorOwner(console.log);

```

## prints {"mode":"minify","compress":{"defaults":true,"reduce_funcs":false,"reduce_vars":false,"toplevel":true},"mangle":true,"module":false,"format":{"comments":true}}: code

```
function strictOwner(e){"use strict";e("strict",this===void 0),e("receiver",function(){return this}()===void 0)}strictOwner(console.log),strictOwner(console.log);function duplicates(e){e("before",2),e("between",2),e("after",2)}duplicates(console.log),duplicates(console.log);function separated(e){e("first"),e("last",1)}separated(console.log),separated(console.log);function comments(e){e("before comment");
/*! retained function */
function n(){return 3}e("after comment",n())}comments(console.log),comments(console.log);function generatorOwner(e){e("before generator"),e("after generator",function*(){yield 4}().next().value)}generatorOwner(console.log),generatorOwner(console.log);
```
