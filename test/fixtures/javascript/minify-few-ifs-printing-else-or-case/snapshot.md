## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,26] ([26,27] name[27,31] )[31,32] {[33,34] name[36,39] .[39,40] name[40,44] ([44,45] name[45,49] )[49,50] ;[50,51] return[53,59] name[60,63] .[63,64] name[64,70] ;[70,71] }[72,73] function[74,82] name[83,88] ([88,89] name[89,90] ,[90,91] name[92,93] )[93,94] {[95,96] if[98,100] ([101,102] !/~[102,103] !/~[103,104] name[104,105] )[105,106] {[107,108] }[110,111] else[112,116] name[117,120] ([120,121] string[121,129|122,128]="double" )[129,130] ;[130,131] if[133,135] ([136,137] name[137,138] )[138,139] debugger[140,148] ;[148,149] else[151,155] name[156,159] ([159,160] string[160,170|161,169]="debugger" )[170,171] ;[171,172] }[173,174] function[175,183] name[184,189] ([189,190] name[190,191] ,[191,192] name[193,194] )[194,195] {[196,197] switch[199,205] ([206,207] name[207,208] )[208,209] {[210,211] case[214,218] num[219,220] :[220,221] name[225,228] ([228,229] string[229,234|230,233]="one" )[234,235] ;[235,236] break[240,245] ;[245,246] }[248,249] switch[251,257] ([258,259] ([259,260] name[260,263] ([263,264] string[264,271|265,270]="first" )[271,272] ,[272,273] name[274,275] )[275,276] )[276,277] {[278,279] case[282,286] num[287,288] :[288,289] name[293,296] ([296,297] string[297,302|298,301]="two" )[302,303] ;[303,304] }[306,307] return[309,315] name[316,317] ;[317,318] }[319,320] name[321,326] ([326,327] num[327,328] ,[328,329] num[330,331] )[331,332] ;[332,333] name[334,339] ([339,340] num[340,341] ,[341,342] num[343,344] )[344,345] ;[345,346] name[347,352] ([352,353] num[353,354] ,[354,355] num[356,357] )[357,358] ;[358,359] name[360,365] ([365,366] num[366,367] ,[367,368] num[369,370] )[370,371] ;[371,372] name[373,380] .[380,381] name[381,384] ([384,385] name[385,388] .[388,389] name[389,393] ([393,394] )[394,395] )[395,396] ;[396,397] end=398
```

## parses: tree

```
Program[0,398] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,73]
    id: Identifier[23,26] name="use"
    params: Identifier[27,31] name="name"
    body: BlockStatement[33,73]
      body[0]: ExpressionStatement[36,51]
        expression: CallExpression[36,50]
          callee: MemberExpression[36,44]
            object: Identifier[36,39] name="log"
            property: Identifier[40,44] name="push"
          arguments: Identifier[45,49] name="name"
      body[1]: ReturnStatement[53,71]
        argument: MemberExpression[60,70]
          object: Identifier[60,63] name="log"
          property: Identifier[64,70] name="length"
  body[2]: FunctionDeclaration[74,174]
    id: Identifier[83,88] name="elsed"
    params[0]: Identifier[89,90] name="a"
    params[1]: Identifier[92,93] name="b"
    body: BlockStatement[95,174]
      body[0]: IfStatement[98,131]
        test: UnaryExpression[102,105] prefix operator="!"
          argument: UnaryExpression[103,105] prefix operator="!"
            argument: Identifier[104,105] name="a"
        consequent: BlockStatement[107,111]
        alternate: ExpressionStatement[117,131]
          expression: CallExpression[117,130]
            callee: Identifier[117,120] name="use"
            arguments: Literal[121,129] value="double" raw="\"double\""
      body[1]: IfStatement[133,172]
        test: Identifier[137,138] name="b"
        consequent: DebuggerStatement[140,149]
        alternate: ExpressionStatement[156,172]
          expression: CallExpression[156,171]
            callee: Identifier[156,159] name="use"
            arguments: Literal[160,170] value="debugger" raw="\"debugger\""
  body[3]: FunctionDeclaration[175,320]
    id: Identifier[184,189] name="cased"
    params[0]: Identifier[190,191] name="x"
    params[1]: Identifier[193,194] name="y"
    body: BlockStatement[196,320]
      body[0]: SwitchStatement[199,249]
        discriminant: Identifier[207,208] name="x"
        cases: SwitchCase[214,246]
          test: Literal[219,220] value=1 raw="1"
          consequent[0]: ExpressionStatement[225,236]
            expression: CallExpression[225,235]
              callee: Identifier[225,228] name="use"
              arguments: Literal[229,234] value="one" raw="\"one\""
          consequent[1]: BreakStatement[240,246]
      body[1]: SwitchStatement[251,307]
        discriminant: SequenceExpression[260,275]
          expressions[0]: CallExpression[260,272]
            callee: Identifier[260,263] name="use"
            arguments: Literal[264,271] value="first" raw="\"first\""
          expressions[1]: Identifier[274,275] name="y"
        cases: SwitchCase[282,304]
          test: Literal[287,288] value=2 raw="2"
          consequent: ExpressionStatement[293,304]
            expression: CallExpression[293,303]
              callee: Identifier[293,296] name="use"
              arguments: Literal[297,302] value="two" raw="\"two\""
      body[2]: ReturnStatement[309,318]
        argument: Identifier[316,317] name="x"
  body[4]: ExpressionStatement[321,333]
    expression: CallExpression[321,332]
      callee: Identifier[321,326] name="elsed"
      arguments[0]: Literal[327,328] value=0 raw="0"
      arguments[1]: Literal[330,331] value=1 raw="1"
  body[5]: ExpressionStatement[334,346]
    expression: CallExpression[334,345]
      callee: Identifier[334,339] name="elsed"
      arguments[0]: Literal[340,341] value=1 raw="1"
      arguments[1]: Literal[343,344] value=0 raw="0"
  body[6]: ExpressionStatement[347,359]
    expression: CallExpression[347,358]
      callee: Identifier[347,352] name="cased"
      arguments[0]: Literal[353,354] value=1 raw="1"
      arguments[1]: Literal[356,357] value=2 raw="2"
  body[7]: ExpressionStatement[360,372]
    expression: CallExpression[360,371]
      callee: Identifier[360,365] name="cased"
      arguments[0]: Literal[366,367] value=0 raw="0"
      arguments[1]: Literal[369,370] value=0 raw="0"
  body[8]: ExpressionStatement[373,397]
    expression: CallExpression[373,396]
      callee: MemberExpression[373,384]
        object: Identifier[373,380] name="console"
        property: Identifier[381,384] name="log"
      arguments: CallExpression[385,395]
        callee: MemberExpression[385,393]
          object: Identifier[385,388] name="log"
          property: Identifier[389,393] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function use(name) {
  log.push(name);
  return log.length;
}
function elsed(a, b) {
  if (!!a) {} else use("double");
  if (b) debugger; else use("debugger");
}
function cased(x, y) {
  switch (x) {
    case 1:
      use("one");
      break;
  }
  switch (use("first"), y) {
    case 2:
      use("two");
  }
  return x;
}
elsed(0, 1);
elsed(1, 0);
cased(1, 2);
cased(0, 0);
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function use(name){log.push(name);return log.length}function elsed(a,b){if(!!a){}else use("double");if(b)debugger;else use("debugger")}function cased(x,y){switch(x){case 1:use("one");break}switch(use("first"),y){case 2:use("two")}return x}elsed(0,1);elsed(1,0);cased(1,2);cased(0,0);console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function use(name){return log.push(name),log.length}function elsed(a,b){a||use("double"),b||use("debugger")}function cased(x,y){return x===1&&use("one"),use("first"),y===2&&use("two"),x}elsed(0,1),elsed(1,0),cased(1,2),cased(0,0),console.log(log.join());
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var log=[];function use(name){return log.push(name),log.length}function elsed(a,b){a||use(`double`),b||use(`debugger`)}function cased(x,y){return x===1&&use(`one`),use(`first`),y===2&&use(`two`),x}elsed(0,1),elsed(1,0),cased(1,2),cased(0,0),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function use(name) {
	log.push(name);
	return log.length;
}
function elsed(a, b) {
	if (!!a) {
	} else use("double");
	if (b) debugger;
	else use("debugger");
}
function cased(x, y) {
	switch (x) {
		case 1:
			use("one");
			break;
	}
	switch ((use("first"), y)) {
		case 2:
			use("two");
	}
	return x;
}
elsed(0, 1);
elsed(1, 0);
cased(1, 2);
cased(0, 0);
console.log(log.join());

```
