## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,27] ([27,28] name[28,32] )[32,33] {[34,35] name[37,40] .[40,41] name[41,45] ([45,46] name[46,50] )[50,51] ;[51,52] }[53,54] function[55,63] name[64,71] ([71,72] name[72,73] ,[73,74] name[75,76] )[76,77] {[78,79] if[81,83] ([84,85] !/~[85,86] ([86,87] name[87,88] ||[89,91] name[92,93] .[93,94] name[94,95] )[95,96] )[96,97] name[98,102] ([102,103] string[103,112|104,111]="neither" )[112,113] ;[113,114] }[115,116] function[117,125] name[126,133] ([133,134] name[134,135] ,[135,136] name[137,138] )[138,139] {[140,141] if[143,145] ([146,147] !/~[147,148] ([148,149] name[149,150] &&[151,153] name[154,155] .[155,156] name[156,157] )[157,158] )[158,159] name[160,164] ([164,165] string[165,175|166,174]="not both" )[175,176] ;[176,177] }[178,179] name[180,187] ([187,188] num[188,189] ,[189,190] {[191,192] name[193,194] :[194,195] num[196,197] }[198,199] )[199,200] ;[200,201] name[202,209] ([209,210] num[210,211] ,[211,212] {[213,214] name[215,216] :[216,217] num[218,219] }[220,221] )[221,222] ;[222,223] name[224,231] ([231,232] num[232,233] ,[233,234] {[235,236] name[237,238] :[238,239] num[240,241] }[242,243] )[243,244] ;[244,245] name[246,253] ([253,254] num[254,255] ,[255,256] {[257,258] name[259,260] :[260,261] num[262,263] }[264,265] )[265,266] ;[266,267] name[268,275] .[275,276] name[276,279] ([279,280] name[280,283] .[283,284] name[284,288] ([288,289] )[289,290] )[290,291] ;[291,292] end=293
```

## parses: tree

```
Program[0,293] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,54]
    id: Identifier[23,27] name="note"
    params: Identifier[28,32] name="name"
    body: BlockStatement[34,54]
      body: ExpressionStatement[37,52]
        expression: CallExpression[37,51]
          callee: MemberExpression[37,45]
            object: Identifier[37,40] name="log"
            property: Identifier[41,45] name="push"
          arguments: Identifier[46,50] name="name"
  body[2]: FunctionDeclaration[55,116]
    id: Identifier[64,71] name="neither"
    params[0]: Identifier[72,73] name="a"
    params[1]: Identifier[75,76] name="b"
    body: BlockStatement[78,116]
      body: IfStatement[81,114]
        test: UnaryExpression[85,96] prefix operator="!"
          argument: LogicalExpression[87,95] operator="||"
            left: Identifier[87,88] name="a"
            right: MemberExpression[92,95]
              object: Identifier[92,93] name="b"
              property: Identifier[94,95] name="c"
        consequent: ExpressionStatement[98,114]
          expression: CallExpression[98,113]
            callee: Identifier[98,102] name="note"
            arguments: Literal[103,112] value="neither" raw="\"neither\""
  body[3]: FunctionDeclaration[117,179]
    id: Identifier[126,133] name="notBoth"
    params[0]: Identifier[134,135] name="a"
    params[1]: Identifier[137,138] name="b"
    body: BlockStatement[140,179]
      body: IfStatement[143,177]
        test: UnaryExpression[147,158] prefix operator="!"
          argument: LogicalExpression[149,157] operator="&&"
            left: Identifier[149,150] name="a"
            right: MemberExpression[154,157]
              object: Identifier[154,155] name="b"
              property: Identifier[156,157] name="c"
        consequent: ExpressionStatement[160,177]
          expression: CallExpression[160,176]
            callee: Identifier[160,164] name="note"
            arguments: Literal[165,175] value="not both" raw="\"not both\""
  body[4]: ExpressionStatement[180,201]
    expression: CallExpression[180,200]
      callee: Identifier[180,187] name="neither"
      arguments[0]: Literal[188,189] value=0 raw="0"
      arguments[1]: ObjectExpression[191,199]
        properties: Property[193,197] kind="init"
          key: Identifier[193,194] name="c"
          value: Literal[196,197] value=0 raw="0"
  body[5]: ExpressionStatement[202,223]
    expression: CallExpression[202,222]
      callee: Identifier[202,209] name="neither"
      arguments[0]: Literal[210,211] value=1 raw="1"
      arguments[1]: ObjectExpression[213,221]
        properties: Property[215,219] kind="init"
          key: Identifier[215,216] name="c"
          value: Literal[218,219] value=0 raw="0"
  body[6]: ExpressionStatement[224,245]
    expression: CallExpression[224,244]
      callee: Identifier[224,231] name="notBoth"
      arguments[0]: Literal[232,233] value=1 raw="1"
      arguments[1]: ObjectExpression[235,243]
        properties: Property[237,241] kind="init"
          key: Identifier[237,238] name="c"
          value: Literal[240,241] value=1 raw="1"
  body[7]: ExpressionStatement[246,267]
    expression: CallExpression[246,266]
      callee: Identifier[246,253] name="notBoth"
      arguments[0]: Literal[254,255] value=1 raw="1"
      arguments[1]: ObjectExpression[257,265]
        properties: Property[259,263] kind="init"
          key: Identifier[259,260] name="c"
          value: Literal[262,263] value=0 raw="0"
  body[8]: ExpressionStatement[268,292]
    expression: CallExpression[268,291]
      callee: MemberExpression[268,279]
        object: Identifier[268,275] name="console"
        property: Identifier[276,279] name="log"
      arguments: CallExpression[280,290]
        callee: MemberExpression[280,288]
          object: Identifier[280,283] name="log"
          property: Identifier[284,288] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function note(name) {
  log.push(name);
}
function neither(a, b) {
  if (!(a || b.c)) note("neither");
}
function notBoth(a, b) {
  if (!(a && b.c)) note("not both");
}
neither(0, { c: 0 });
neither(1, { c: 0 });
notBoth(1, { c: 1 });
notBoth(1, { c: 0 });
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function note(name){log.push(name)}function neither(a,b){if(!(a||b.c))note("neither")}function notBoth(a,b){if(!(a&&b.c))note("not both")}neither(0,{c:0});neither(1,{c:0});notBoth(1,{c:1});notBoth(1,{c:0});console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function note(name){log.push(name)}function neither(a,b){a||b.c||note("neither")}function notBoth(a,b){a&&b.c||note("not both")}neither(0,{c:0}),neither(1,{c:0}),notBoth(1,{c:1}),notBoth(1,{c:0}),console.log(log.join());
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var log=[];function note(name){log.push(name)}function neither(a,b){a||b.c||note(`neither`)}function notBoth(a,b){a&&b.c||note(`not both`)}neither(0,{c:0}),neither(1,{c:0}),notBoth(1,{c:1}),notBoth(1,{c:0}),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function note(name) {
	log.push(name);
}
function neither(a, b) {
	if (!(a || b.c)) note("neither");
}
function notBoth(a, b) {
	if (!(a && b.c)) note("not both");
}
neither(0, { c: 0 });
neither(1, { c: 0 });
notBoth(1, { c: 1 });
notBoth(1, { c: 0 });
console.log(log.join());

```
