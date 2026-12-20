## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] )[14,15] {[16,17] var[19,22] name[23,28] =[29,30] num[31,32] ;[32,33] return[35,41] {[42,43] name[46,50] :[50,51] function[52,60] ([61,62] )[62,63] {[64,65] return[69,75] name[76,81] ++/--[81,83] ==/!=/===/!==[84,87] num[88,89] ;[89,90] }[93,94] ,[94,95] name[98,99] :[99,100] num[101,102] }[104,105] ;[105,106] }[107,108] function[109,117] name[118,136] ([136,137] name[137,138] ,[138,139] name[140,141] )[141,142] {[143,144] if[146,148] ([149,150] !/~[150,151] ([151,152] name[152,153] .[153,154] name[154,158] ([158,159] regexp[159,162|160,161]=/'/ )[162,163] ?[164,165] name[166,167] .[167,168] name[168,172] ([172,173] regexp[173,176|174,175]=/'/ )[176,177] :[178,179] name[180,181] .[181,182] name[182,183] )[183,184] )[184,185] name[186,187] ([187,188] )[188,189] ;[189,190] }[191,192] function[193,201] name[202,208] ([208,209] name[209,210] ,[210,211] name[212,213] )[213,214] {[215,216] if[218,220] ([221,222] name[222,223] .[223,224] name[224,228] ([228,229] regexp[229,232|230,231]=/'/ )[232,233] ||[234,236] name[237,238] .[238,239] name[239,243] ([243,244] regexp[244,247|245,246]=/'/ )[247,248] )[248,249] name[250,251] ([251,252] )[252,253] ;[253,254] }[255,256] function[257,265] name[266,277] ([277,278] name[278,279] ,[279,280] name[281,282] )[282,283] {[284,285] if[287,289] ([290,291] name[291,292] .[292,293] name[293,297] ([297,298] regexp[298,301|299,300]=/'/ )[301,302] ??[303,305] name[306,307] .[307,308] name[308,312] ([312,313] regexp[313,316|314,315]=/'/ )[316,317] )[317,318] name[319,320] ([320,321] )[321,322] ;[322,323] }[324,325] var[326,329] name[330,334] =[335,336] [[337,338] ][338,339] ;[339,340] function[341,349] name[350,353] ([353,354] name[354,358] )[358,359] {[360,361] return[363,369] function[370,378] ([379,380] )[380,381] {[382,383] name[386,390] .[390,391] name[391,395] ([395,396] name[396,400] )[400,401] ;[401,402] }[404,405] ;[405,406] }[407,408] name[409,427] ([427,428] name[428,432] ([432,433] )[433,434] ,[434,435] name[436,439] ([439,440] string[440,449|441,448]="negated" )[449,450] )[450,451] ;[451,452] name[453,459] ([459,460] name[460,464] ([464,465] )[465,466] ,[466,467] name[468,471] ([471,472] string[472,476|473,475]="or" )[476,477] )[477,478] ;[478,479] name[480,491] ([491,492] name[492,496] ([496,497] )[497,498] ,[498,499] name[500,503] ([503,504] string[504,513|505,512]="nullish" )[513,514] )[514,515] ;[515,516] name[517,524] .[524,525] name[525,528] ([528,529] name[529,533] .[533,534] name[534,538] ([538,539] )[539,540] )[540,541] ;[541,542] end=543
```

## parses: tree

```
Program[0,543] sourceType="module"
  body[0]: FunctionDeclaration[0,108]
    id: Identifier[9,13] name="once"
    body: BlockStatement[16,108]
      body[0]: VariableDeclaration[19,33] kind="var"
        declarations: VariableDeclarator[23,32]
          id: Identifier[23,28] name="calls"
          init: Literal[31,32] value=0 raw="0"
      body[1]: ReturnStatement[35,106]
        argument: ObjectExpression[42,105]
          properties[0]: Property[46,94] kind="init"
            key: Identifier[46,50] name="test"
            value: FunctionExpression[52,94]
              body: BlockStatement[64,94]
                body: ReturnStatement[69,90]
                  argument: BinaryExpression[76,89] operator="==="
                    left: UpdateExpression[76,83] operator="++"
                      argument: Identifier[76,81] name="calls"
                    right: Literal[88,89] value=0 raw="0"
          properties[1]: Property[98,102] kind="init"
            key: Identifier[98,99] name="c"
            value: Literal[101,102] value=1 raw="1"
  body[1]: FunctionDeclaration[109,192]
    id: Identifier[118,136] name="negatedConditional"
    params[0]: Identifier[137,138] name="s"
    params[1]: Identifier[140,141] name="d"
    body: BlockStatement[143,192]
      body: IfStatement[146,190]
        test: UnaryExpression[150,184] prefix operator="!"
          argument: ConditionalExpression[152,183]
            test: CallExpression[152,163]
              callee: MemberExpression[152,158]
                object: Identifier[152,153] name="s"
                property: Identifier[154,158] name="test"
              arguments: Literal[159,162] raw="/'/"
            consequent: CallExpression[166,177]
              callee: MemberExpression[166,172]
                object: Identifier[166,167] name="s"
                property: Identifier[168,172] name="test"
              arguments: Literal[173,176] raw="/'/"
            alternate: MemberExpression[180,183]
              object: Identifier[180,181] name="s"
              property: Identifier[182,183] name="c"
        consequent: ExpressionStatement[186,190]
          expression: CallExpression[186,189]
            callee: Identifier[186,187] name="d"
  body[2]: FunctionDeclaration[193,256]
    id: Identifier[202,208] name="orTest"
    params[0]: Identifier[209,210] name="s"
    params[1]: Identifier[212,213] name="d"
    body: BlockStatement[215,256]
      body: IfStatement[218,254]
        test: LogicalExpression[222,248] operator="||"
          left: CallExpression[222,233]
            callee: MemberExpression[222,228]
              object: Identifier[222,223] name="s"
              property: Identifier[224,228] name="test"
            arguments: Literal[229,232] raw="/'/"
          right: CallExpression[237,248]
            callee: MemberExpression[237,243]
              object: Identifier[237,238] name="s"
              property: Identifier[239,243] name="test"
            arguments: Literal[244,247] raw="/'/"
        consequent: ExpressionStatement[250,254]
          expression: CallExpression[250,253]
            callee: Identifier[250,251] name="d"
  body[3]: FunctionDeclaration[257,325]
    id: Identifier[266,277] name="nullishTest"
    params[0]: Identifier[278,279] name="s"
    params[1]: Identifier[281,282] name="d"
    body: BlockStatement[284,325]
      body: IfStatement[287,323]
        test: LogicalExpression[291,317] operator="??"
          left: CallExpression[291,302]
            callee: MemberExpression[291,297]
              object: Identifier[291,292] name="s"
              property: Identifier[293,297] name="test"
            arguments: Literal[298,301] raw="/'/"
          right: CallExpression[306,317]
            callee: MemberExpression[306,312]
              object: Identifier[306,307] name="s"
              property: Identifier[308,312] name="test"
            arguments: Literal[313,316] raw="/'/"
        consequent: ExpressionStatement[319,323]
          expression: CallExpression[319,322]
            callee: Identifier[319,320] name="d"
  body[4]: VariableDeclaration[326,340] kind="var"
    declarations: VariableDeclarator[330,339]
      id: Identifier[330,334] name="runs"
      init: ArrayExpression[337,339]
  body[5]: FunctionDeclaration[341,408]
    id: Identifier[350,353] name="run"
    params: Identifier[354,358] name="name"
    body: BlockStatement[360,408]
      body: ReturnStatement[363,406]
        argument: FunctionExpression[370,405]
          body: BlockStatement[382,405]
            body: ExpressionStatement[386,402]
              expression: CallExpression[386,401]
                callee: MemberExpression[386,395]
                  object: Identifier[386,390] name="runs"
                  property: Identifier[391,395] name="push"
                arguments: Identifier[396,400] name="name"
  body[6]: ExpressionStatement[409,452]
    expression: CallExpression[409,451]
      callee: Identifier[409,427] name="negatedConditional"
      arguments[0]: CallExpression[428,434]
        callee: Identifier[428,432] name="once"
      arguments[1]: CallExpression[436,450]
        callee: Identifier[436,439] name="run"
        arguments: Literal[440,449] value="negated" raw="\"negated\""
  body[7]: ExpressionStatement[453,479]
    expression: CallExpression[453,478]
      callee: Identifier[453,459] name="orTest"
      arguments[0]: CallExpression[460,466]
        callee: Identifier[460,464] name="once"
      arguments[1]: CallExpression[468,477]
        callee: Identifier[468,471] name="run"
        arguments: Literal[472,476] value="or" raw="\"or\""
  body[8]: ExpressionStatement[480,516]
    expression: CallExpression[480,515]
      callee: Identifier[480,491] name="nullishTest"
      arguments[0]: CallExpression[492,498]
        callee: Identifier[492,496] name="once"
      arguments[1]: CallExpression[500,514]
        callee: Identifier[500,503] name="run"
        arguments: Literal[504,513] value="nullish" raw="\"nullish\""
  body[9]: ExpressionStatement[517,542]
    expression: CallExpression[517,541]
      callee: MemberExpression[517,528]
        object: Identifier[517,524] name="console"
        property: Identifier[525,528] name="log"
      arguments: CallExpression[529,540]
        callee: MemberExpression[529,538]
          object: Identifier[529,533] name="runs"
          property: Identifier[534,538] name="join"
```

## prints {"mode":"beautify"}: code

```
function once() {
  var calls = 0;
  return {
    test: function () {
      return calls++ === 0;
    },
    c: 1,
  };
}
function negatedConditional(s, d) {
  if (!(s.test(/'/) ? s.test(/'/) : s.c)) d();
}
function orTest(s, d) {
  if (s.test(/'/) || s.test(/'/)) d();
}
function nullishTest(s, d) {
  if (s.test(/'/) ?? s.test(/'/)) d();
}
var runs = [];
function run(name) {
  return function () {
    runs.push(name);
  };
}
negatedConditional(once(), run("negated"));
orTest(once(), run("or"));
nullishTest(once(), run("nullish"));
console.log(runs.join());
```

## prints {"mode":"minify"}: code

```
function once(){var calls=0;return{test:function(){return calls++===0},c:1}}function negatedConditional(s,d){if(!(s.test(/'/)?s.test(/'/):s.c))d()}function orTest(s,d){if(s.test(/'/)||s.test(/'/))d()}function nullishTest(s,d){if(s.test(/'/)??s.test(/'/))d()}var runs=[];function run(name){return function(){runs.push(name)}}negatedConditional(once(),run("negated"));orTest(once(),run("or"));nullishTest(once(),run("nullish"));console.log(runs.join());
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function once(){var n=0;return{test:function(){return n++===0},c:1}}function negatedConditional(n,t){!(n.test(/'/)?n.test(/'/):n.c)&&t()}function orTest(n,t){if(n.test(/'/)||n.test(/'/))t()}function nullishTest(n,t){if(n.test(/'/)??n.test(/'/))t()}var runs=[];function run(n){return function(){runs.push(n)}}negatedConditional(once(),run("negated")),orTest(once(),run("or")),nullishTest(once(),run("nullish")),console.log(runs.join());
```

## prints {"mode":"copy"}: code

```
function once() {
	var calls = 0;
	return {
		test: function () {
			return calls++ === 0;
		},
		c: 1
	};
}
function negatedConditional(s, d) {
	if (!(s.test(/'/) ? s.test(/'/) : s.c)) d();
}
function orTest(s, d) {
	if (s.test(/'/) || s.test(/'/)) d();
}
function nullishTest(s, d) {
	if (s.test(/'/) ?? s.test(/'/)) d();
}
var runs = [];
function run(name) {
	return function () {
		runs.push(name);
	};
}
negatedConditional(once(), run("negated"));
orTest(once(), run("or"));
nullishTest(once(), run("nullish"));
console.log(runs.join());

```
