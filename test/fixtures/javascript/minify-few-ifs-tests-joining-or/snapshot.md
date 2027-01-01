## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,26] ([26,27] name[27,31] )[31,32] {[33,34] name[36,39] .[39,40] name[40,44] ([44,45] name[45,49] )[49,50] ;[50,51] }[52,53] function[54,62] name[63,69] ([69,70] name[70,71] ,[71,72] name[73,74] )[74,75] {[76,77] if[79,81] ([82,83] name[83,84] ?[85,86] name[87,88] :[89,90] num[91,92] )[92,93] ;[93,94] else[96,100] name[101,104] ([104,105] string[105,110|106,109]="and" )[110,111] ;[111,112] if[114,116] ([117,118] name[118,119] ?[120,121] num[122,123] :[124,125] name[126,127] )[127,128] ;[128,129] else[131,135] name[136,139] ([139,140] string[140,144|141,143]="or" )[144,145] ;[145,146] }[147,148] function[149,157] name[158,163] ([163,164] name[164,165] )[165,166] {[167,168] switch[170,176] ([177,178] name[178,179] )[179,180] {[181,182] case[185,189] num[190,191] :[191,192] name[196,199] ([199,200] string[200,207|201,206]="three" )[207,208] ;[208,209] case[212,216] num[217,218] :[218,219] case[222,226] num[227,228] :[228,229] break[233,238] ;[238,239] default[242,249] :[249,250] }[252,253] switch[255,261] ([262,263] name[263,264] )[264,265] {[266,267] case[270,274] num[275,276] :[276,277] name[281,284] ([284,285] string[285,291|286,290]="four" )[291,292] ;[292,293] case[296,300] num[301,302] :[302,303] name[307,310] ([310,311] string[311,317|312,316]="five" )[317,318] ;[318,319] }[321,322] }[323,324] name[325,331] ([331,332] num[332,333] ,[333,334] num[335,336] )[336,337] ;[337,338] name[339,345] ([345,346] num[346,347] ,[347,348] num[349,350] )[350,351] ;[351,352] name[353,359] ([359,360] num[360,361] ,[361,362] num[363,364] )[364,365] ;[365,366] name[367,372] ([372,373] num[373,374] )[374,375] ;[375,376] name[377,382] ([382,383] num[383,384] )[384,385] ;[385,386] name[387,394] .[394,395] name[395,398] ([398,399] name[399,402] .[402,403] name[403,407] ([407,408] )[408,409] )[409,410] ;[410,411] end=412
```

## parses: tree

```
Program[0,412] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,53]
    id: Identifier[23,26] name="use"
    params: Identifier[27,31] name="name"
    body: BlockStatement[33,53]
      body: ExpressionStatement[36,51]
        expression: CallExpression[36,50]
          callee: MemberExpression[36,44]
            object: Identifier[36,39] name="log"
            property: Identifier[40,44] name="push"
          arguments: Identifier[45,49] name="name"
  body[2]: FunctionDeclaration[54,148]
    id: Identifier[63,69] name="tested"
    params[0]: Identifier[70,71] name="x"
    params[1]: Identifier[73,74] name="y"
    body: BlockStatement[76,148]
      body[0]: IfStatement[79,112]
        test: ConditionalExpression[83,92]
          test: Identifier[83,84] name="x"
          consequent: Identifier[87,88] name="y"
          alternate: Literal[91,92] value=0 raw="0"
        consequent: EmptyStatement[93,94]
        alternate: ExpressionStatement[101,112]
          expression: CallExpression[101,111]
            callee: Identifier[101,104] name="use"
            arguments: Literal[105,110] value="and" raw="\"and\""
      body[1]: IfStatement[114,146]
        test: ConditionalExpression[118,127]
          test: Identifier[118,119] name="x"
          consequent: Literal[122,123] value=1 raw="1"
          alternate: Identifier[126,127] name="y"
        consequent: EmptyStatement[128,129]
        alternate: ExpressionStatement[136,146]
          expression: CallExpression[136,145]
            callee: Identifier[136,139] name="use"
            arguments: Literal[140,144] value="or" raw="\"or\""
  body[3]: FunctionDeclaration[149,324]
    id: Identifier[158,163] name="cased"
    params: Identifier[164,165] name="a"
    body: BlockStatement[167,324]
      body[0]: SwitchStatement[170,253]
        discriminant: Identifier[178,179] name="a"
        cases[0]: SwitchCase[185,209]
          test: Literal[190,191] value=3 raw="3"
          consequent: ExpressionStatement[196,209]
            expression: CallExpression[196,208]
              callee: Identifier[196,199] name="use"
              arguments: Literal[200,207] value="three" raw="\"three\""
        cases[1]: SwitchCase[212,219]
          test: Literal[217,218] value=2 raw="2"
        cases[2]: SwitchCase[222,239]
          test: Literal[227,228] value=1 raw="1"
          consequent: BreakStatement[233,239]
        cases[3]: SwitchCase[242,250]
      body[1]: SwitchStatement[255,322]
        discriminant: Identifier[263,264] name="a"
        cases[0]: SwitchCase[270,293]
          test: Literal[275,276] value=4 raw="4"
          consequent: ExpressionStatement[281,293]
            expression: CallExpression[281,292]
              callee: Identifier[281,284] name="use"
              arguments: Literal[285,291] value="four" raw="\"four\""
        cases[1]: SwitchCase[296,319]
          test: Literal[301,302] value=5 raw="5"
          consequent: ExpressionStatement[307,319]
            expression: CallExpression[307,318]
              callee: Identifier[307,310] name="use"
              arguments: Literal[311,317] value="five" raw="\"five\""
  body[4]: ExpressionStatement[325,338]
    expression: CallExpression[325,337]
      callee: Identifier[325,331] name="tested"
      arguments[0]: Literal[332,333] value=0 raw="0"
      arguments[1]: Literal[335,336] value=1 raw="1"
  body[5]: ExpressionStatement[339,352]
    expression: CallExpression[339,351]
      callee: Identifier[339,345] name="tested"
      arguments[0]: Literal[346,347] value=1 raw="1"
      arguments[1]: Literal[349,350] value=0 raw="0"
  body[6]: ExpressionStatement[353,366]
    expression: CallExpression[353,365]
      callee: Identifier[353,359] name="tested"
      arguments[0]: Literal[360,361] value=1 raw="1"
      arguments[1]: Literal[363,364] value=1 raw="1"
  body[7]: ExpressionStatement[367,376]
    expression: CallExpression[367,375]
      callee: Identifier[367,372] name="cased"
      arguments: Literal[373,374] value=3 raw="3"
  body[8]: ExpressionStatement[377,386]
    expression: CallExpression[377,385]
      callee: Identifier[377,382] name="cased"
      arguments: Literal[383,384] value=4 raw="4"
  body[9]: ExpressionStatement[387,411]
    expression: CallExpression[387,410]
      callee: MemberExpression[387,398]
        object: Identifier[387,394] name="console"
        property: Identifier[395,398] name="log"
      arguments: CallExpression[399,409]
        callee: MemberExpression[399,407]
          object: Identifier[399,402] name="log"
          property: Identifier[403,407] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function use(name) {
  log.push(name);
}
function tested(x, y) {
  if (x ? y : 0) ; else use("and");
  if (x ? 1 : y) ; else use("or");
}
function cased(a) {
  switch (a) {
    case 3:
      use("three");
    case 2:
    case 1:
      break;
    default:
  }
  switch (a) {
    case 4:
      use("four");
    case 5:
      use("five");
  }
}
tested(0, 1);
tested(1, 0);
tested(1, 1);
cased(3);
cased(4);
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function use(name){log.push(name)}function tested(x,y){if(x?y:0);else use("and");if(x?1:y);else use("or")}function cased(a){switch(a){case 3:use("three");case 2:case 1:break;default:}switch(a){case 4:use("four");case 5:use("five")}}tested(0,1);tested(1,0);tested(1,1);cased(3);cased(4);console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function use(name){log.push(name)}function tested(x,y){x&&y||use("and"),x||y||use("or")}function cased(a){a===3&&use("three");switch(a){case 4:use("four");case 5:use("five")}}tested(0,1),tested(1,0),tested(1,1),cased(3),cased(4),console.log(log.join());
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var log=[];function use(name){log.push(name)}function tested(x,y){x&&y||use(`and`),x||y||use(`or`)}function cased(a){a===3&&use(`three`);switch(a){case 4:use(`four`);case 5:use(`five`)}}tested(0,1);tested(1,0);tested(1,1);cased(3);cased(4);console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function use(name) {
	log.push(name);
}
function tested(x, y) {
	if (x ? y : 0);
	else use("and");
	if (x ? 1 : y);
	else use("or");
}
function cased(a) {
	switch (a) {
		case 3:
			use("three");
		case 2:
		case 1:
			break;
		default:
	}
	switch (a) {
		case 4:
			use("four");
		case 5:
			use("five");
	}
}
tested(0, 1);
tested(1, 0);
tested(1, 1);
cased(3);
cased(4);
console.log(log.join());

```
