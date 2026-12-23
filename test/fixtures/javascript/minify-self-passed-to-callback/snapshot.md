## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] function[14,22] name[23,30] ([30,31] name[31,33] )[33,34] {[35,36] return[38,44] name[45,47] ;[47,48] }[49,50] function[51,59] name[60,64] ([64,65] )[65,66] {[67,68] function[70,78] name[79,82] ([82,83] )[83,84] {[85,86] return[89,95] name[96,103] ([103,104] name[104,107] )[107,108] ;[108,109] }[111,112] const[114,119] name[120,125] =[126,127] name[128,131] ([131,132] )[132,133] ;[133,134] return[136,142] name[143,148] ([148,149] )[149,150] ==/!=/===/!==[151,154] name[155,160] ;[160,161] }[162,163] function[164,172] name[173,181] ([181,182] )[182,183] {[184,185] function[187,195] name[196,199] ([199,200] )[200,201] {[202,203] return[206,212] name[213,220] ([220,221] name[221,224] )[224,225] ;[225,226] }[228,229] const[231,236] name[237,243] =[244,245] [[246,247] ][247,248] ;[248,249] for[251,254] ([255,256] name[256,259] name[260,261] =[262,263] num[264,265] ;[265,266] name[267,268] </>/<=/>=[269,270] num[271,272] ;[272,273] name[274,275] ++/--[275,277] )[277,278] name[279,285] .[285,286] name[286,290] ([290,291] name[291,294] ([294,295] )[295,296] )[296,297] ;[297,298] return[300,306] name[307,313] [[313,314] num[314,315] ][315,316] ==/!=/===/!==[317,320] name[321,327] [[327,328] num[328,329] ][329,330] ;[330,331] }[332,333] name[334,341] .[341,342] name[342,345] ([345,346] name[346,350] ([350,351] )[351,352] ,[352,353] name[354,362] ([362,363] )[363,364] )[364,365] ;[365,366] end=367
```

## parses: tree

```
Program[0,367] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: FunctionDeclaration[14,50]
    id: Identifier[23,30] name="capture"
    params: Identifier[31,33] name="fn"
    body: BlockStatement[35,50]
      body: ReturnStatement[38,48]
        argument: Identifier[45,47] name="fn"
  body[2]: FunctionDeclaration[51,163]
    id: Identifier[60,64] name="once"
    body: BlockStatement[67,163]
      body[0]: FunctionDeclaration[70,112]
        id: Identifier[79,82] name="run"
        body: BlockStatement[85,112]
          body: ReturnStatement[89,109]
            argument: CallExpression[96,108]
              callee: Identifier[96,103] name="capture"
              arguments: Identifier[104,107] name="run"
      body[1]: VariableDeclaration[114,134] kind="const"
        declarations: VariableDeclarator[120,133]
          id: Identifier[120,125] name="saved"
          init: CallExpression[128,133]
            callee: Identifier[128,131] name="run"
      body[2]: ReturnStatement[136,161]
        argument: BinaryExpression[143,160] operator="==="
          left: CallExpression[143,150]
            callee: Identifier[143,148] name="saved"
          right: Identifier[155,160] name="saved"
  body[3]: FunctionDeclaration[164,333]
    id: Identifier[173,181] name="repeated"
    body: BlockStatement[184,333]
      body[0]: FunctionDeclaration[187,229]
        id: Identifier[196,199] name="run"
        body: BlockStatement[202,229]
          body: ReturnStatement[206,226]
            argument: CallExpression[213,225]
              callee: Identifier[213,220] name="capture"
              arguments: Identifier[221,224] name="run"
      body[1]: VariableDeclaration[231,249] kind="const"
        declarations: VariableDeclarator[237,248]
          id: Identifier[237,243] name="values"
          init: ArrayExpression[246,248]
      body[2]: ForStatement[251,298]
        init: VariableDeclaration[256,265] kind="let"
          declarations: VariableDeclarator[260,265]
            id: Identifier[260,261] name="i"
            init: Literal[264,265] value=0 raw="0"
        test: BinaryExpression[267,272] operator="<"
          left: Identifier[267,268] name="i"
          right: Literal[271,272] value=2 raw="2"
        update: UpdateExpression[274,277] operator="++"
          argument: Identifier[274,275] name="i"
        body: ExpressionStatement[279,298]
          expression: CallExpression[279,297]
            callee: MemberExpression[279,290]
              object: Identifier[279,285] name="values"
              property: Identifier[286,290] name="push"
            arguments: CallExpression[291,296]
              callee: Identifier[291,294] name="run"
      body[3]: ReturnStatement[300,331]
        argument: BinaryExpression[307,330] operator="==="
          left: MemberExpression[307,316] computed
            object: Identifier[307,313] name="values"
            property: Literal[314,315] value=0 raw="0"
          right: MemberExpression[321,330] computed
            object: Identifier[321,327] name="values"
            property: Literal[328,329] value=1 raw="1"
  body[4]: ExpressionStatement[334,366]
    expression: CallExpression[334,365]
      callee: MemberExpression[334,345]
        object: Identifier[334,341] name="console"
        property: Identifier[342,345] name="log"
      arguments[0]: CallExpression[346,352]
        callee: Identifier[346,350] name="once"
      arguments[1]: CallExpression[354,364]
        callee: Identifier[354,362] name="repeated"
```

## prints {"mode":"beautify"}: code

```
"use strict";
function capture(fn) {
  return fn;
}
function once() {
  function run() {
    return capture(run);
  }
  const saved = run();
  return saved() === saved;
}
function repeated() {
  function run() {
    return capture(run);
  }
  const values = [];
  for (let i = 0; i < 2; i++) values.push(run());
  return values[0] === values[1];
}
console.log(once(), repeated());
```

## prints {"mode":"minify"}: code

```
"use strict";function capture(fn){return fn}function once(){function run(){return capture(run)}const saved=run();return saved()===saved}function repeated(){function run(){return capture(run)}const values=[];for(let i=0;i<2;i++)values.push(run());return values[0]===values[1]}console.log(once(),repeated());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
"use strict";function capture(fn){return fn}function once(){let saved=function run(){return capture(run)}();return saved()===saved}function repeated(){function run(){return capture(run)}let values=[];for(let i=0;i<2;i++)values.push(run());return values[0]===values[1]}console.log(once(),repeated());
```

## prints {"mode":"copy"}: code

```
"use strict";
function capture(fn) {
	return fn;
}
function once() {
	function run() {
		return capture(run);
	}
	const saved = run();
	return saved() === saved;
}
function repeated() {
	function run() {
		return capture(run);
	}
	const values = [];
	for (let i = 0; i < 2; i++) values.push(run());
	return values[0] === values[1];
}
console.log(once(), repeated());

```
