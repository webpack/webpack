## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] num[12,13] ;[13,14] function[15,23] name[24,29] ([29,30] )[30,31] {[32,33] name[35,40] ++/--[40,42] ;[42,43] return[45,51] name[52,57] </>/<=/>=[58,59] num[60,61] ;[61,62] }[63,64] function[65,73] name[74,79] ([79,80] )[80,81] {[82,83] if[85,87] ([88,89] name[89,94] ([94,95] )[95,96] )[96,97] return[98,104] ;[104,105] do[107,109] num[110,111] ;[111,112] while[114,119] ([120,121] num[121,122] )[122,123] ;[123,124] }[125,126] function[127,135] name[136,142] ([142,143] name[143,146] )[146,147] {[148,149] if[151,153] ([154,155] name[155,160] ([160,161] )[161,162] )[162,163] return[164,170] ;[170,171] do[173,175] {[176,177] }[177,178] while[179,184] ([185,186] false[186,191] )[191,192] ;[192,193] name[195,198] .[198,199] name[199,203] ([203,204] name[204,209] )[209,210] ;[210,211] }[212,213] var[214,217] name[218,221] =[222,223] [[224,225] ][225,226] ;[226,227] name[228,233] ([233,234] )[234,235] ;[235,236] name[237,242] ([242,243] )[243,244] ;[244,245] name[246,252] ([252,253] name[253,256] )[256,257] ;[257,258] name[259,266] .[266,267] name[267,270] ([270,271] name[271,276] ,[276,277] name[278,281] )[281,282] ;[282,283] end=284
```

## parses: tree

```
Program[0,284] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,9] name="calls"
      init: Literal[12,13] value=0 raw="0"
  body[1]: FunctionDeclaration[15,64]
    id: Identifier[24,29] name="check"
    body: BlockStatement[32,64]
      body[0]: ExpressionStatement[35,43]
        expression: UpdateExpression[35,42] operator="++"
          argument: Identifier[35,40] name="calls"
      body[1]: ReturnStatement[45,62]
        argument: BinaryExpression[52,61] operator=">"
          left: Identifier[52,57] name="calls"
          right: Literal[60,61] value=1 raw="1"
  body[2]: FunctionDeclaration[65,126]
    id: Identifier[74,79] name="alone"
    body: BlockStatement[82,126]
      body[0]: IfStatement[85,105]
        test: CallExpression[89,96]
          callee: Identifier[89,94] name="check"
        consequent: ReturnStatement[98,105]
      body[1]: DoWhileStatement[107,124]
        body: ExpressionStatement[110,112]
          expression: Literal[110,111] value=0 raw="0"
        test: Literal[121,122] value=0 raw="0"
  body[3]: FunctionDeclaration[127,213]
    id: Identifier[136,142] name="before"
    params: Identifier[143,146] name="log"
    body: BlockStatement[148,213]
      body[0]: IfStatement[151,171]
        test: CallExpression[155,162]
          callee: Identifier[155,160] name="check"
        consequent: ReturnStatement[164,171]
      body[1]: DoWhileStatement[173,193]
        body: BlockStatement[176,178]
        test: Literal[186,191] value=false raw="false"
      body[2]: ExpressionStatement[195,211]
        expression: CallExpression[195,210]
          callee: MemberExpression[195,203]
            object: Identifier[195,198] name="log"
            property: Identifier[199,203] name="push"
          arguments: Identifier[204,209] name="calls"
  body[4]: VariableDeclaration[214,227] kind="var"
    declarations: VariableDeclarator[218,226]
      id: Identifier[218,221] name="log"
      init: ArrayExpression[224,226]
  body[5]: ExpressionStatement[228,236]
    expression: CallExpression[228,235]
      callee: Identifier[228,233] name="alone"
  body[6]: ExpressionStatement[237,245]
    expression: CallExpression[237,244]
      callee: Identifier[237,242] name="alone"
  body[7]: ExpressionStatement[246,258]
    expression: CallExpression[246,257]
      callee: Identifier[246,252] name="before"
      arguments: Identifier[253,256] name="log"
  body[8]: ExpressionStatement[259,283]
    expression: CallExpression[259,282]
      callee: MemberExpression[259,270]
        object: Identifier[259,266] name="console"
        property: Identifier[267,270] name="log"
      arguments[0]: Identifier[271,276] name="calls"
      arguments[1]: Identifier[278,281] name="log"
```

## prints {"mode":"beautify"}: code

```
var calls = 0;
function check() {
  calls++;
  return calls > 1;
}
function alone() {
  if (check()) return;
  do {
    0;
  } while (0);
}
function before(log) {
  if (check()) return;
  do {} while (false);
  log.push(calls);
}
var log = [];
alone();
alone();
before(log);
console.log(calls, log);
```

## prints {"mode":"minify"}: code

```
var calls=0;function check(){calls++;return calls>1}function alone(){if(check())return;do{0}while(0)}function before(log){if(check())return;do{}while(false);log.push(calls)}var log=[];alone();alone();before(log);console.log(calls,log);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var calls=0;function check(){return calls++,calls>1}function alone(){check()}function before(log){check()||log.push(calls)}var log=[];alone(),alone(),before(log),console.log(calls,log);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var calls=0;function check(){return calls++,calls>1}function alone(){check()}function before(l){check()||l.push(calls)}var log=[];alone(),alone(),before(log),console.log(calls,log);
```

## prints {"mode":"copy"}: code

```
var calls = 0;
function check() {
	calls++;
	return calls > 1;
}
function alone() {
	if (check()) return;
	do 0;
	while (0);
}
function before(log) {
	if (check()) return;
	do {} while (false);
	log.push(calls);
}
var log = [];
alone();
alone();
before(log);
console.log(calls, log);

```
