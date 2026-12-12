## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,28] ([28,29] name[29,34] ,[34,35] name[36,40] )[40,41] {[42,43] var[45,48] name[49,50] =[51,52] num[53,54] ;[54,55] while[57,62] ([63,64] name[64,65] </>/<=/>=[66,67] name[68,73] )[73,74] {[75,76] if[79,81] ([82,83] name[83,84] ==/!=/===/!==[85,88] name[89,93] )[93,94] break[95,100] ;[100,101] if[104,106] ([107,108] name[108,109] ++/--[109,111] </>/<=/>=[112,113] num[114,115] )[115,116] break[117,122] ;[122,123] }[125,126] return[128,134] name[135,136] ;[136,137] }[138,139] function[140,148] name[149,156] ([156,157] name[157,161] )[161,162] {[163,164] var[166,169] name[170,171] =[172,173] num[174,175] ;[175,176] for[178,181] ([182,183] ;[183,184] ;[184,185] )[185,186] {[187,188] if[191,193] ([194,195] name[195,199] [[199,200] name[200,201] ][201,202] ==/!=/===/!==[203,206] name[207,216] )[216,217] break[218,223] ;[223,224] if[227,229] ([230,231] name[231,235] [[235,236] name[236,237] ++/--[237,239] ][239,240] </>/<=/>=[241,242] num[243,244] )[244,245] break[246,251] ;[251,252] }[254,255] return[257,263] name[264,265] ;[265,266] }[267,268] name[269,272] .[272,273] name[273,277] ([277,278] name[278,283] ([283,284] num[284,285] ,[285,286] num[287,288] )[288,289] ,[289,290] name[291,296] ([296,297] num[297,298] ,[298,299] +/-[300,301] num[301,302] )[302,303] ,[303,304] name[305,310] ([310,311] num[311,312] ,[312,313] num[314,315] )[315,316] ,[316,317] name[318,325] ([325,326] [[326,327] num[327,328] ,[328,329] num[330,331] ,[331,332] +/-[333,334] num[334,335] ,[335,336] num[337,338] ][338,339] )[339,340] ,[340,341] name[342,349] ([349,350] [[350,351] num[351,352] ][352,353] )[353,354] )[354,355] ;[355,356] name[357,364] .[364,365] name[365,368] ([368,369] name[369,372] .[372,373] name[373,377] ([377,378] )[378,379] )[379,380] ;[380,381] end=382
```

## parses: tree

```
Program[0,382] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,139]
    id: Identifier[23,28] name="count"
    params[0]: Identifier[29,34] name="limit"
    params[1]: Identifier[36,40] name="stop"
    body: BlockStatement[42,139]
      body[0]: VariableDeclaration[45,55] kind="var"
        declarations: VariableDeclarator[49,54]
          id: Identifier[49,50] name="i"
          init: Literal[53,54] value=0 raw="0"
      body[1]: WhileStatement[57,126]
        test: BinaryExpression[64,73] operator="<"
          left: Identifier[64,65] name="i"
          right: Identifier[68,73] name="limit"
        body: BlockStatement[75,126]
          body[0]: IfStatement[79,101]
            test: BinaryExpression[83,93] operator="==="
              left: Identifier[83,84] name="i"
              right: Identifier[89,93] name="stop"
            consequent: BreakStatement[95,101]
          body[1]: IfStatement[104,123]
            test: BinaryExpression[108,115] operator=">"
              left: UpdateExpression[108,111] operator="++"
                argument: Identifier[108,109] name="i"
              right: Literal[114,115] value=5 raw="5"
            consequent: BreakStatement[117,123]
      body[2]: ReturnStatement[128,137]
        argument: Identifier[135,136] name="i"
  body[2]: FunctionDeclaration[140,268]
    id: Identifier[149,156] name="forever"
    params: Identifier[157,161] name="list"
    body: BlockStatement[163,268]
      body[0]: VariableDeclaration[166,176] kind="var"
        declarations: VariableDeclarator[170,175]
          id: Identifier[170,171] name="i"
          init: Literal[174,175] value=0 raw="0"
      body[1]: ForStatement[178,255]
        body: BlockStatement[187,255]
          body[0]: IfStatement[191,224]
            test: BinaryExpression[195,216] operator="==="
              left: MemberExpression[195,202] computed
                object: Identifier[195,199] name="list"
                property: Identifier[200,201] name="i"
              right: Identifier[207,216] name="undefined"
            consequent: BreakStatement[218,224]
          body[1]: IfStatement[227,252]
            test: BinaryExpression[231,244] operator="<"
              left: MemberExpression[231,240] computed
                object: Identifier[231,235] name="list"
                property: UpdateExpression[236,239] operator="++"
                  argument: Identifier[236,237] name="i"
              right: Literal[243,244] value=0 raw="0"
            consequent: BreakStatement[246,252]
      body[2]: ReturnStatement[257,266]
        argument: Identifier[264,265] name="i"
  body[3]: ExpressionStatement[269,356]
    expression: CallExpression[269,355]
      callee: MemberExpression[269,277]
        object: Identifier[269,272] name="log"
        property: Identifier[273,277] name="push"
      arguments[0]: CallExpression[278,289]
        callee: Identifier[278,283] name="count"
        arguments[0]: Literal[284,285] value=9 raw="9"
        arguments[1]: Literal[287,288] value=3 raw="3"
      arguments[1]: CallExpression[291,303]
        callee: Identifier[291,296] name="count"
        arguments[0]: Literal[297,298] value=9 raw="9"
        arguments[1]: UnaryExpression[300,302] prefix operator="-"
          argument: Literal[301,302] value=1 raw="1"
      arguments[2]: CallExpression[305,316]
        callee: Identifier[305,310] name="count"
        arguments[0]: Literal[311,312] value=2 raw="2"
        arguments[1]: Literal[314,315] value=9 raw="9"
      arguments[3]: CallExpression[318,340]
        callee: Identifier[318,325] name="forever"
        arguments: ArrayExpression[326,339]
          elements[0]: Literal[327,328] value=1 raw="1"
          elements[1]: Literal[330,331] value=2 raw="2"
          elements[2]: UnaryExpression[333,335] prefix operator="-"
            argument: Literal[334,335] value=1 raw="1"
          elements[3]: Literal[337,338] value=4 raw="4"
      arguments[4]: CallExpression[342,354]
        callee: Identifier[342,349] name="forever"
        arguments: ArrayExpression[350,353]
          elements: Literal[351,352] value=1 raw="1"
  body[4]: ExpressionStatement[357,381]
    expression: CallExpression[357,380]
      callee: MemberExpression[357,368]
        object: Identifier[357,364] name="console"
        property: Identifier[365,368] name="log"
      arguments: CallExpression[369,379]
        callee: MemberExpression[369,377]
          object: Identifier[369,372] name="log"
          property: Identifier[373,377] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function count(limit, stop) {
  var i = 0;
  while (i < limit) {
    if (i === stop) break;
    if (i++ > 5) break;
  }
  return i;
}
function forever(list) {
  var i = 0;
  for (;;) {
    if (list[i] === undefined) break;
    if (list[i++] < 0) break;
  }
  return i;
}
log.push(
  count(9, 3),
  count(9, -1),
  count(2, 9),
  forever([1, 2, -1, 4]),
  forever([1])
);
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function count(limit,stop){var i=0;while(i<limit){if(i===stop)break;if(i++>5)break}return i}function forever(list){var i=0;for(;;){if(list[i]===undefined)break;if(list[i++]<0)break}return i}log.push(count(9,3),count(9,-1),count(2,9),forever([1,2,-1,4]),forever([1]));console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function count(limit,stop){for(var i=0;i<limit&&!(i===stop||i++>5););return i}function forever(list){for(var i=0;!(list[i]===void 0||list[i++]<0););return i}log.push(count(9,3),count(9,-1),count(2,9),forever([1,2,-1,4]),forever([1])),console.log(log.join());
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var log=[];function count(limit,stop){for(var i=0;i<limit&&!(i===stop||i++>5););return i}function forever(list){for(var i=0;!(list[i]===void 0||list[i++]<0););return i}log.push(count(9,3),count(9,-1),count(2,9),forever([1,2,-1,4]),forever([1])),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function count(limit, stop) {
	var i = 0;
	while (i < limit) {
		if (i === stop) break;
		if (i++ > 5) break;
	}
	return i;
}
function forever(list) {
	var i = 0;
	for (;;) {
		if (list[i] === undefined) break;
		if (list[i++] < 0) break;
	}
	return i;
}
log.push(count(9, 3), count(9, -1), count(2, 9), forever([1, 2, -1, 4]), forever([1]));
console.log(log.join());

```
