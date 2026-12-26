## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] [[12,13] ][13,14] ;[14,15] const[16,21] name[22,26] =[27,28] ([29,30] name[30,35] )[35,36] =>[37,39] ([40,41] name[41,44] .[44,45] name[45,49] ([49,50] name[50,55] )[55,56] ,[56,57] name[58,63] )[63,64] ;[64,65] function[66,74] name[75,84] ([84,85] name[85,86] )[86,87] {[88,89] name[91,92] =[93,94] name[95,99] ([99,100] string[100,111|101,110]="parameter" )[111,112] ;[112,113] name[115,116] =[117,118] name[119,120] ;[120,121] }[122,123] function[124,132] name[133,138] ([138,139] )[139,140] {[141,142] var[144,147] name[148,149] =[150,151] name[152,156] ([156,157] string[157,164|158,163]="local" )[164,165] ;[165,166] name[168,169] =[170,171] name[172,173] ;[173,174] }[175,176] function[177,185] name[186,190] ([190,191] name[191,192] )[192,193] {[194,195] name[197,198] =[199,200] name[201,205] ([205,206] string[206,212|207,211]="read" )[212,213] ;[213,214] name[216,217] =[218,219] name[220,221] ;[221,222] return[224,230] name[231,232] ;[232,233] }[234,235] name[236,245] ([245,246] num[246,247] )[247,248] ;[248,249] name[250,255] ([255,256] )[256,257] ;[257,258] name[259,266] .[266,267] name[267,270] ([270,271] name[271,275] ([275,276] num[276,277] )[277,278] ,[278,279] name[280,283] .[283,284] name[284,288] ([288,289] )[289,290] )[290,291] ;[291,292] end=293
```

## parses: tree

```
Program[0,293] sourceType="module"
  body[0]: VariableDeclaration[0,15] kind="const"
    declarations: VariableDeclarator[6,14]
      id: Identifier[6,9] name="log"
      init: ArrayExpression[12,14]
  body[1]: VariableDeclaration[16,65] kind="const"
    declarations: VariableDeclarator[22,64]
      id: Identifier[22,26] name="call"
      init: ArrowFunctionExpression[29,64] expression
        params: Identifier[30,35] name="value"
        body: SequenceExpression[41,63]
          expressions[0]: CallExpression[41,56]
            callee: MemberExpression[41,49]
              object: Identifier[41,44] name="log"
              property: Identifier[45,49] name="push"
            arguments: Identifier[50,55] name="value"
          expressions[1]: Identifier[58,63] name="value"
  body[2]: FunctionDeclaration[66,123]
    id: Identifier[75,84] name="parameter"
    params: Identifier[85,86] name="a"
    body: BlockStatement[88,123]
      body[0]: ExpressionStatement[91,113]
        expression: AssignmentExpression[91,112] operator="="
          left: Identifier[91,92] name="a"
          right: CallExpression[95,112]
            callee: Identifier[95,99] name="call"
            arguments: Literal[100,111] value="parameter" raw="\"parameter\""
      body[1]: ExpressionStatement[115,121]
        expression: AssignmentExpression[115,120] operator="="
          left: Identifier[115,116] name="a"
          right: Identifier[119,120] name="a"
  body[3]: FunctionDeclaration[124,176]
    id: Identifier[133,138] name="local"
    body: BlockStatement[141,176]
      body[0]: VariableDeclaration[144,166] kind="var"
        declarations: VariableDeclarator[148,165]
          id: Identifier[148,149] name="a"
          init: CallExpression[152,165]
            callee: Identifier[152,156] name="call"
            arguments: Literal[157,164] value="local" raw="\"local\""
      body[1]: ExpressionStatement[168,174]
        expression: AssignmentExpression[168,173] operator="="
          left: Identifier[168,169] name="a"
          right: Identifier[172,173] name="a"
  body[4]: FunctionDeclaration[177,235]
    id: Identifier[186,190] name="read"
    params: Identifier[191,192] name="a"
    body: BlockStatement[194,235]
      body[0]: ExpressionStatement[197,214]
        expression: AssignmentExpression[197,213] operator="="
          left: Identifier[197,198] name="a"
          right: CallExpression[201,213]
            callee: Identifier[201,205] name="call"
            arguments: Literal[206,212] value="read" raw="\"read\""
      body[1]: ExpressionStatement[216,222]
        expression: AssignmentExpression[216,221] operator="="
          left: Identifier[216,217] name="a"
          right: Identifier[220,221] name="a"
      body[2]: ReturnStatement[224,233]
        argument: Identifier[231,232] name="a"
  body[5]: ExpressionStatement[236,249]
    expression: CallExpression[236,248]
      callee: Identifier[236,245] name="parameter"
      arguments: Literal[246,247] value=1 raw="1"
  body[6]: ExpressionStatement[250,258]
    expression: CallExpression[250,257]
      callee: Identifier[250,255] name="local"
  body[7]: ExpressionStatement[259,292]
    expression: CallExpression[259,291]
      callee: MemberExpression[259,270]
        object: Identifier[259,266] name="console"
        property: Identifier[267,270] name="log"
      arguments[0]: CallExpression[271,278]
        callee: Identifier[271,275] name="read"
        arguments: Literal[276,277] value=1 raw="1"
      arguments[1]: CallExpression[280,290]
        callee: MemberExpression[280,288]
          object: Identifier[280,283] name="log"
          property: Identifier[284,288] name="join"
```

## prints {"mode":"beautify"}: code

```
const log = [];
const call = (value) => (log.push(value), value);
function parameter(a) {
  a = call("parameter");
  a = a;
}
function local() {
  var a = call("local");
  a = a;
}
function read(a) {
  a = call("read");
  a = a;
  return a;
}
parameter(1);
local();
console.log(read(1), log.join());
```

## prints {"mode":"minify"}: code

```
const log=[];const call=value=>(log.push(value),value);function parameter(a){a=call("parameter");a=a}function local(){var a=call("local");a=a}function read(a){a=call("read");a=a;return a}parameter(1);local();console.log(read(1),log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
const log=[],call=value=>(log.push(value),value);function parameter(a){a=call("parameter")}function local(){call("local")}function read(a){return call("read")}parameter(1),local(),console.log(read(1),log.join());
```

## prints {"mode":"copy"}: code

```
const log = [];
const call = (value) => (log.push(value), value);
function parameter(a) {
	a = call("parameter");
	a = a;
}
function local() {
	var a = call("local");
	a = a;
}
function read(a) {
	a = call("read");
	a = a;
	return a;
}
parameter(1);
local();
console.log(read(1), log.join());

```
