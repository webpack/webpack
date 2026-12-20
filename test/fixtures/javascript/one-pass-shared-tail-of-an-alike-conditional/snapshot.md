## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,24] ([24,25] name[25,30] )[30,31] {[32,33] name[35,38] .[38,39] name[39,43] ([43,44] name[44,49] )[49,50] ;[50,51] return[53,59] name[60,65] ;[65,66] }[67,68] function[69,77] name[78,82] ([82,83] name[83,88] ,[88,89] name[90,96] )[96,97] {[98,99] return[101,107] name[108,109] ([109,110] name[110,115] )[115,116] ?[117,118] name[119,120] ([120,121] num[121,122] )[122,123] :[124,125] name[126,127] ([127,128] name[128,134] )[134,135] ?[136,137] name[138,139] ([139,140] num[140,141] )[141,142] :[143,144] name[145,146] ([146,147] num[147,148] )[148,149] ;[149,150] }[151,152] function[153,161] name[162,168] ([168,169] name[169,174] ,[174,175] name[176,182] )[182,183] {[184,185] return[187,193] name[194,195] ([195,196] name[196,201] )[201,202] ?[203,204] ([205,206] name[206,207] ([207,208] name[208,214] )[214,215] ?[216,217] name[218,221] .[221,222] name[222,228] :[229,230] name[231,234] .[234,235] name[235,241] )[241,242] :[243,244] name[245,248] .[248,249] name[249,255] ;[255,256] }[257,258] name[259,266] .[266,267] name[267,270] ([270,271] name[271,275] ([275,276] num[276,277] ,[277,278] num[279,280] )[280,281] ,[281,282] name[283,287] ([287,288] num[288,289] ,[289,290] num[291,292] )[292,293] ,[293,294] name[295,299] ([299,300] num[300,301] ,[301,302] num[303,304] )[304,305] ,[305,306] name[307,313] ([313,314] num[314,315] ,[315,316] num[317,318] )[318,319] ,[319,320] name[321,327] ([327,328] num[328,329] ,[329,330] num[331,332] )[332,333] ,[333,334] name[335,338] )[338,339] ;[339,340] end=341
```

## parses: tree

```
Program[0,341] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,68]
    id: Identifier[23,24] name="a"
    params: Identifier[25,30] name="value"
    body: BlockStatement[32,68]
      body[0]: ExpressionStatement[35,51]
        expression: CallExpression[35,50]
          callee: MemberExpression[35,43]
            object: Identifier[35,38] name="log"
            property: Identifier[39,43] name="push"
          arguments: Identifier[44,49] name="value"
      body[1]: ReturnStatement[53,66]
        argument: Identifier[60,65] name="value"
  body[2]: FunctionDeclaration[69,152]
    id: Identifier[78,82] name="pick"
    params[0]: Identifier[83,88] name="first"
    params[1]: Identifier[90,96] name="second"
    body: BlockStatement[98,152]
      body: ReturnStatement[101,150]
        argument: ConditionalExpression[108,149]
          test: CallExpression[108,116]
            callee: Identifier[108,109] name="a"
            arguments: Identifier[110,115] name="first"
          consequent: CallExpression[119,123]
            callee: Identifier[119,120] name="a"
            arguments: Literal[121,122] value=9 raw="9"
          alternate: ConditionalExpression[126,149]
            test: CallExpression[126,135]
              callee: Identifier[126,127] name="a"
              arguments: Identifier[128,134] name="second"
            consequent: CallExpression[138,142]
              callee: Identifier[138,139] name="a"
              arguments: Literal[140,141] value=9 raw="9"
            alternate: CallExpression[145,149]
              callee: Identifier[145,146] name="a"
              arguments: Literal[147,148] value=9 raw="9"
  body[3]: FunctionDeclaration[153,258]
    id: Identifier[162,168] name="nested"
    params[0]: Identifier[169,174] name="first"
    params[1]: Identifier[176,182] name="second"
    body: BlockStatement[184,258]
      body: ReturnStatement[187,256]
        argument: ConditionalExpression[194,255]
          test: CallExpression[194,202]
            callee: Identifier[194,195] name="a"
            arguments: Identifier[196,201] name="first"
          consequent: ConditionalExpression[206,241]
            test: CallExpression[206,215]
              callee: Identifier[206,207] name="a"
              arguments: Identifier[208,214] name="second"
            consequent: MemberExpression[218,228]
              object: Identifier[218,221] name="log"
              property: Identifier[222,228] name="length"
            alternate: MemberExpression[231,241]
              object: Identifier[231,234] name="log"
              property: Identifier[235,241] name="length"
          alternate: MemberExpression[245,255]
            object: Identifier[245,248] name="log"
            property: Identifier[249,255] name="length"
  body[4]: ExpressionStatement[259,340]
    expression: CallExpression[259,339]
      callee: MemberExpression[259,270]
        object: Identifier[259,266] name="console"
        property: Identifier[267,270] name="log"
      arguments[0]: CallExpression[271,281]
        callee: Identifier[271,275] name="pick"
        arguments[0]: Literal[276,277] value=1 raw="1"
        arguments[1]: Literal[279,280] value=0 raw="0"
      arguments[1]: CallExpression[283,293]
        callee: Identifier[283,287] name="pick"
        arguments[0]: Literal[288,289] value=0 raw="0"
        arguments[1]: Literal[291,292] value=1 raw="1"
      arguments[2]: CallExpression[295,305]
        callee: Identifier[295,299] name="pick"
        arguments[0]: Literal[300,301] value=0 raw="0"
        arguments[1]: Literal[303,304] value=0 raw="0"
      arguments[3]: CallExpression[307,319]
        callee: Identifier[307,313] name="nested"
        arguments[0]: Literal[314,315] value=1 raw="1"
        arguments[1]: Literal[317,318] value=0 raw="0"
      arguments[4]: CallExpression[321,333]
        callee: Identifier[321,327] name="nested"
        arguments[0]: Literal[328,329] value=0 raw="0"
        arguments[1]: Literal[331,332] value=1 raw="1"
      arguments[5]: Identifier[335,338] name="log"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function a(value) {
  log.push(value);
  return value;
}
function pick(first, second) {
  return a(first) ? a(9) : a(second) ? a(9) : a(9);
}
function nested(first, second) {
  return a(first) ? a(second) ? log.length : log.length : log.length;
}
console.log(
  pick(1, 0),
  pick(0, 1),
  pick(0, 0),
  nested(1, 0),
  nested(0, 1),
  log
);
```

## prints {"mode":"minify"}: code

```
var log=[];function a(value){log.push(value);return value}function pick(first,second){return a(first)?a(9):a(second)?a(9):a(9)}function nested(first,second){return a(first)?a(second)?log.length:log.length:log.length}console.log(pick(1,0),pick(0,1),pick(0,0),nested(1,0),nested(0,1),log);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function a(value){return log.push(value),value}function pick(first,second){return a(first)||a(second),a(9)}function nested(first,second){return a(first)&&a(second),log.length}console.log(pick(1,0),pick(0,1),pick(0,0),nested(1,0),nested(0,1),log);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var log=[];function a(e){return log.push(e),e}function pick(e,n){return a(e)||a(n),a(9)}function nested(e,n){return a(e)&&a(n),log.length}console.log(pick(1,0),pick(0,1),pick(0,0),nested(1,0),nested(0,1),log);
```

## prints {"mode":"copy"}: code

```
var log = [];
function a(value) {
	log.push(value);
	return value;
}
function pick(first, second) {
	return a(first) ? a(9) : a(second) ? a(9) : a(9);
}
function nested(first, second) {
	return a(first) ? (a(second) ? log.length : log.length) : log.length;
}
console.log(pick(1, 0), pick(0, 1), pick(0, 0), nested(1, 0), nested(0, 1), log);

```
