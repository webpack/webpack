## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,27] ([27,28] name[28,33] )[33,34] {[35,36] name[38,41] .[41,42] name[42,46] ([46,47] name[47,52] )[52,53] ;[53,54] return[56,62] name[63,68] ;[68,69] }[70,71] function[72,80] name[81,90] ([90,91] name[91,95] ,[95,96] name[97,102] )[102,103] {[104,105] if[107,109] ([110,111] name[111,115] )[115,116] name[117,122] =[123,124] name[125,129] ([129,130] num[130,131] )[131,132] ;[132,133] else[135,139] name[140,145] =[146,147] name[148,152] ([152,153] num[153,154] )[154,155] ;[155,156] return[158,164] name[165,170] ;[170,171] }[172,173] function[174,182] name[183,188] ([188,189] name[189,193] ,[193,194] name[195,202] )[202,203] {[204,205] var[207,210] name[211,216] ;[216,217] if[219,221] ([222,223] name[223,227] .[227,228] name[228,234] ([234,235] num[235,236] )[236,237] ==/!=/===/!==[238,241] string[242,245|243,244]="<" )[245,246] name[247,252] =[253,254] [[255,256] null[256,260] ,[260,261] name[262,266] ,[266,267] null[268,272] ][272,273] ;[273,274] else[276,280] name[281,286] =[287,288] regexp[289,299|290,298]=/^#(\w+)$/ .[299,300] name[300,304] ([304,305] name[305,309] )[309,310] ;[310,311] if[313,315] ([316,317] name[317,322] &&[323,325] ([326,327] name[327,332] [[332,333] num[333,334] ][334,335] ||[336,338] !/~[339,340] name[340,347] )[347,348] )[348,349] name[350,353] .[353,354] name[354,358] ([358,359] name[359,364] [[364,365] num[365,366] ][366,367] )[367,368] ;[368,369] return[371,377] name[378,383] ;[383,384] }[385,386] name[387,394] .[394,395] name[395,398] ([398,399] name[399,408] ([408,409] num[409,410] )[410,411] ,[411,412] name[413,422] ([422,423] num[423,424] )[424,425] ,[425,426] name[427,432] ([432,433] string[433,438|434,437]="#id" )[438,439] ,[439,440] name[441,446] ([446,447] string[447,452|448,451]="<a>" )[452,453] ,[453,454] name[455,458] .[458,459] name[459,463] ([463,464] )[464,465] )[465,466] ;[466,467] end=468
```

## parses: tree

```
Program[0,468] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,71]
    id: Identifier[23,27] name="make"
    params: Identifier[28,33] name="value"
    body: BlockStatement[35,71]
      body[0]: ExpressionStatement[38,54]
        expression: CallExpression[38,53]
          callee: MemberExpression[38,46]
            object: Identifier[38,41] name="log"
            property: Identifier[42,46] name="push"
          arguments: Identifier[47,52] name="value"
      body[1]: ReturnStatement[56,69]
        argument: Identifier[63,68] name="value"
  body[2]: FunctionDeclaration[72,173]
    id: Identifier[81,90] name="readAfter"
    params[0]: Identifier[91,95] name="flag"
    params[1]: Identifier[97,102] name="value"
    body: BlockStatement[104,173]
      body[0]: IfStatement[107,156]
        test: Identifier[111,115] name="flag"
        consequent: ExpressionStatement[117,133]
          expression: AssignmentExpression[117,132] operator="="
            left: Identifier[117,122] name="value"
            right: CallExpression[125,132]
              callee: Identifier[125,129] name="make"
              arguments: Literal[130,131] value=1 raw="1"
        alternate: ExpressionStatement[140,156]
          expression: AssignmentExpression[140,155] operator="="
            left: Identifier[140,145] name="value"
            right: CallExpression[148,155]
              callee: Identifier[148,152] name="make"
              arguments: Literal[153,154] value=2 raw="2"
      body[1]: ReturnStatement[158,171]
        argument: Identifier[165,170] name="value"
  body[3]: FunctionDeclaration[174,386]
    id: Identifier[183,188] name="parse"
    params[0]: Identifier[189,193] name="text"
    params[1]: Identifier[195,202] name="context"
    body: BlockStatement[204,386]
      body[0]: VariableDeclaration[207,217] kind="var"
        declarations: VariableDeclarator[211,216]
          id: Identifier[211,216] name="match"
      body[1]: IfStatement[219,311]
        test: BinaryExpression[223,245] operator="==="
          left: CallExpression[223,237]
            callee: MemberExpression[223,234]
              object: Identifier[223,227] name="text"
              property: Identifier[228,234] name="charAt"
            arguments: Literal[235,236] value=0 raw="0"
          right: Literal[242,245] value="<" raw="\"<\""
        consequent: ExpressionStatement[247,274]
          expression: AssignmentExpression[247,273] operator="="
            left: Identifier[247,252] name="match"
            right: ArrayExpression[255,273]
              elements[0]: Literal[256,260] raw="null"
              elements[1]: Identifier[262,266] name="text"
              elements[2]: Literal[268,272] raw="null"
        alternate: ExpressionStatement[281,311]
          expression: AssignmentExpression[281,310] operator="="
            left: Identifier[281,286] name="match"
            right: CallExpression[289,310]
              callee: MemberExpression[289,304]
                object: Literal[289,299] raw="/^#(\\w+)$/"
                property: Identifier[300,304] name="exec"
              arguments: Identifier[305,309] name="text"
      body[2]: IfStatement[313,369]
        test: LogicalExpression[317,348] operator="&&"
          left: Identifier[317,322] name="match"
          right: LogicalExpression[327,347] operator="||"
            left: MemberExpression[327,335] computed
              object: Identifier[327,332] name="match"
              property: Literal[333,334] value=1 raw="1"
            right: UnaryExpression[339,347] prefix operator="!"
              argument: Identifier[340,347] name="context"
        consequent: ExpressionStatement[350,369]
          expression: CallExpression[350,368]
            callee: MemberExpression[350,358]
              object: Identifier[350,353] name="log"
              property: Identifier[354,358] name="push"
            arguments: MemberExpression[359,367] computed
              object: Identifier[359,364] name="match"
              property: Literal[365,366] value=1 raw="1"
      body[3]: ReturnStatement[371,384]
        argument: Identifier[378,383] name="match"
  body[4]: ExpressionStatement[387,467]
    expression: CallExpression[387,466]
      callee: MemberExpression[387,398]
        object: Identifier[387,394] name="console"
        property: Identifier[395,398] name="log"
      arguments[0]: CallExpression[399,411]
        callee: Identifier[399,408] name="readAfter"
        arguments: Literal[409,410] value=1 raw="1"
      arguments[1]: CallExpression[413,425]
        callee: Identifier[413,422] name="readAfter"
        arguments: Literal[423,424] value=0 raw="0"
      arguments[2]: CallExpression[427,439]
        callee: Identifier[427,432] name="parse"
        arguments: Literal[433,438] value="#id" raw="\"#id\""
      arguments[3]: CallExpression[441,453]
        callee: Identifier[441,446] name="parse"
        arguments: Literal[447,452] value="<a>" raw="\"<a>\""
      arguments[4]: CallExpression[455,465]
        callee: MemberExpression[455,463]
          object: Identifier[455,458] name="log"
          property: Identifier[459,463] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function make(value) {
  log.push(value);
  return value;
}
function readAfter(flag, value) {
  if (flag) value = make(1); else value = make(2);
  return value;
}
function parse(text, context) {
  var match;
  if (text.charAt(0) === "<") match = [null, text, null]; else match =
    /^#(\w+)$/.exec(text);
  if (match && (match[1] || !context)) log.push(match[1]);
  return match;
}
console.log(readAfter(1), readAfter(0), parse("#id"), parse("<a>"), log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function make(value){log.push(value);return value}function readAfter(flag,value){if(flag)value=make(1);else value=make(2);return value}function parse(text,context){var match;if(text.charAt(0)==="<")match=[null,text,null];else match=/^#(\w+)$/.exec(text);if(match&&(match[1]||!context))log.push(match[1]);return match}console.log(readAfter(1),readAfter(0),parse("#id"),parse("<a>"),log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function make(value){return log.push(value),value}function readAfter(flag,value){return make(flag?1:2)}function parse(text,context){var match=text.charAt(0)==="<"?[null,text,null]:/^#(\w+)$/.exec(text);return!match||!match[1]&&context||log.push(match[1]),match}console.log(readAfter(1),readAfter(0),parse("#id"),parse("<a>"),log.join());
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var log=[];function make(value){return log.push(value),value}function readAfter(flag,value){return make(flag?1:2)}function parse(text,context){var match=text.charAt(0)===`<`?[null,text,null]:/^#(\w+)$/.exec(text);return!match||!match[1]&&context||log.push(match[1]),match}console.log(readAfter(1),readAfter(0),parse(`#id`),parse(`<a>`),log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function make(value) {
	log.push(value);
	return value;
}
function readAfter(flag, value) {
	if (flag) value = make(1);
	else value = make(2);
	return value;
}
function parse(text, context) {
	var match;
	if (text.charAt(0) === "<") match = [null, text, null];
	else match = /^#(\w+)$/.exec(text);
	if (match && (match[1] || !context)) log.push(match[1]);
	return match;
}
console.log(readAfter(1), readAfter(0), parse("#id"), parse("<a>"), log.join());

```
