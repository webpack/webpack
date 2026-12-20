## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,27] ([27,28] name[28,32] )[32,33] {[34,35] name[37,40] .[40,41] name[41,45] ([45,46] name[46,50] )[50,51] ;[51,52] }[53,54] function[55,63] name[64,67] ([67,68] name[68,69] ,[69,70] name[71,72] ,[72,73] name[74,75] ,[75,76] name[77,78] ,[78,79] name[80,81] )[81,82] {[83,84] if[86,88] ([89,90] name[90,91] )[91,92] name[93,97] ([97,98] string[98,101|99,100]="a" )[101,102] ;[102,103] if[105,107] ([108,109] name[109,110] )[110,111] name[112,116] ([116,117] string[117,120|118,119]="b" )[120,121] ;[121,122] if[124,126] ([127,128] name[128,129] )[129,130] name[131,135] ([135,136] string[136,139|137,138]="c" )[139,140] ;[140,141] if[143,145] ([146,147] name[147,148] )[148,149] name[150,154] ([154,155] string[155,158|156,157]="d" )[158,159] ;[159,160] if[162,164] ([165,166] name[166,167] )[167,168] name[169,173] ([173,174] string[174,177|175,176]="e" )[177,178] ;[178,179] for[181,184] ([185,186] var[186,189] name[190,191] =[192,193] num[194,195] ;[195,196] name[197,198] </>/<=/>=[199,200] num[201,202] ;[202,203] name[204,205] ++/--[205,207] )[207,208] {[209,210] if[213,215] ([216,217] name[217,218] )[218,219] name[220,224] ([224,225] string[225,233|226,232]="loop a" )[233,234] ;[234,235] if[238,240] ([241,242] name[242,243] )[243,244] name[245,249] ([249,250] string[250,258|251,257]="loop b" )[258,259] ;[259,260] name[263,267] ([267,268] string[268,274|269,273]="each" )[274,275] ;[275,276] if[279,281] ([282,283] !/~[283,284] name[284,285] )[285,286] name[287,291] ([291,292] string[292,299|293,298]="not c" )[299,300] ;[300,301] }[303,304] name[306,310] ([310,311] string[311,316|312,315]="end" )[316,317] ;[317,318] if[320,322] ([323,324] name[324,325] )[325,326] name[327,331] ([331,332] string[332,341|333,340]="e again" )[341,342] ;[342,343] return[345,351] name[352,355] .[355,356] name[356,362] ;[362,363] }[364,365] name[366,373] .[373,374] name[374,377] ([377,378] name[378,381] ([381,382] num[382,383] ,[383,384] num[385,386] ,[386,387] num[388,389] ,[389,390] num[391,392] ,[392,393] num[394,395] )[395,396] ,[396,397] name[398,401] ([401,402] num[402,403] ,[403,404] num[405,406] ,[406,407] num[408,409] ,[409,410] num[411,412] ,[412,413] num[414,415] )[415,416] ,[416,417] name[418,421] .[421,422] name[422,426] ([426,427] )[427,428] )[428,429] ;[429,430] end=431
```

## parses: tree

```
Program[0,431] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,54]
    id: Identifier[23,27] name="step"
    params: Identifier[28,32] name="name"
    body: BlockStatement[34,54]
      body: ExpressionStatement[37,52]
        expression: CallExpression[37,51]
          callee: MemberExpression[37,45]
            object: Identifier[37,40] name="log"
            property: Identifier[41,45] name="push"
          arguments: Identifier[46,50] name="name"
  body[2]: FunctionDeclaration[55,365]
    id: Identifier[64,67] name="run"
    params[0]: Identifier[68,69] name="a"
    params[1]: Identifier[71,72] name="b"
    params[2]: Identifier[74,75] name="c"
    params[3]: Identifier[77,78] name="d"
    params[4]: Identifier[80,81] name="e"
    body: BlockStatement[83,365]
      body[0]: IfStatement[86,103]
        test: Identifier[90,91] name="a"
        consequent: ExpressionStatement[93,103]
          expression: CallExpression[93,102]
            callee: Identifier[93,97] name="step"
            arguments: Literal[98,101] value="a" raw="\"a\""
      body[1]: IfStatement[105,122]
        test: Identifier[109,110] name="b"
        consequent: ExpressionStatement[112,122]
          expression: CallExpression[112,121]
            callee: Identifier[112,116] name="step"
            arguments: Literal[117,120] value="b" raw="\"b\""
      body[2]: IfStatement[124,141]
        test: Identifier[128,129] name="c"
        consequent: ExpressionStatement[131,141]
          expression: CallExpression[131,140]
            callee: Identifier[131,135] name="step"
            arguments: Literal[136,139] value="c" raw="\"c\""
      body[3]: IfStatement[143,160]
        test: Identifier[147,148] name="d"
        consequent: ExpressionStatement[150,160]
          expression: CallExpression[150,159]
            callee: Identifier[150,154] name="step"
            arguments: Literal[155,158] value="d" raw="\"d\""
      body[4]: IfStatement[162,179]
        test: Identifier[166,167] name="e"
        consequent: ExpressionStatement[169,179]
          expression: CallExpression[169,178]
            callee: Identifier[169,173] name="step"
            arguments: Literal[174,177] value="e" raw="\"e\""
      body[5]: ForStatement[181,304]
        init: VariableDeclaration[186,195] kind="var"
          declarations: VariableDeclarator[190,195]
            id: Identifier[190,191] name="i"
            init: Literal[194,195] value=0 raw="0"
        test: BinaryExpression[197,202] operator="<"
          left: Identifier[197,198] name="i"
          right: Literal[201,202] value=2 raw="2"
        update: UpdateExpression[204,207] operator="++"
          argument: Identifier[204,205] name="i"
        body: BlockStatement[209,304]
          body[0]: IfStatement[213,235]
            test: Identifier[217,218] name="a"
            consequent: ExpressionStatement[220,235]
              expression: CallExpression[220,234]
                callee: Identifier[220,224] name="step"
                arguments: Literal[225,233] value="loop a" raw="\"loop a\""
          body[1]: IfStatement[238,260]
            test: Identifier[242,243] name="b"
            consequent: ExpressionStatement[245,260]
              expression: CallExpression[245,259]
                callee: Identifier[245,249] name="step"
                arguments: Literal[250,258] value="loop b" raw="\"loop b\""
          body[2]: ExpressionStatement[263,276]
            expression: CallExpression[263,275]
              callee: Identifier[263,267] name="step"
              arguments: Literal[268,274] value="each" raw="\"each\""
          body[3]: IfStatement[279,301]
            test: UnaryExpression[283,285] prefix operator="!"
              argument: Identifier[284,285] name="c"
            consequent: ExpressionStatement[287,301]
              expression: CallExpression[287,300]
                callee: Identifier[287,291] name="step"
                arguments: Literal[292,299] value="not c" raw="\"not c\""
      body[6]: ExpressionStatement[306,318]
        expression: CallExpression[306,317]
          callee: Identifier[306,310] name="step"
          arguments: Literal[311,316] value="end" raw="\"end\""
      body[7]: IfStatement[320,343]
        test: Identifier[324,325] name="e"
        consequent: ExpressionStatement[327,343]
          expression: CallExpression[327,342]
            callee: Identifier[327,331] name="step"
            arguments: Literal[332,341] value="e again" raw="\"e again\""
      body[8]: ReturnStatement[345,363]
        argument: MemberExpression[352,362]
          object: Identifier[352,355] name="log"
          property: Identifier[356,362] name="length"
  body[3]: ExpressionStatement[366,430]
    expression: CallExpression[366,429]
      callee: MemberExpression[366,377]
        object: Identifier[366,373] name="console"
        property: Identifier[374,377] name="log"
      arguments[0]: CallExpression[378,396]
        callee: Identifier[378,381] name="run"
        arguments[0]: Literal[382,383] value=1 raw="1"
        arguments[1]: Literal[385,386] value=0 raw="0"
        arguments[2]: Literal[388,389] value=0 raw="0"
        arguments[3]: Literal[391,392] value=1 raw="1"
        arguments[4]: Literal[394,395] value=1 raw="1"
      arguments[1]: CallExpression[398,416]
        callee: Identifier[398,401] name="run"
        arguments[0]: Literal[402,403] value=0 raw="0"
        arguments[1]: Literal[405,406] value=1 raw="1"
        arguments[2]: Literal[408,409] value=1 raw="1"
        arguments[3]: Literal[411,412] value=0 raw="0"
        arguments[4]: Literal[414,415] value=0 raw="0"
      arguments[2]: CallExpression[418,428]
        callee: MemberExpression[418,426]
          object: Identifier[418,421] name="log"
          property: Identifier[422,426] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function step(name) {
  log.push(name);
}
function run(a, b, c, d, e) {
  if (a) step("a");
  if (b) step("b");
  if (c) step("c");
  if (d) step("d");
  if (e) step("e");
  for (var i = 0; i < 2; i++) {
    if (a) step("loop a");
    if (b) step("loop b");
    step("each");
    if (!c) step("not c");
  }
  step("end");
  if (e) step("e again");
  return log.length;
}
console.log(run(1, 0, 0, 1, 1), run(0, 1, 1, 0, 0), log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function step(name){log.push(name)}function run(a,b,c,d,e){if(a)step("a");if(b)step("b");if(c)step("c");if(d)step("d");if(e)step("e");for(var i=0;i<2;i++){if(a)step("loop a");if(b)step("loop b");step("each");if(!c)step("not c")}step("end");if(e)step("e again");return log.length}console.log(run(1,0,0,1,1),run(0,1,1,0,0),log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function step(name){log.push(name)}function run(a,b,c,d,e){if(a)step("a");if(b)step("b");if(c)step("c");if(d)step("d");if(e)step("e");for(var i=0;i<2;i++){if(a)step("loop a");if(b)step("loop b");step("each"),c||step("not c")}step("end");if(e)step("e again");return log.length}console.log(run(1,0,0,1,1),run(0,1,1,0,0),log.join());
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var log=[];function step(name){log.push(name)}function run(a,b,c,d,e){if(a)step(`a`);if(b)step(`b`);if(c)step(`c`);if(d)step(`d`);if(e)step(`e`);for(var i=0;i<2;i++){if(a)step(`loop a`);if(b)step(`loop b`);step(`each`),c||step(`not c`)}step(`end`);if(e)step(`e again`);return log.length}console.log(run(1,0,0,1,1),run(0,1,1,0,0),log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function step(name) {
	log.push(name);
}
function run(a, b, c, d, e) {
	if (a) step("a");
	if (b) step("b");
	if (c) step("c");
	if (d) step("d");
	if (e) step("e");
	for (var i = 0; i < 2; i++) {
		if (a) step("loop a");
		if (b) step("loop b");
		step("each");
		if (!c) step("not c");
	}
	step("end");
	if (e) step("e again");
	return log.length;
}
console.log(run(1, 0, 0, 1, 1), run(0, 1, 1, 0, 0), log.join());

```
