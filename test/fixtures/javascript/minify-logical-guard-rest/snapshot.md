## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,27] ([27,28] name[28,32] )[32,33] {[34,35] name[37,40] .[40,41] name[41,45] ([45,46] name[46,50] )[50,51] ;[51,52] }[53,54] function[55,63] name[64,68] ([68,69] name[69,73] )[73,74] {[75,76] if[78,80] ([81,82] name[82,86] .[86,87] name[87,91] )[91,92] return[93,99] ;[99,100] name[102,106] .[106,107] name[107,111] =[112,113] true[114,118] ;[118,119] name[121,125] ([125,126] string[126,133|127,132]="first" )[133,134] ;[134,135] }[136,137] function[138,146] name[147,151] ([151,152] name[152,156] )[156,157] {[158,159] for[161,164] ([165,166] var[166,169] name[170,171] =[172,173] num[174,175] ;[175,176] name[177,178] </>/<=/>=[179,180] name[181,185] .[185,186] name[186,192] ;[192,193] name[194,195] ++/--[195,197] )[197,198] {[199,200] if[203,205] ([206,207] name[207,211] [[211,212] name[212,213] ][213,214] )[214,215] continue[216,224] ;[224,225] name[228,232] ([232,233] string[233,239|234,238]="skip" )[239,240] ;[240,241] name[244,248] ([248,249] name[249,250] )[250,251] ;[251,252] }[254,255] }[256,257] function[258,266] name[267,271] ([271,272] name[272,276] )[276,277] {[278,279] name[281,285] ([285,286] string[286,294|287,293]="before" )[294,295] ;[295,296] if[298,300] ([301,302] name[302,306] )[306,307] return[308,314] ;[314,315] name[317,321] ([321,322] string[322,329|323,328]="after" )[329,330] ;[330,331] name[333,337] ([337,338] string[338,343|339,342]="end" )[343,344] ;[344,345] }[346,347] var[348,351] name[352,357] =[358,359] {[360,361] }[361,362] ;[362,363] name[364,368] ([368,369] name[369,374] )[374,375] ;[375,376] name[377,381] ([381,382] name[382,387] )[387,388] ;[388,389] name[390,394] ([394,395] [[395,396] num[396,397] ,[397,398] num[399,400] ,[400,401] num[402,403] ][403,404] )[404,405] ;[405,406] name[407,411] ([411,412] true[412,416] )[416,417] ;[417,418] name[419,423] ([423,424] false[424,429] )[429,430] ;[430,431] name[432,439] .[439,440] name[440,443] ([443,444] name[444,447] .[447,448] name[448,452] ([452,453] )[453,454] )[454,455] ;[455,456] end=457
```

## parses: tree

```
Program[0,457] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,54]
    id: Identifier[23,27] name="note"
    params: Identifier[28,32] name="name"
    body: BlockStatement[34,54]
      body: ExpressionStatement[37,52]
        expression: CallExpression[37,51]
          callee: MemberExpression[37,45]
            object: Identifier[37,40] name="log"
            property: Identifier[41,45] name="push"
          arguments: Identifier[46,50] name="name"
  body[2]: FunctionDeclaration[55,137]
    id: Identifier[64,68] name="once"
    params: Identifier[69,73] name="flag"
    body: BlockStatement[75,137]
      body[0]: IfStatement[78,100]
        test: MemberExpression[82,91]
          object: Identifier[82,86] name="flag"
          property: Identifier[87,91] name="done"
        consequent: ReturnStatement[93,100]
      body[1]: ExpressionStatement[102,119]
        expression: AssignmentExpression[102,118] operator="="
          left: MemberExpression[102,111]
            object: Identifier[102,106] name="flag"
            property: Identifier[107,111] name="done"
          right: Literal[114,118] value=true raw="true"
      body[2]: ExpressionStatement[121,135]
        expression: CallExpression[121,134]
          callee: Identifier[121,125] name="note"
          arguments: Literal[126,133] value="first" raw="\"first\""
  body[3]: FunctionDeclaration[138,257]
    id: Identifier[147,151] name="each"
    params: Identifier[152,156] name="list"
    body: BlockStatement[158,257]
      body: ForStatement[161,255]
        init: VariableDeclaration[166,175] kind="var"
          declarations: VariableDeclarator[170,175]
            id: Identifier[170,171] name="i"
            init: Literal[174,175] value=0 raw="0"
        test: BinaryExpression[177,192] operator="<"
          left: Identifier[177,178] name="i"
          right: MemberExpression[181,192]
            object: Identifier[181,185] name="list"
            property: Identifier[186,192] name="length"
        update: UpdateExpression[194,197] operator="++"
          argument: Identifier[194,195] name="i"
        body: BlockStatement[199,255]
          body[0]: IfStatement[203,225]
            test: MemberExpression[207,214] computed
              object: Identifier[207,211] name="list"
              property: Identifier[212,213] name="i"
            consequent: ContinueStatement[216,225]
          body[1]: ExpressionStatement[228,241]
            expression: CallExpression[228,240]
              callee: Identifier[228,232] name="note"
              arguments: Literal[233,239] value="skip" raw="\"skip\""
          body[2]: ExpressionStatement[244,252]
            expression: CallExpression[244,251]
              callee: Identifier[244,248] name="note"
              arguments: Identifier[249,250] name="i"
  body[4]: FunctionDeclaration[258,347]
    id: Identifier[267,271] name="late"
    params: Identifier[272,276] name="flag"
    body: BlockStatement[278,347]
      body[0]: ExpressionStatement[281,296]
        expression: CallExpression[281,295]
          callee: Identifier[281,285] name="note"
          arguments: Literal[286,294] value="before" raw="\"before\""
      body[1]: IfStatement[298,315]
        test: Identifier[302,306] name="flag"
        consequent: ReturnStatement[308,315]
      body[2]: ExpressionStatement[317,331]
        expression: CallExpression[317,330]
          callee: Identifier[317,321] name="note"
          arguments: Literal[322,329] value="after" raw="\"after\""
      body[3]: ExpressionStatement[333,345]
        expression: CallExpression[333,344]
          callee: Identifier[333,337] name="note"
          arguments: Literal[338,343] value="end" raw="\"end\""
  body[5]: VariableDeclaration[348,363] kind="var"
    declarations: VariableDeclarator[352,362]
      id: Identifier[352,357] name="state"
      init: ObjectExpression[360,362]
  body[6]: ExpressionStatement[364,376]
    expression: CallExpression[364,375]
      callee: Identifier[364,368] name="once"
      arguments: Identifier[369,374] name="state"
  body[7]: ExpressionStatement[377,389]
    expression: CallExpression[377,388]
      callee: Identifier[377,381] name="once"
      arguments: Identifier[382,387] name="state"
  body[8]: ExpressionStatement[390,406]
    expression: CallExpression[390,405]
      callee: Identifier[390,394] name="each"
      arguments: ArrayExpression[395,404]
        elements[0]: Literal[396,397] value=1 raw="1"
        elements[1]: Literal[399,400] value=0 raw="0"
        elements[2]: Literal[402,403] value=2 raw="2"
  body[9]: ExpressionStatement[407,418]
    expression: CallExpression[407,417]
      callee: Identifier[407,411] name="late"
      arguments: Literal[412,416] value=true raw="true"
  body[10]: ExpressionStatement[419,431]
    expression: CallExpression[419,430]
      callee: Identifier[419,423] name="late"
      arguments: Literal[424,429] value=false raw="false"
  body[11]: ExpressionStatement[432,456]
    expression: CallExpression[432,455]
      callee: MemberExpression[432,443]
        object: Identifier[432,439] name="console"
        property: Identifier[440,443] name="log"
      arguments: CallExpression[444,454]
        callee: MemberExpression[444,452]
          object: Identifier[444,447] name="log"
          property: Identifier[448,452] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function note(name) {
  log.push(name);
}
function once(flag) {
  if (flag.done) return;
  flag.done = true;
  note("first");
}
function each(list) {
  for (var i = 0; i < list.length; i++) {
    if (list[i]) continue;
    note("skip");
    note(i);
  }
}
function late(flag) {
  note("before");
  if (flag) return;
  note("after");
  note("end");
}
var state = {};
once(state);
once(state);
each([1, 0, 2]);
late(true);
late(false);
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function note(name){log.push(name)}function once(flag){if(flag.done)return;flag.done=true;note("first")}function each(list){for(var i=0;i<list.length;i++){if(list[i])continue;note("skip");note(i)}}function late(flag){note("before");if(flag)return;note("after");note("end")}var state={};once(state);once(state);each([1,0,2]);late(true);late(false);console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function note(name){log.push(name)}function once(flag){flag.done||(flag.done=!0,note("first"))}function each(list){for(var i=0;i<list.length;i++)list[i]||(note("skip"),note(i))}function late(flag){note("before");if(!flag)note("after"),note("end")}var state={};once(state),once(state),each([1,0,2]),late(!0),late(!1),console.log(log.join());
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var log=[];function note(name){log.push(name)}function once(flag){flag.done||(flag.done=!0,note(`first`))}function each(list){for(var i=0;i<list.length;i++)list[i]||(note(`skip`),note(i))}function late(flag){note(`before`);if(!flag)note(`after`),note(`end`)}var state={};once(state),once(state),each([1,0,2]),late(!0),late(!1),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function note(name) {
	log.push(name);
}
function once(flag) {
	if (flag.done) return;
	flag.done = true;
	note("first");
}
function each(list) {
	for (var i = 0; i < list.length; i++) {
		if (list[i]) continue;
		note("skip");
		note(i);
	}
}
function late(flag) {
	note("before");
	if (flag) return;
	note("after");
	note("end");
}
var state = {};
once(state);
once(state);
each([1, 0, 2]);
late(true);
late(false);
console.log(log.join());

```
