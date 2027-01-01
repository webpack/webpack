## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,28] ([28,29] )[29,30] {[31,32] name[34,37] .[37,38] name[38,42] ([42,43] string[43,50|44,49]="check" )[50,51] ;[51,52] return[54,60] name[61,64] .[64,65] name[65,71] </>/<=/>=[72,73] num[74,75] ;[75,76] }[77,78] function[79,87] name[88,92] ([92,93] name[93,94] )[94,95] {[96,97] name[99,102] .[102,103] name[103,107] ([107,108] string[108,114|109,113]="kept" )[114,115] ;[115,116] if[118,120] ([121,122] num[122,123] )[123,124] while[125,130] ([131,132] name[132,133] .[133,134] name[134,135] )[135,136] break[137,142] ;[142,143] name[145,148] .[148,149] name[149,153] ([153,154] string[154,161|155,160]="after" )[161,162] ;[162,163] }[164,165] function[166,174] name[175,181] ([181,182] name[182,183] )[183,184] {[185,186] name[188,191] .[191,192] name[192,196] ([196,197] string[197,205|198,204]="tested" )[205,206] ;[206,207] if[209,211] ([212,213] name[213,218] ([218,219] )[219,220] )[220,221] while[222,227] ([228,229] name[229,230] )[230,231] break[232,237] ;[237,238] else[240,244] name[245,248] .[248,249] name[249,253] ([253,254] string[254,260|255,259]="else" )[260,261] ;[261,262] name[264,267] .[267,268] name[268,272] ([272,273] string[273,280|274,279]="after" )[280,281] ;[281,282] }[283,284] name[285,289] ([289,290] {[290,291] name[292,293] :[293,294] num[295,296] }[297,298] )[298,299] ;[299,300] name[301,305] ([305,306] {[306,307] name[308,309] :[309,310] num[311,312] }[313,314] )[314,315] ;[315,316] name[317,323] ([323,324] num[324,325] )[325,326] ;[326,327] name[328,334] ([334,335] num[335,336] )[336,337] ;[337,338] name[339,346] .[346,347] name[347,350] ([350,351] name[351,354] .[354,355] name[355,359] ([359,360] )[360,361] )[361,362] ;[362,363] end=364
```

## parses: tree

```
Program[0,364] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,78]
    id: Identifier[23,28] name="check"
    body: BlockStatement[31,78]
      body[0]: ExpressionStatement[34,52]
        expression: CallExpression[34,51]
          callee: MemberExpression[34,42]
            object: Identifier[34,37] name="log"
            property: Identifier[38,42] name="push"
          arguments: Literal[43,50] value="check" raw="\"check\""
      body[1]: ReturnStatement[54,76]
        argument: BinaryExpression[61,75] operator=">"
          left: MemberExpression[61,71]
            object: Identifier[61,64] name="log"
            property: Identifier[65,71] name="length"
          right: Literal[74,75] value=1 raw="1"
  body[2]: FunctionDeclaration[79,165]
    id: Identifier[88,92] name="kept"
    params: Identifier[93,94] name="y"
    body: BlockStatement[96,165]
      body[0]: ExpressionStatement[99,116]
        expression: CallExpression[99,115]
          callee: MemberExpression[99,107]
            object: Identifier[99,102] name="log"
            property: Identifier[103,107] name="push"
          arguments: Literal[108,114] value="kept" raw="\"kept\""
      body[1]: IfStatement[118,143]
        test: Literal[122,123] value=1 raw="1"
        consequent: WhileStatement[125,143]
          test: MemberExpression[132,135]
            object: Identifier[132,133] name="y"
            property: Identifier[134,135] name="z"
          body: BreakStatement[137,143]
      body[2]: ExpressionStatement[145,163]
        expression: CallExpression[145,162]
          callee: MemberExpression[145,153]
            object: Identifier[145,148] name="log"
            property: Identifier[149,153] name="push"
          arguments: Literal[154,161] value="after" raw="\"after\""
  body[3]: FunctionDeclaration[166,284]
    id: Identifier[175,181] name="tested"
    params: Identifier[182,183] name="y"
    body: BlockStatement[185,284]
      body[0]: ExpressionStatement[188,207]
        expression: CallExpression[188,206]
          callee: MemberExpression[188,196]
            object: Identifier[188,191] name="log"
            property: Identifier[192,196] name="push"
          arguments: Literal[197,205] value="tested" raw="\"tested\""
      body[1]: IfStatement[209,262]
        test: CallExpression[213,220]
          callee: Identifier[213,218] name="check"
        consequent: WhileStatement[222,238]
          test: Identifier[229,230] name="y"
          body: BreakStatement[232,238]
        alternate: ExpressionStatement[245,262]
          expression: CallExpression[245,261]
            callee: MemberExpression[245,253]
              object: Identifier[245,248] name="log"
              property: Identifier[249,253] name="push"
            arguments: Literal[254,260] value="else" raw="\"else\""
      body[2]: ExpressionStatement[264,282]
        expression: CallExpression[264,281]
          callee: MemberExpression[264,272]
            object: Identifier[264,267] name="log"
            property: Identifier[268,272] name="push"
          arguments: Literal[273,280] value="after" raw="\"after\""
  body[4]: ExpressionStatement[285,300]
    expression: CallExpression[285,299]
      callee: Identifier[285,289] name="kept"
      arguments: ObjectExpression[290,298]
        properties: Property[292,296] kind="init"
          key: Identifier[292,293] name="z"
          value: Literal[295,296] value=1 raw="1"
  body[5]: ExpressionStatement[301,316]
    expression: CallExpression[301,315]
      callee: Identifier[301,305] name="kept"
      arguments: ObjectExpression[306,314]
        properties: Property[308,312] kind="init"
          key: Identifier[308,309] name="z"
          value: Literal[311,312] value=0 raw="0"
  body[6]: ExpressionStatement[317,327]
    expression: CallExpression[317,326]
      callee: Identifier[317,323] name="tested"
      arguments: Literal[324,325] value=1 raw="1"
  body[7]: ExpressionStatement[328,338]
    expression: CallExpression[328,337]
      callee: Identifier[328,334] name="tested"
      arguments: Literal[335,336] value=0 raw="0"
  body[8]: ExpressionStatement[339,363]
    expression: CallExpression[339,362]
      callee: MemberExpression[339,350]
        object: Identifier[339,346] name="console"
        property: Identifier[347,350] name="log"
      arguments: CallExpression[351,361]
        callee: MemberExpression[351,359]
          object: Identifier[351,354] name="log"
          property: Identifier[355,359] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function check() {
  log.push("check");
  return log.length > 1;
}
function kept(y) {
  log.push("kept");
  if (1) while (y.z) break;
  log.push("after");
}
function tested(y) {
  log.push("tested");
  if (check()) while (y) break; else log.push("else");
  log.push("after");
}
kept({ z: 1 });
kept({ z: 0 });
tested(1);
tested(0);
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function check(){log.push("check");return log.length>1}function kept(y){log.push("kept");if(1)while(y.z)break;log.push("after")}function tested(y){log.push("tested");if(check())while(y)break;else log.push("else");log.push("after")}kept({z:1});kept({z:0});tested(1);tested(0);console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function check(){return log.push("check"),log.length>1}function kept(y){log.push("kept"),y.z,log.push("after")}function tested(y){log.push("tested"),check()||log.push("else"),log.push("after")}kept({z:1}),kept({z:0}),tested(1),tested(0),console.log(log.join());
```

## prints {"mode":"minify","compress":{"passes":1},"mangle":{}}: code

```
var log=[];function check(){return log.push("check"),log.length>1}function kept(l){log.push("kept"),l.z,log.push("after")}function tested(l){log.push("tested"),check()||log.push("else"),log.push("after")}kept({z:1}),kept({z:0}),tested(1),tested(0),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function check() {
	log.push("check");
	return log.length > 1;
}
function kept(y) {
	log.push("kept");
	if (1) while (y.z) break;
	log.push("after");
}
function tested(y) {
	log.push("tested");
	if (check()) while (y) break;
	else log.push("else");
	log.push("after");
}
kept({ z: 1 });
kept({ z: 0 });
tested(1);
tested(0);
console.log(log.join());

```
