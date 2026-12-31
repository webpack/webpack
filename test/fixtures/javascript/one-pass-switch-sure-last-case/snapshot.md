## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,26] ([26,27] )[27,28] {[29,30] name[32,35] .[35,36] name[36,40] ([40,41] string[41,46|42,45]="bar" )[46,47] ;[47,48] return[50,56] num[57,58] ;[58,59] }[60,61] function[62,70] name[71,74] ([74,75] )[75,76] {[77,78] name[80,83] .[83,84] name[84,88] ([88,89] string[89,94|90,93]="one" )[94,95] ;[95,96] return[98,104] num[105,106] ;[106,107] }[108,109] var[110,113] name[114,115] =[116,117] num[118,119] ;[119,120] switch[121,127] ([128,129] num[129,130] )[130,131] {[132,133] case[135,139] num[140,141] :[141,142] var[145,148] name[149,150] =[151,152] num[153,154] ;[154,155] case[157,161] name[162,165] ([165,166] )[166,167] :[167,168] default[170,177] :[177,178] case[180,184] name[185,188] ([188,189] )[189,190] :[190,191] case[193,197] num[198,199] :[199,200] name[203,210] .[210,211] name[211,214] ([214,215] name[215,216] ,[216,217] name[218,219] ,[219,220] name[221,224] .[224,225] name[225,229] ([229,230] )[230,231] )[231,232] ;[232,233] }[234,235] switch[236,242] ([243,244] num[244,245] )[245,246] {[247,248] case[250,254] name[255,258] ([258,259] )[259,260] :[260,261] case[263,267] name[268,271] ([271,272] )[272,273] :[273,274] case[276,280] num[281,282] :[282,283] name[286,293] .[293,294] name[294,297] ([297,298] string[298,307|299,306]="matched" ,[307,308] name[309,312] .[312,313] name[313,317] ([317,318] )[318,319] )[319,320] ;[320,321] break[324,329] ;[329,330] }[331,332] switch[333,339] ([340,341] name[341,344] ([344,345] )[345,346] )[346,347] {[348,349] case[351,355] name[356,359] ([359,360] )[360,361] :[361,362] case[364,368] num[369,370] :[370,371] name[374,381] .[381,382] name[382,385] ([385,386] string[386,395|387,394]="unknown" ,[395,396] name[397,400] .[400,401] name[401,405] ([405,406] )[406,407] )[407,408] ;[408,409] }[410,411] end=412
```

## parses: tree

```
Program[0,412] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,61]
    id: Identifier[23,26] name="bar"
    body: BlockStatement[29,61]
      body[0]: ExpressionStatement[32,48]
        expression: CallExpression[32,47]
          callee: MemberExpression[32,40]
            object: Identifier[32,35] name="log"
            property: Identifier[36,40] name="push"
          arguments: Literal[41,46] value="bar" raw="\"bar\""
      body[1]: ReturnStatement[50,59]
        argument: Literal[57,58] value=0 raw="0"
  body[2]: FunctionDeclaration[62,109]
    id: Identifier[71,74] name="one"
    body: BlockStatement[77,109]
      body[0]: ExpressionStatement[80,96]
        expression: CallExpression[80,95]
          callee: MemberExpression[80,88]
            object: Identifier[80,83] name="log"
            property: Identifier[84,88] name="push"
          arguments: Literal[89,94] value="one" raw="\"one\""
      body[1]: ReturnStatement[98,107]
        argument: Literal[105,106] value=1 raw="1"
  body[3]: VariableDeclaration[110,120] kind="var"
    declarations: VariableDeclarator[114,119]
      id: Identifier[114,115] name="x"
      init: Literal[118,119] value=5 raw="5"
  body[4]: SwitchStatement[121,235]
    discriminant: Literal[129,130] value=1 raw="1"
    cases[0]: SwitchCase[135,155]
      test: Literal[140,141] value=0 raw="0"
      consequent: VariableDeclaration[145,155] kind="var"
        declarations: VariableDeclarator[149,154]
          id: Identifier[149,150] name="y"
          init: Literal[153,154] value=1 raw="1"
    cases[1]: SwitchCase[157,168]
      test: CallExpression[162,167]
        callee: Identifier[162,165] name="bar"
    cases[2]: SwitchCase[170,178]
    cases[3]: SwitchCase[180,191]
      test: CallExpression[185,190]
        callee: Identifier[185,188] name="bar"
    cases[4]: SwitchCase[193,233]
      test: Literal[198,199] value=1 raw="1"
      consequent: ExpressionStatement[203,233]
        expression: CallExpression[203,232]
          callee: MemberExpression[203,214]
            object: Identifier[203,210] name="console"
            property: Identifier[211,214] name="log"
          arguments[0]: Identifier[215,216] name="x"
          arguments[1]: Identifier[218,219] name="y"
          arguments[2]: CallExpression[221,231]
            callee: MemberExpression[221,229]
              object: Identifier[221,224] name="log"
              property: Identifier[225,229] name="join"
  body[5]: SwitchStatement[236,332]
    discriminant: Literal[244,245] value=1 raw="1"
    cases[0]: SwitchCase[250,261]
      test: CallExpression[255,260]
        callee: Identifier[255,258] name="one"
    cases[1]: SwitchCase[263,274]
      test: CallExpression[268,273]
        callee: Identifier[268,271] name="bar"
    cases[2]: SwitchCase[276,330]
      test: Literal[281,282] value=1 raw="1"
      consequent[0]: ExpressionStatement[286,321]
        expression: CallExpression[286,320]
          callee: MemberExpression[286,297]
            object: Identifier[286,293] name="console"
            property: Identifier[294,297] name="log"
          arguments[0]: Literal[298,307] value="matched" raw="\"matched\""
          arguments[1]: CallExpression[309,319]
            callee: MemberExpression[309,317]
              object: Identifier[309,312] name="log"
              property: Identifier[313,317] name="join"
      consequent[1]: BreakStatement[324,330]
  body[6]: SwitchStatement[333,411]
    discriminant: CallExpression[341,346]
      callee: Identifier[341,344] name="one"
    cases[0]: SwitchCase[351,362]
      test: CallExpression[356,361]
        callee: Identifier[356,359] name="bar"
    cases[1]: SwitchCase[364,409]
      test: Literal[369,370] value=1 raw="1"
      consequent: ExpressionStatement[374,409]
        expression: CallExpression[374,408]
          callee: MemberExpression[374,385]
            object: Identifier[374,381] name="console"
            property: Identifier[382,385] name="log"
          arguments[0]: Literal[386,395] value="unknown" raw="\"unknown\""
          arguments[1]: CallExpression[397,407]
            callee: MemberExpression[397,405]
              object: Identifier[397,400] name="log"
              property: Identifier[401,405] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function bar() {
  log.push("bar");
  return 0;
}
function one() {
  log.push("one");
  return 1;
}
var x = 5;
switch (1) {
  case 0:
    var y = 1;
  case bar():
  default:
  case bar():
  case 1:
    console.log(x, y, log.join());
}
switch (1) {
  case one():
  case bar():
  case 1:
    console.log("matched", log.join());
    break;
}
switch (one()) {
  case bar():
  case 1:
    console.log("unknown", log.join());
}
```

## prints {"mode":"minify"}: code

```
var log=[];function bar(){log.push("bar");return 0}function one(){log.push("one");return 1}var x=5;switch(1){case 0:var y=1;case bar():default:case bar():case 1:console.log(x,y,log.join())}switch(1){case one():case bar():case 1:console.log("matched",log.join());break}switch(one()){case bar():case 1:console.log("unknown",log.join())}
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var log=[];function bar(){return log.push("bar"),0}function one(){return log.push("one"),1}switch(1){case bar():case bar():}console.log(5,void 0,log.join());switch(1){case one():case bar():}console.log("matched",log.join());switch(one()){case bar():case 1:console.log("unknown",log.join())}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[],y;function bar(){return log.push("bar"),0}function one(){return log.push("one"),1}var x=5;switch(1){case bar():case bar():}console.log(x,y,log.join());switch(1){case one():case bar():}console.log("matched",log.join());switch(one()){case bar():case 1:console.log("unknown",log.join())}
```

## prints {"mode":"copy"}: code

```
var log = [];
function bar() {
	log.push("bar");
	return 0;
}
function one() {
	log.push("one");
	return 1;
}
var x = 5;
switch (1) {
	case 0:
		var y = 1;
	case bar():
	default:
	case bar():
	case 1:
		console.log(x, y, log.join());
}
switch (1) {
	case one():
	case bar():
	case 1:
		console.log("matched", log.join());
		break;
}
switch (one()) {
	case bar():
	case 1:
		console.log("unknown", log.join());
}

```
