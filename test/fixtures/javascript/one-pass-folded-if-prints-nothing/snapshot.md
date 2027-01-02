## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,28] ([28,29] )[29,30] {[31,32] name[34,37] .[37,38] name[38,42] ([42,43] string[43,50|44,49]="first" )[50,51] ;[51,52] }[53,54] function[55,63] name[64,69] ([69,70] name[70,71] )[71,72] {[73,74] name[76,81] ([81,82] )[82,83] ;[83,84] if[86,88] ([89,90] name[90,91] )[91,92] switch[95,101] ([102,103] num[103,104] )[104,105] {[106,107] case[111,115] num[116,117] :[117,118] name[123,124] ([124,125] )[125,126] ;[126,127] }[130,131] name[133,136] .[136,137] name[137,141] ([141,142] string[142,149|143,148]="plain" ,[149,150] name[151,152] )[152,153] ;[153,154] }[155,156] function[157,165] name[166,173] ([173,174] name[174,175] )[175,176] {[177,178] name[180,185] ([185,186] )[186,187] ;[187,188] if[190,192] ([193,194] name[194,195] )[195,196] name[199,200] :[200,201] switch[202,208] ([209,210] num[210,211] )[211,212] {[213,214] case[218,222] num[223,224] :[224,225] name[230,231] ([231,232] )[232,233] ;[233,234] }[237,238] name[240,243] .[243,244] name[244,248] ([248,249] string[249,258|250,257]="labeled" ,[258,259] name[260,261] )[261,262] ;[262,263] }[264,265] function[266,274] name[275,281] ([281,282] )[282,283] {[284,285] name[287,292] ([292,293] )[293,294] ;[294,295] if[297,299] ([300,301] num[301,302] )[302,303] while[304,309] ([310,311] num[311,312] )[312,313] break[314,319] ;[319,320] name[322,325] .[325,326] name[326,330] ([330,331] string[331,339|332,338]="broken" )[339,340] ;[340,341] }[342,343] function[344,352] name[353,361] ([361,362] )[362,363] {[364,365] name[367,372] ([372,373] )[373,374] ;[374,375] if[377,379] ([380,381] num[381,382] )[382,383] name[384,385] :[385,386] if[387,389] ([390,391] num[391,392] )[392,393] name[394,399] ([399,400] )[400,401] ;[401,402] name[404,407] .[407,408] name[408,412] ([412,413] string[413,423|414,422]="constant" )[423,424] ;[424,425] }[426,427] name[428,433] ([433,434] num[434,435] )[435,436] ;[436,437] name[438,445] ([445,446] num[446,447] )[447,448] ;[448,449] name[450,456] ([456,457] )[457,458] ;[458,459] name[460,468] ([468,469] )[469,470] ;[470,471] name[472,479] .[479,480] name[480,483] ([483,484] name[484,487] .[487,488] name[488,492] ([492,493] )[493,494] )[494,495] ;[495,496] end=497
```

## parses: tree

```
Program[0,497] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,54]
    id: Identifier[23,28] name="first"
    body: BlockStatement[31,54]
      body: ExpressionStatement[34,52]
        expression: CallExpression[34,51]
          callee: MemberExpression[34,42]
            object: Identifier[34,37] name="log"
            property: Identifier[38,42] name="push"
          arguments: Literal[43,50] value="first" raw="\"first\""
  body[2]: FunctionDeclaration[55,156]
    id: Identifier[64,69] name="plain"
    params: Identifier[70,71] name="x"
    body: BlockStatement[73,156]
      body[0]: ExpressionStatement[76,84]
        expression: CallExpression[76,83]
          callee: Identifier[76,81] name="first"
      body[1]: IfStatement[86,131]
        test: Identifier[90,91] name="x"
        consequent: SwitchStatement[95,131]
          discriminant: Literal[103,104] value=1 raw="1"
          cases: SwitchCase[111,127]
            test: Literal[116,117] value=2 raw="2"
            consequent: ExpressionStatement[123,127]
              expression: CallExpression[123,126]
                callee: Identifier[123,124] name="x"
      body[2]: ExpressionStatement[133,154]
        expression: CallExpression[133,153]
          callee: MemberExpression[133,141]
            object: Identifier[133,136] name="log"
            property: Identifier[137,141] name="push"
          arguments[0]: Literal[142,149] value="plain" raw="\"plain\""
          arguments[1]: Identifier[151,152] name="x"
  body[3]: FunctionDeclaration[157,265]
    id: Identifier[166,173] name="labeled"
    params: Identifier[174,175] name="x"
    body: BlockStatement[177,265]
      body[0]: ExpressionStatement[180,188]
        expression: CallExpression[180,187]
          callee: Identifier[180,185] name="first"
      body[1]: IfStatement[190,238]
        test: Identifier[194,195] name="x"
        consequent: LabeledStatement[199,238]
          label: Identifier[199,200] name="A"
          body: SwitchStatement[202,238]
            discriminant: Literal[210,211] value=1 raw="1"
            cases: SwitchCase[218,234]
              test: Literal[223,224] value=2 raw="2"
              consequent: ExpressionStatement[230,234]
                expression: CallExpression[230,233]
                  callee: Identifier[230,231] name="x"
      body[2]: ExpressionStatement[240,263]
        expression: CallExpression[240,262]
          callee: MemberExpression[240,248]
            object: Identifier[240,243] name="log"
            property: Identifier[244,248] name="push"
          arguments[0]: Literal[249,258] value="labeled" raw="\"labeled\""
          arguments[1]: Identifier[260,261] name="x"
  body[4]: FunctionDeclaration[266,343]
    id: Identifier[275,281] name="broken"
    body: BlockStatement[284,343]
      body[0]: ExpressionStatement[287,295]
        expression: CallExpression[287,294]
          callee: Identifier[287,292] name="first"
      body[1]: IfStatement[297,320]
        test: Literal[301,302] value=1 raw="1"
        consequent: WhileStatement[304,320]
          test: Literal[311,312] value=1 raw="1"
          body: BreakStatement[314,320]
      body[2]: ExpressionStatement[322,341]
        expression: CallExpression[322,340]
          callee: MemberExpression[322,330]
            object: Identifier[322,325] name="log"
            property: Identifier[326,330] name="push"
          arguments: Literal[331,339] value="broken" raw="\"broken\""
  body[5]: FunctionDeclaration[344,427]
    id: Identifier[353,361] name="constant"
    body: BlockStatement[364,427]
      body[0]: ExpressionStatement[367,375]
        expression: CallExpression[367,374]
          callee: Identifier[367,372] name="first"
      body[1]: IfStatement[377,402]
        test: Literal[381,382] value=1 raw="1"
        consequent: LabeledStatement[384,402]
          label: Identifier[384,385] name="D"
          body: IfStatement[387,402]
            test: Literal[391,392] value=0 raw="0"
            consequent: ExpressionStatement[394,402]
              expression: CallExpression[394,401]
                callee: Identifier[394,399] name="first"
      body[2]: ExpressionStatement[404,425]
        expression: CallExpression[404,424]
          callee: MemberExpression[404,412]
            object: Identifier[404,407] name="log"
            property: Identifier[408,412] name="push"
          arguments: Literal[413,423] value="constant" raw="\"constant\""
  body[6]: ExpressionStatement[428,437]
    expression: CallExpression[428,436]
      callee: Identifier[428,433] name="plain"
      arguments: Literal[434,435] value=1 raw="1"
  body[7]: ExpressionStatement[438,449]
    expression: CallExpression[438,448]
      callee: Identifier[438,445] name="labeled"
      arguments: Literal[446,447] value=1 raw="1"
  body[8]: ExpressionStatement[450,459]
    expression: CallExpression[450,458]
      callee: Identifier[450,456] name="broken"
  body[9]: ExpressionStatement[460,471]
    expression: CallExpression[460,470]
      callee: Identifier[460,468] name="constant"
  body[10]: ExpressionStatement[472,496]
    expression: CallExpression[472,495]
      callee: MemberExpression[472,483]
        object: Identifier[472,479] name="console"
        property: Identifier[480,483] name="log"
      arguments: CallExpression[484,494]
        callee: MemberExpression[484,492]
          object: Identifier[484,487] name="log"
          property: Identifier[488,492] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function first() {
  log.push("first");
}
function plain(x) {
  first();
  if (x) switch (1) {
    case 2:
      x();
  }
  log.push("plain", x);
}
function labeled(x) {
  first();
  if (x) A: switch (1) {
    case 2:
      x();
  }
  log.push("labeled", x);
}
function broken() {
  first();
  if (1) while (1) break;
  log.push("broken");
}
function constant() {
  first();
  if (1) D: if (0) first();
  log.push("constant");
}
plain(1);
labeled(1);
broken();
constant();
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function first(){log.push("first")}function plain(x){first();if(x)switch(1){case 2:x()}log.push("plain",x)}function labeled(x){first();if(x)A:switch(1){case 2:x()}log.push("labeled",x)}function broken(){first();if(1)while(1)break;log.push("broken")}function constant(){first();if(1)D:if(0)first();log.push("constant")}plain(1);labeled(1);broken();constant();console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function first(){log.push("first")}function plain(x){first();log.push("plain",x)}function labeled(x){first();log.push("labeled",x)}function broken(){first();log.push("broken")}function constant(){first();log.push("constant")}plain(1);labeled(1);broken();constant();console.log(log.join());
```

## prints {"mode":"minify","compress":{"passes":1},"mangle":{}}: code

```
var log=[];function first(){log.push("first")}function plain(i){first(),log.push("plain",i)}function labeled(i){first(),log.push("labeled",i)}function broken(){first(),log.push("broken")}function constant(){first(),log.push("constant")}plain(1),labeled(1),broken(),constant(),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function first() {
	log.push("first");
}
function plain(x) {
	first();
	if (x)
		switch (1) {
			case 2:
				x();
		}
	log.push("plain", x);
}
function labeled(x) {
	first();
	if (x)
		A: switch (1) {
			case 2:
				x();
		}
	log.push("labeled", x);
}
function broken() {
	first();
	if (1) while (1) break;
	log.push("broken");
}
function constant() {
	first();
	if (1) D: if (0) first();
	log.push("constant");
}
plain(1);
labeled(1);
broken();
constant();
console.log(log.join());

```
