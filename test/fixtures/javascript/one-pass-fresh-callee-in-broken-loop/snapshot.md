## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] name[11,14] )[14,15] {[16,17] for[19,22] ([23,24] ;[24,25] name[26,29] ([29,30] )[30,31] ;[31,32] )[33,34] break[35,40] ;[40,41] }[42,43] )[43,44] ([44,45] function[45,53] name[54,57] ([57,58] )[58,59] {[60,61] return[63,69] name[70,77] .[77,78] name[78,81] ([81,82] string[82,87|83,86]="for" ,[87,88] typeof[89,95] name[96,99] )[99,100] ,[100,101] name[102,105] ;[105,106] }[107,108] )[108,109] ;[109,110] ([111,112] function[112,120] ([121,122] name[122,125] )[125,126] {[127,128] while[130,135] ([136,137] name[137,140] ([140,141] )[141,142] )[142,143] break[144,149] ;[149,150] }[151,152] )[152,153] ([153,154] function[154,162] name[163,166] ([166,167] )[167,168] {[169,170] return[172,178] name[179,186] .[186,187] name[187,190] ([190,191] string[191,198|192,197]="while" ,[198,199] typeof[200,206] name[207,210] )[210,211] ,[211,212] name[213,216] ;[216,217] }[218,219] )[219,220] ;[220,221] ([222,223] function[223,231] ([232,233] name[233,236] )[236,237] {[238,239] for[241,244] ([245,246] name[246,249] ([249,250] )[250,251] ;[251,252] ;[253,254] )[255,256] break[257,262] ;[262,263] }[264,265] )[265,266] ([266,267] function[267,275] name[276,279] ([279,280] )[280,281] {[282,283] return[285,291] name[292,299] .[299,300] name[300,303] ([303,304] string[304,310|305,309]="init" ,[310,311] typeof[312,318] name[319,322] )[322,323] ,[323,324] name[325,328] ;[328,329] }[330,331] )[331,332] ;[332,333] ([334,335] function[335,343] ([344,345] name[345,348] )[348,349] {[350,351] for[353,356] ([357,358] var[358,361] name[362,363] =[364,365] num[366,367] ;[367,368] name[369,370] </>/<=/>=[371,372] num[373,374] ;[374,375] name[376,377] ++/--[377,379] )[379,380] name[381,384] ([384,385] )[385,386] ;[386,387] }[388,389] )[389,390] ([390,391] function[391,399] name[400,403] ([403,404] )[404,405] {[406,407] return[409,415] name[416,423] .[423,424] name[424,427] ([427,428] string[428,436|429,435]="looped" ,[436,437] typeof[438,444] name[445,448] )[448,449] ,[449,450] name[451,454] ;[454,455] }[456,457] )[457,458] ;[458,459] ([460,461] function[461,469] ([470,471] name[471,474] )[474,475] {[476,477] for[479,482] ([483,484] ;[484,485] ;[486,487] name[488,491] ([491,492] )[492,493] )[493,494] break[495,500] ;[500,501] }[502,503] )[503,504] ([504,505] function[505,513] name[514,517] ([517,518] )[518,519] {[520,521] return[523,529] name[530,537] .[537,538] name[538,541] ([541,542] string[542,549|543,548]="never" )[549,550] ,[550,551] name[552,555] ;[555,556] }[557,558] )[558,559] ;[559,560] end=561
```

## parses: tree

```
Program[0,561] sourceType="module"
  body[0]: ExpressionStatement[0,110]
    expression: CallExpression[0,109]
      callee: FunctionExpression[1,43]
        params: Identifier[11,14] name="bar"
        body: BlockStatement[16,43]
          body: ForStatement[19,41]
            test: CallExpression[26,31]
              callee: Identifier[26,29] name="bar"
            body: BreakStatement[35,41]
      arguments: FunctionExpression[45,108]
        id: Identifier[54,57] name="qux"
        body: BlockStatement[60,108]
          body: ReturnStatement[63,106]
            argument: SequenceExpression[70,105]
              expressions[0]: CallExpression[70,100]
                callee: MemberExpression[70,81]
                  object: Identifier[70,77] name="console"
                  property: Identifier[78,81] name="log"
                arguments[0]: Literal[82,87] value="for" raw="\"for\""
                arguments[1]: UnaryExpression[89,99] prefix operator="typeof"
                  argument: Identifier[96,99] name="qux"
              expressions[1]: Identifier[102,105] name="qux"
  body[1]: ExpressionStatement[111,221]
    expression: CallExpression[111,220]
      callee: FunctionExpression[112,152]
        params: Identifier[122,125] name="bar"
        body: BlockStatement[127,152]
          body: WhileStatement[130,150]
            test: CallExpression[137,142]
              callee: Identifier[137,140] name="bar"
            body: BreakStatement[144,150]
      arguments: FunctionExpression[154,219]
        id: Identifier[163,166] name="qux"
        body: BlockStatement[169,219]
          body: ReturnStatement[172,217]
            argument: SequenceExpression[179,216]
              expressions[0]: CallExpression[179,211]
                callee: MemberExpression[179,190]
                  object: Identifier[179,186] name="console"
                  property: Identifier[187,190] name="log"
                arguments[0]: Literal[191,198] value="while" raw="\"while\""
                arguments[1]: UnaryExpression[200,210] prefix operator="typeof"
                  argument: Identifier[207,210] name="qux"
              expressions[1]: Identifier[213,216] name="qux"
  body[2]: ExpressionStatement[222,333]
    expression: CallExpression[222,332]
      callee: FunctionExpression[223,265]
        params: Identifier[233,236] name="bar"
        body: BlockStatement[238,265]
          body: ForStatement[241,263]
            init: CallExpression[246,251]
              callee: Identifier[246,249] name="bar"
            body: BreakStatement[257,263]
      arguments: FunctionExpression[267,331]
        id: Identifier[276,279] name="qux"
        body: BlockStatement[282,331]
          body: ReturnStatement[285,329]
            argument: SequenceExpression[292,328]
              expressions[0]: CallExpression[292,323]
                callee: MemberExpression[292,303]
                  object: Identifier[292,299] name="console"
                  property: Identifier[300,303] name="log"
                arguments[0]: Literal[304,310] value="init" raw="\"init\""
                arguments[1]: UnaryExpression[312,322] prefix operator="typeof"
                  argument: Identifier[319,322] name="qux"
              expressions[1]: Identifier[325,328] name="qux"
  body[3]: ExpressionStatement[334,459]
    expression: CallExpression[334,458]
      callee: FunctionExpression[335,389]
        params: Identifier[345,348] name="bar"
        body: BlockStatement[350,389]
          body: ForStatement[353,387]
            init: VariableDeclaration[358,367] kind="var"
              declarations: VariableDeclarator[362,367]
                id: Identifier[362,363] name="i"
                init: Literal[366,367] value=0 raw="0"
            test: BinaryExpression[369,374] operator="<"
              left: Identifier[369,370] name="i"
              right: Literal[373,374] value=2 raw="2"
            update: UpdateExpression[376,379] operator="++"
              argument: Identifier[376,377] name="i"
            body: ExpressionStatement[381,387]
              expression: CallExpression[381,386]
                callee: Identifier[381,384] name="bar"
      arguments: FunctionExpression[391,457]
        id: Identifier[400,403] name="qux"
        body: BlockStatement[406,457]
          body: ReturnStatement[409,455]
            argument: SequenceExpression[416,454]
              expressions[0]: CallExpression[416,449]
                callee: MemberExpression[416,427]
                  object: Identifier[416,423] name="console"
                  property: Identifier[424,427] name="log"
                arguments[0]: Literal[428,436] value="looped" raw="\"looped\""
                arguments[1]: UnaryExpression[438,448] prefix operator="typeof"
                  argument: Identifier[445,448] name="qux"
              expressions[1]: Identifier[451,454] name="qux"
  body[4]: ExpressionStatement[460,560]
    expression: CallExpression[460,559]
      callee: FunctionExpression[461,503]
        params: Identifier[471,474] name="bar"
        body: BlockStatement[476,503]
          body: ForStatement[479,501]
            update: CallExpression[488,493]
              callee: Identifier[488,491] name="bar"
            body: BreakStatement[495,501]
      arguments: FunctionExpression[505,558]
        id: Identifier[514,517] name="qux"
        body: BlockStatement[520,558]
          body: ReturnStatement[523,556]
            argument: SequenceExpression[530,555]
              expressions[0]: CallExpression[530,550]
                callee: MemberExpression[530,541]
                  object: Identifier[530,537] name="console"
                  property: Identifier[538,541] name="log"
                arguments: Literal[542,549] value="never" raw="\"never\""
              expressions[1]: Identifier[552,555] name="qux"
```

## prints {"mode":"beautify"}: code

```
(
  function(bar) {
    for (;bar();) break;
  }
)(
  function qux() {
    return console.log("for", typeof qux), qux;
  }
);
(
  function(bar) {
    while (bar()) break;
  }
)(
  function qux() {
    return console.log("while", typeof qux), qux;
  }
);
(
  function(bar) {
    for (bar(); ;) break;
  }
)(
  function qux() {
    return console.log("init", typeof qux), qux;
  }
);
(
  function(bar) {
    for (var i = 0; i < 2; i++) bar();
  }
)(
  function qux() {
    return console.log("looped", typeof qux), qux;
  }
);
(
  function(bar) {
    for (;;bar()) break;
  }
)(
  function qux() {
    return console.log("never"), qux;
  }
);
```

## prints {"mode":"minify"}: code

```
(function(bar){for(;bar();)break})(function qux(){return console.log("for",typeof qux),qux});(function(bar){while(bar())break})(function qux(){return console.log("while",typeof qux),qux});(function(bar){for(bar();;)break})(function qux(){return console.log("init",typeof qux),qux});(function(bar){for(var i=0;i<2;i++)bar()})(function qux(){return console.log("looped",typeof qux),qux});(function(bar){for(;;bar())break})(function qux(){return console.log("never"),qux});
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
(function qux(){return console.log("for",typeof qux),qux})();(function qux(){return console.log("while",typeof qux),qux})();(function qux(){return console.log("init",typeof qux),qux})();(function(bar){for(var i=0;i<2;i++)bar()})(function qux(){return console.log("looped",typeof qux),qux});
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
(function qux(){return console.log("for",typeof qux),qux})();(function qux(){return console.log("while",typeof qux),qux})();(function qux(){return console.log("init",typeof qux),qux})();(function(bar){for(var i=0;i<2;i++)bar()})(function qux(){return console.log("looped",typeof qux),qux});
```

## prints {"mode":"copy"}: code

```
(function (bar) {
	for (; bar(); ) break;
})(function qux() {
	return console.log("for", typeof qux), qux;
});
(function (bar) {
	while (bar()) break;
})(function qux() {
	return console.log("while", typeof qux), qux;
});
(function (bar) {
	for (bar(); ; ) break;
})(function qux() {
	return console.log("init", typeof qux), qux;
});
(function (bar) {
	for (var i = 0; i < 2; i++) bar();
})(function qux() {
	return console.log("looped", typeof qux), qux;
});
(function (bar) {
	for (; ; bar()) break;
})(function qux() {
	return console.log("never"), qux;
});

```
