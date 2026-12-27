## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] if[14,16] ([17,18] num[18,19] )[19,20] {[21,22] while[24,29] ([30,31] num[31,32] )[32,33] var[34,37] name[38,45] =[46,47] num[48,49] ;[49,50] }[51,52] name[53,60] _=[61,64] num[65,66] ;[66,67] name[68,71] .[71,72] name[72,76] ([76,77] name[77,84] )[84,85] ;[85,86] if[87,89] ([90,91] num[91,92] )[92,93] {[94,95] while[97,102] ([103,104] num[104,105] )[105,106] var[107,110] name[111,118] =[119,120] num[121,122] ;[122,123] }[124,125] name[126,133] ++/--[133,135] ;[135,136] name[137,140] .[140,141] name[141,145] ([145,146] name[146,153] )[153,154] ;[154,155] for[156,159] ([160,161] var[161,164] name[165,168] in[169,171] {[172,173] }[173,174] )[174,175] {[176,177] while[179,184] ([185,186] num[186,187] )[187,188] var[189,192] name[193,201] =[202,203] num[204,205] ;[205,206] }[207,208] name[209,217] _=[218,222] num[223,224] ;[224,225] name[226,229] .[229,230] name[230,234] ([234,235] name[235,243] )[243,244] ;[244,245] var[246,249] name[250,255] =[256,257] num[258,260] ;[260,261] function[262,270] name[271,277] ([277,278] )[278,279] {[280,281] if[283,285] ([286,287] num[287,288] )[288,289] {[290,291] while[294,299] ([300,301] num[301,302] )[302,303] var[304,307] name[308,313] =[314,315] num[316,317] ;[317,318] }[320,321] name[323,328] _=[329,333] num[334,335] ;[335,336] return[338,344] name[345,350] ;[350,351] }[352,353] name[354,357] .[357,358] name[358,362] ([362,363] name[363,369] ([369,370] )[370,371] ,[371,372] name[373,378] )[378,379] ;[379,380] name[381,388] .[388,389] name[389,392] ([392,393] name[393,396] .[396,397] name[397,401] ([401,402] string[402,405|403,404]="," )[405,406] )[406,407] ;[407,408] end=409
```

## parses: tree

```
Program[0,409] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: IfStatement[14,52]
    test: Literal[18,19] value=0 raw="0"
    consequent: BlockStatement[21,52]
      body: WhileStatement[24,50]
        test: Literal[31,32] value=0 raw="0"
        body: VariableDeclaration[34,50] kind="var"
          declarations: VariableDeclarator[38,49]
            id: Identifier[38,45] name="shifted"
            init: Literal[48,49] value=1 raw="1"
  body[2]: ExpressionStatement[53,67]
    expression: AssignmentExpression[53,66] operator="<<="
      left: Identifier[53,60] name="shifted"
      right: Literal[65,66] value=0 raw="0"
  body[3]: ExpressionStatement[68,86]
    expression: CallExpression[68,85]
      callee: MemberExpression[68,76]
        object: Identifier[68,71] name="log"
        property: Identifier[72,76] name="push"
      arguments: Identifier[77,84] name="shifted"
  body[4]: IfStatement[87,125]
    test: Literal[91,92] value=0 raw="0"
    consequent: BlockStatement[94,125]
      body: WhileStatement[97,123]
        test: Literal[104,105] value=0 raw="0"
        body: VariableDeclaration[107,123] kind="var"
          declarations: VariableDeclarator[111,122]
            id: Identifier[111,118] name="counted"
            init: Literal[121,122] value=1 raw="1"
  body[5]: ExpressionStatement[126,136]
    expression: UpdateExpression[126,135] operator="++"
      argument: Identifier[126,133] name="counted"
  body[6]: ExpressionStatement[137,155]
    expression: CallExpression[137,154]
      callee: MemberExpression[137,145]
        object: Identifier[137,140] name="log"
        property: Identifier[141,145] name="push"
      arguments: Identifier[146,153] name="counted"
  body[7]: ForInStatement[156,208]
    left: VariableDeclaration[161,168] kind="var"
      declarations: VariableDeclarator[165,168]
        id: Identifier[165,168] name="key"
    right: ObjectExpression[172,174]
    body: BlockStatement[176,208]
      body: WhileStatement[179,206]
        test: Literal[186,187] value=0 raw="0"
        body: VariableDeclaration[189,206] kind="var"
          declarations: VariableDeclarator[193,205]
            id: Identifier[193,201] name="unsigned"
            init: Literal[204,205] value=1 raw="1"
  body[8]: ExpressionStatement[209,225]
    expression: AssignmentExpression[209,224] operator=">>>="
      left: Identifier[209,217] name="unsigned"
      right: Literal[223,224] value=0 raw="0"
  body[9]: ExpressionStatement[226,245]
    expression: CallExpression[226,244]
      callee: MemberExpression[226,234]
        object: Identifier[226,229] name="log"
        property: Identifier[230,234] name="push"
      arguments: Identifier[235,243] name="unsigned"
  body[10]: VariableDeclaration[246,261] kind="var"
    declarations: VariableDeclarator[250,260]
      id: Identifier[250,255] name="outer"
      init: Literal[258,260] value=10 raw="10"
  body[11]: FunctionDeclaration[262,353]
    id: Identifier[271,277] name="shadow"
    body: BlockStatement[280,353]
      body[0]: IfStatement[283,321]
        test: Literal[287,288] value=0 raw="0"
        consequent: BlockStatement[290,321]
          body: WhileStatement[294,318]
            test: Literal[301,302] value=0 raw="0"
            body: VariableDeclaration[304,318] kind="var"
              declarations: VariableDeclarator[308,317]
                id: Identifier[308,313] name="outer"
                init: Literal[316,317] value=0 raw="0"
      body[1]: ExpressionStatement[323,336]
        expression: AssignmentExpression[323,335] operator=">>>="
          left: Identifier[323,328] name="outer"
          right: Literal[334,335] value=1 raw="1"
      body[2]: ReturnStatement[338,351]
        argument: Identifier[345,350] name="outer"
  body[12]: ExpressionStatement[354,380]
    expression: CallExpression[354,379]
      callee: MemberExpression[354,362]
        object: Identifier[354,357] name="log"
        property: Identifier[358,362] name="push"
      arguments[0]: CallExpression[363,371]
        callee: Identifier[363,369] name="shadow"
      arguments[1]: Identifier[373,378] name="outer"
  body[13]: ExpressionStatement[381,408]
    expression: CallExpression[381,407]
      callee: MemberExpression[381,392]
        object: Identifier[381,388] name="console"
        property: Identifier[389,392] name="log"
      arguments: CallExpression[393,406]
        callee: MemberExpression[393,401]
          object: Identifier[393,396] name="log"
          property: Identifier[397,401] name="join"
        arguments: Literal[402,405] value="," raw="\",\""
```

## prints {"mode":"beautify"}: code

```
var log = [];
if (0) {
  while (0) var shifted = 1;
}
shifted <<= 0;
log.push(shifted);
if (0) {
  while (0) var counted = 1;
}
counted++;
log.push(counted);
for (var key in {}) {
  while (0) var unsigned = 1;
}
unsigned >>>= 0;
log.push(unsigned);
var outer = 10;
function shadow() {
  if (0) {
    while (0) var outer = 0;
  }
  outer >>>= 1;
  return outer;
}
log.push(shadow(), outer);
console.log(log.join(","));
```

## prints {"mode":"minify"}: code

```
var log=[];if(0){while(0)var shifted=1}shifted<<=0;log.push(shifted);if(0){while(0)var counted=1}counted++;log.push(counted);for(var key in{}){while(0)var unsigned=1}unsigned>>>=0;log.push(unsigned);var outer=10;function shadow(){if(0){while(0)var outer=0}outer>>>=1;return outer}log.push(shadow(),outer);console.log(log.join(","));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];if(0)var shifted;shifted<<=0,log.push(shifted);if(0)var counted;counted++,log.push(counted);for(var key in{})var unsigned;unsigned>>>=0,log.push(unsigned);var outer=10;function shadow(){if(0)var outer;return outer>>>1}log.push(shadow(),outer),console.log(log.join(","));
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
var log=[];if(0)var shifted;shifted<<=0,log.push(shifted);if(0)var counted;counted++,log.push(counted);for(var key in{})var unsigned;unsigned>>>=0,log.push(unsigned);var outer=10;function shadow(){if(0)var o;return o>>>1}log.push(shadow(),outer),console.log(log.join(","));
```

## prints {"mode":"copy"}: code

```
var log = [];
if (0) {
	while (0) var shifted = 1;
}
shifted <<= 0;
log.push(shifted);
if (0) {
	while (0) var counted = 1;
}
counted++;
log.push(counted);
for (var key in {}) {
	while (0) var unsigned = 1;
}
unsigned >>>= 0;
log.push(unsigned);
var outer = 10;
function shadow() {
	if (0) {
		while (0) var outer = 0;
	}
	outer >>>= 1;
	return outer;
}
log.push(shadow(), outer);
console.log(log.join(","));

```
