## tokenizes: tokens

```
name[0,3] name[4,8] =[9,10] num[11,12] ;[12,13] name[14,24] .[24,25] name[25,26] =[27,28] function[29,37] ([38,39] )[39,40] {[41,42] name[44,51] .[51,52] name[52,55] ([55,56] string[56,59|57,58]="x" )[59,60] ;[60,61] return[63,69] name[70,74] ++/--[74,76] &[77,78] num[79,80] ;[80,81] }[82,83] ;[83,84] name[85,95] .[95,96] name[96,97] =[98,99] function[100,108] ([109,110] )[110,111] {[112,113] name[115,122] .[122,123] name[123,126] ([126,127] string[127,130|128,129]="y" )[130,131] ;[131,132] return[134,140] name[141,145] ++/--[145,147] &[148,149] num[150,151] ;[151,152] }[153,154] ;[154,155] name[156,163] .[163,164] name[164,167] ([167,168] ([168,169] name[169,170] ([170,171] )[171,172] &&[173,175] true[176,180] )[180,181] ||[182,184] name[185,186] ([186,187] )[187,188] )[188,189] ;[189,190] name[191,198] .[198,199] name[199,202] ([202,203] ([203,204] name[204,205] ([205,206] )[206,207] &&[208,210] true[211,215] )[215,216] ||[217,219] name[220,221] ([221,222] )[222,223] )[223,224] ;[224,225] name[226,233] .[233,234] name[234,237] ([237,238] string[238,243|239,242]="end" )[243,244] ;[244,245] function[246,254] name[255,259] ([259,260] )[260,261] {[262,263] return[265,271] name[272,282] .[282,283] name[283,287] ;[287,288] }[289,290] name[291,298] .[298,299] name[299,302] ([302,303] name[303,307] ([307,308] )[308,309] ||[310,312] false[313,318] )[318,319] ;[319,320] name[321,328] .[328,329] name[329,332] ([332,333] name[333,337] ([337,338] )[338,339] ||[340,342] false[343,348] )[348,349] ;[349,350] delete[351,357] name[358,368] .[368,369] name[369,370] ;[370,371] delete[372,378] name[379,389] .[389,390] name[390,391] ;[391,392] end=393
```

## parses: tree

```
Program[0,393] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="let"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,8] name="tick"
      init: Literal[11,12] value=0 raw="0"
  body[1]: ExpressionStatement[14,84]
    expression: AssignmentExpression[14,83] operator="="
      left: MemberExpression[14,26]
        object: Identifier[14,24] name="globalThis"
        property: Identifier[25,26] name="x"
      right: FunctionExpression[29,83]
        body: BlockStatement[41,83]
          body[0]: ExpressionStatement[44,61]
            expression: CallExpression[44,60]
              callee: MemberExpression[44,55]
                object: Identifier[44,51] name="console"
                property: Identifier[52,55] name="log"
              arguments: Literal[56,59] value="x" raw="\"x\""
          body[1]: ReturnStatement[63,81]
            argument: BinaryExpression[70,80] operator="&"
              left: UpdateExpression[70,76] operator="++"
                argument: Identifier[70,74] name="tick"
              right: Literal[79,80] value=1 raw="1"
  body[2]: ExpressionStatement[85,155]
    expression: AssignmentExpression[85,154] operator="="
      left: MemberExpression[85,97]
        object: Identifier[85,95] name="globalThis"
        property: Identifier[96,97] name="y"
      right: FunctionExpression[100,154]
        body: BlockStatement[112,154]
          body[0]: ExpressionStatement[115,132]
            expression: CallExpression[115,131]
              callee: MemberExpression[115,126]
                object: Identifier[115,122] name="console"
                property: Identifier[123,126] name="log"
              arguments: Literal[127,130] value="y" raw="\"y\""
          body[1]: ReturnStatement[134,152]
            argument: BinaryExpression[141,151] operator="&"
              left: UpdateExpression[141,147] operator="++"
                argument: Identifier[141,145] name="tick"
              right: Literal[150,151] value=1 raw="1"
  body[3]: ExpressionStatement[156,190]
    expression: CallExpression[156,189]
      callee: MemberExpression[156,167]
        object: Identifier[156,163] name="console"
        property: Identifier[164,167] name="log"
      arguments: LogicalExpression[168,188] operator="||"
        left: LogicalExpression[169,180] operator="&&"
          left: CallExpression[169,172]
            callee: Identifier[169,170] name="x"
          right: Literal[176,180] value=true raw="true"
        right: CallExpression[185,188]
          callee: Identifier[185,186] name="y"
  body[4]: ExpressionStatement[191,225]
    expression: CallExpression[191,224]
      callee: MemberExpression[191,202]
        object: Identifier[191,198] name="console"
        property: Identifier[199,202] name="log"
      arguments: LogicalExpression[203,223] operator="||"
        left: LogicalExpression[204,215] operator="&&"
          left: CallExpression[204,207]
            callee: Identifier[204,205] name="y"
          right: Literal[211,215] value=true raw="true"
        right: CallExpression[220,223]
          callee: Identifier[220,221] name="x"
  body[5]: ExpressionStatement[226,245]
    expression: CallExpression[226,244]
      callee: MemberExpression[226,237]
        object: Identifier[226,233] name="console"
        property: Identifier[234,237] name="log"
      arguments: Literal[238,243] value="end" raw="\"end\""
  body[6]: FunctionDeclaration[246,290]
    id: Identifier[255,259] name="pick"
    body: BlockStatement[262,290]
      body: ReturnStatement[265,288]
        argument: MemberExpression[272,287]
          object: Identifier[272,282] name="globalThis"
          property: Identifier[283,287] name="tick"
  body[7]: ExpressionStatement[291,320]
    expression: CallExpression[291,319]
      callee: MemberExpression[291,302]
        object: Identifier[291,298] name="console"
        property: Identifier[299,302] name="log"
      arguments: LogicalExpression[303,318] operator="||"
        left: CallExpression[303,309]
          callee: Identifier[303,307] name="pick"
        right: Literal[313,318] value=false raw="false"
  body[8]: ExpressionStatement[321,350]
    expression: CallExpression[321,349]
      callee: MemberExpression[321,332]
        object: Identifier[321,328] name="console"
        property: Identifier[329,332] name="log"
      arguments: LogicalExpression[333,348] operator="||"
        left: CallExpression[333,339]
          callee: Identifier[333,337] name="pick"
        right: Literal[343,348] value=false raw="false"
  body[9]: ExpressionStatement[351,371]
    expression: UnaryExpression[351,370] prefix operator="delete"
      argument: MemberExpression[358,370]
        object: Identifier[358,368] name="globalThis"
        property: Identifier[369,370] name="x"
  body[10]: ExpressionStatement[372,392]
    expression: UnaryExpression[372,391] prefix operator="delete"
      argument: MemberExpression[379,391]
        object: Identifier[379,389] name="globalThis"
        property: Identifier[390,391] name="y"
```

## prints {"mode":"beautify"}: code

```
let tick = 0;
globalThis.x = function () {
  console.log("x");
  return tick++ & 1;
};
globalThis.y = function () {
  console.log("y");
  return tick++ & 1;
};
console.log(x() && true || y());
console.log(y() && true || x());
console.log("end");
function pick() {
  return globalThis.tick;
}
console.log(pick() || false);
console.log(pick() || false);
delete globalThis.x;
delete globalThis.y;
```

## prints {"mode":"minify"}: code

```
let tick=0;globalThis.x=function(){console.log("x");return tick++&1};globalThis.y=function(){console.log("y");return tick++&1};console.log(x()&&true||y());console.log(y()&&true||x());console.log("end");function pick(){return globalThis.tick}console.log(pick()||false);console.log(pick()||false);delete globalThis.x;delete globalThis.y;
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":false,"ecma":2020}: code

```
let tick=0;globalThis.x=function(){return console.log(`x`),tick++&1},globalThis.y=function(){return console.log(`y`),tick++&1};console.log(x()&&!0||y());console.log(y()&&!0||x());console.log(`end`);function pick(){return globalThis.tick}console.log(pick()||!1);console.log(pick()||!1);delete globalThis.x,delete globalThis.y;
```

## prints {"mode":"minify","compress":{"defaults":false,"sequences":true},"mangle":false,"module":false,"ecma":2020}: code

```
let tick=0;globalThis.x=function(){return console.log(`x`),tick++&1},globalThis.y=function(){return console.log(`y`),tick++&1};console.log(x()&&!0||y());console.log(y()&&!0||x());console.log(`end`);function pick(){return globalThis.tick}console.log(pick()||!1);console.log(pick()||!1);delete globalThis.x,delete globalThis.y;
```

## prints {"mode":"copy"}: code

```
let tick = 0;
globalThis.x = function () {
	console.log("x");
	return tick++ & 1;
};
globalThis.y = function () {
	console.log("y");
	return tick++ & 1;
};
console.log((x() && true) || y());
console.log((y() && true) || x());
console.log("end");
function pick() {
	return globalThis.tick;
}
console.log(pick() || false);
console.log(pick() || false);
delete globalThis.x;
delete globalThis.y;

```
