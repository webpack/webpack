## tokenizes: tokens

```
comment[0,72|2,72|0,2]// const[73,78] name[79,82] =[83,84] [[85,86] ][86,87] ;[87,88] function[89,97] name[98,101] ([101,102] name[102,107] )[107,108] {[109,110] name[112,115] .[115,116] name[116,120] ([120,121] name[121,126] )[126,127] ;[127,128] }[129,130] function[131,139] name[140,148] ([148,149] )[149,150] {[151,152] if[154,156] ([157,158] ([158,159] name[159,162] ([162,163] string[163,173|164,172]="returned" )[173,174] ,[174,175] num[176,177] )[177,178] )[178,179] return[180,186] num[187,188] ;[188,189] return[191,197] num[198,199] ;[199,200] }[201,202] function[203,211] name[212,217] ([217,218] )[218,219] {[220,221] if[223,225] ([226,227] ([227,228] name[228,231] ([231,232] string[232,239|233,238]="other" )[239,240] ,[240,241] num[242,243] )[243,244] )[244,245] return[246,252] string[253,256|254,255]="a" ;[256,257] else[259,263] return[264,270] string[271,274|272,273]="b" ;[274,275] }[276,277] function[278,286] name[287,294] ([294,295] )[295,296] {[297,298] if[300,302] ([303,304] ([304,305] name[305,308] ([308,309] string[309,316|310,315]="first" )[316,317] ,[317,318] num[319,320] )[320,321] )[321,322] return[323,329] string[330,333|331,332]="a" ;[333,334] if[336,338] ([339,340] ([340,341] name[341,344] ([344,345] string[345,353|346,352]="second" )[353,354] ,[354,355] num[356,357] )[357,358] )[358,359] return[360,366] string[367,370|368,369]="b" ;[370,371] return[373,379] string[380,383|381,382]="c" ;[383,384] }[385,386] name[387,394] .[394,395] name[395,398] ([398,399] name[399,407] ([407,408] )[408,409] ,[409,410] name[411,416] ([416,417] )[417,418] ,[418,419] name[420,427] ([427,428] )[428,429] ,[429,430] name[431,434] .[434,435] name[435,439] ([439,440] )[440,441] )[441,442] ;[442,443] end=444
```

## parses: tree

```
Program[0,444] sourceType="module"
  body[0]: VariableDeclaration[73,88] kind="const"
    declarations: VariableDeclarator[79,87]
      id: Identifier[79,82] name="log"
      init: ArrayExpression[85,87]
  body[1]: FunctionDeclaration[89,130]
    id: Identifier[98,101] name="run"
    params: Identifier[102,107] name="value"
    body: BlockStatement[109,130]
      body: ExpressionStatement[112,128]
        expression: CallExpression[112,127]
          callee: MemberExpression[112,120]
            object: Identifier[112,115] name="log"
            property: Identifier[116,120] name="push"
          arguments: Identifier[121,126] name="value"
  body[2]: FunctionDeclaration[131,202]
    id: Identifier[140,148] name="returned"
    body: BlockStatement[151,202]
      body[0]: IfStatement[154,189]
        test: SequenceExpression[159,177]
          expressions[0]: CallExpression[159,174]
            callee: Identifier[159,162] name="run"
            arguments: Literal[163,173] value="returned" raw="\"returned\""
          expressions[1]: Literal[176,177] value=1 raw="1"
        consequent: ReturnStatement[180,189]
          argument: Literal[187,188] value=1 raw="1"
      body[1]: ReturnStatement[191,200]
        argument: Literal[198,199] value=2 raw="2"
  body[3]: FunctionDeclaration[203,277]
    id: Identifier[212,217] name="other"
    body: BlockStatement[220,277]
      body: IfStatement[223,275]
        test: SequenceExpression[228,243]
          expressions[0]: CallExpression[228,240]
            callee: Identifier[228,231] name="run"
            arguments: Literal[232,239] value="other" raw="\"other\""
          expressions[1]: Literal[242,243] value=0 raw="0"
        consequent: ReturnStatement[246,257]
          argument: Literal[253,256] value="a" raw="\"a\""
        alternate: ReturnStatement[264,275]
          argument: Literal[271,274] value="b" raw="\"b\""
  body[4]: FunctionDeclaration[278,386]
    id: Identifier[287,294] name="chained"
    body: BlockStatement[297,386]
      body[0]: IfStatement[300,334]
        test: SequenceExpression[305,320]
          expressions[0]: CallExpression[305,317]
            callee: Identifier[305,308] name="run"
            arguments: Literal[309,316] value="first" raw="\"first\""
          expressions[1]: Literal[319,320] value=0 raw="0"
        consequent: ReturnStatement[323,334]
          argument: Literal[330,333] value="a" raw="\"a\""
      body[1]: IfStatement[336,371]
        test: SequenceExpression[341,357]
          expressions[0]: CallExpression[341,354]
            callee: Identifier[341,344] name="run"
            arguments: Literal[345,353] value="second" raw="\"second\""
          expressions[1]: Literal[356,357] value=1 raw="1"
        consequent: ReturnStatement[360,371]
          argument: Literal[367,370] value="b" raw="\"b\""
      body[2]: ReturnStatement[373,384]
        argument: Literal[380,383] value="c" raw="\"c\""
  body[5]: ExpressionStatement[387,443]
    expression: CallExpression[387,442]
      callee: MemberExpression[387,398]
        object: Identifier[387,394] name="console"
        property: Identifier[395,398] name="log"
      arguments[0]: CallExpression[399,409]
        callee: Identifier[399,407] name="returned"
      arguments[1]: CallExpression[411,418]
        callee: Identifier[411,416] name="other"
      arguments[2]: CallExpression[420,429]
        callee: Identifier[420,427] name="chained"
      arguments[3]: CallExpression[431,441]
        callee: MemberExpression[431,439]
          object: Identifier[431,434] name="log"
          property: Identifier[435,439] name="join"
```

## prints {"mode":"beautify"}: code

```
const log = [];
function run(value) {
  log.push(value);
}
function returned() {
  if (run("returned"), 1) return 1;
  return 2;
}
function other() {
  if (run("other"), 0) return "a"; else return "b";
}
function chained() {
  if (run("first"), 0) return "a";
  if (run("second"), 1) return "b";
  return "c";
}
console.log(returned(), other(), chained(), log.join());
```

## prints {"mode":"minify"}: code

```
const log=[];function run(value){log.push(value)}function returned(){if(run("returned"),1)return 1;return 2}function other(){if(run("other"),0)return"a";else return"b"}function chained(){if(run("first"),0)return"a";if(run("second"),1)return"b";return"c"}console.log(returned(),other(),chained(),log.join());
```

## prints {"mode":"copy"}: code

```
// A call printing as the value a known test picks runs that test first.
const log = [];
function run(value) {
	log.push(value);
}
function returned() {
	if ((run("returned"), 1)) return 1;
	return 2;
}
function other() {
	if ((run("other"), 0)) return "a";
	else return "b";
}
function chained() {
	if ((run("first"), 0)) return "a";
	if ((run("second"), 1)) return "b";
	return "c";
}
console.log(returned(), other(), chained(), log.join());

```

## prints {"mode":"minify","sourceType":"module","compress":{},"mangle":true,"format":{"comments":{"fixture":"dropsComments"}}}: code

```
let n=[];function r(r){n.push(r)}console.log((r("returned"),1),(r("other"),"b"),(r("first"),r("second"),"b"),n.join());
```
