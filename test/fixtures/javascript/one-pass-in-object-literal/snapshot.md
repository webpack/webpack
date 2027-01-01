## tokenizes: tokens

```
const[0,5] name[6,12] =[13,14] {[15,16] name[17,25] :[25,26] string[27,32|28,31]="bar" ,[32,33] name[34,35] :[35,36] true[37,41] }[42,43] ;[43,44] string[45,55|46,54]="someprop" in[56,58] name[59,65] ;[65,66] string[67,77|68,76]="someprop" in[78,80] name[81,87] ;[87,88] name[89,92] name[93,98] =[99,100] {[101,102] name[103,104] :[104,105] num[106,107] }[108,109] ;[109,110] string[111,114|112,113]="x" in[115,117] name[118,123] ,[123,124] num[125,126] in[127,129] name[130,135] ;[135,136] name[137,144] .[144,145] name[145,148] ([148,149] string[149,152|150,151]="a" in[153,155] name[156,161] )[161,162] ;[162,163] string[164,167|165,166]="x" in[168,170] {[171,172] name[173,174] :[174,175] num[176,177] }[178,179] ;[179,180] string[182,185|183,184]="x" in[186,188] {[189,190] name[191,192] :[192,193] name[194,201] .[201,202] name[202,205] ([205,206] string[206,212|207,211]="runs" )[212,213] }[214,215] ;[215,216] regexp[217,220|218,219]=/x/ in[221,223] {[224,225] name[226,227] :[227,228] num[229,230] }[231,232] ;[232,233] name[234,240] ([240,241] name[241,248] .[248,249] name[249,252] ([252,253] string[253,258|254,257]="key" )[258,259] )[259,260] in[261,263] {[264,265] name[266,267] :[267,268] num[269,270] }[271,272] ;[272,273] string[274,277|275,276]="x" in[278,280] [[281,282] ][282,283] ;[283,284] try[285,288] {[289,290] string[292,295|293,294]="x" in[296,298] name[299,303] ;[303,304] }[305,306] catch[307,312] ([313,314] name[314,315] )[315,316] {[317,318] name[320,327] .[327,328] name[328,331] ([331,332] string[332,343|333,342]="dead zone" )[343,344] ;[344,345] }[346,347] name[348,351] name[352,356] =[357,358] {[359,360] name[361,362] :[362,363] num[364,365] }[366,367] ;[367,368] function[369,377] name[378,379] ([379,380] )[380,381] {[382,383] string[385,388|386,387]="x" in[389,391] name[392,397] ;[397,398] return[400,406] num[407,408] ;[408,409] }[410,411] try[412,415] {[416,417] name[419,420] ([420,421] )[421,422] ;[422,423] }[424,425] catch[426,431] ([432,433] name[433,434] )[434,435] {[436,437] name[439,446] .[446,447] name[447,450] ([450,451] string[451,472|452,471]="dead zone in a call" )[472,473] ;[473,474] }[475,476] const[477,482] name[483,488] =[489,490] {[491,492] name[493,494] :[494,495] num[496,497] }[498,499] ;[499,500] name[501,508] .[508,509] name[509,512] ([512,513] name[513,514] ([514,515] )[515,516] )[516,517] ;[517,518] end=519
```

## parses: tree

```
Program[0,519] sourceType="module"
  body[0]: VariableDeclaration[0,44] kind="const"
    declarations: VariableDeclarator[6,43]
      id: Identifier[6,12] name="object"
      init: ObjectExpression[15,43]
        properties[0]: Property[17,32] kind="init"
          key: Identifier[17,25] name="someprop"
          value: Literal[27,32] value="bar" raw="\"bar\""
        properties[1]: Property[34,41] kind="init"
          key: Identifier[34,35] name="o"
          value: Literal[37,41] value=true raw="true"
  body[1]: ExpressionStatement[45,66]
    expression: BinaryExpression[45,65] operator="in"
      left: Literal[45,55] value="someprop" raw="\"someprop\""
      right: Identifier[59,65] name="object"
  body[2]: ExpressionStatement[67,88]
    expression: BinaryExpression[67,87] operator="in"
      left: Literal[67,77] value="someprop" raw="\"someprop\""
      right: Identifier[81,87] name="object"
  body[3]: VariableDeclaration[89,110] kind="let"
    declarations: VariableDeclarator[93,109]
      id: Identifier[93,98] name="asked"
      init: ObjectExpression[101,109]
        properties: Property[103,107] kind="init"
          key: Identifier[103,104] name="a"
          value: Literal[106,107] value=1 raw="1"
  body[4]: ExpressionStatement[111,136]
    expression: SequenceExpression[111,135]
      expressions[0]: BinaryExpression[111,123] operator="in"
        left: Literal[111,114] value="x" raw="\"x\""
        right: Identifier[118,123] name="asked"
      expressions[1]: BinaryExpression[125,135] operator="in"
        left: Literal[125,126] value=1 raw="1"
        right: Identifier[130,135] name="asked"
  body[5]: ExpressionStatement[137,163]
    expression: CallExpression[137,162]
      callee: MemberExpression[137,148]
        object: Identifier[137,144] name="console"
        property: Identifier[145,148] name="log"
      arguments: BinaryExpression[149,161] operator="in"
        left: Literal[149,152] value="a" raw="\"a\""
        right: Identifier[156,161] name="asked"
  body[6]: ExpressionStatement[164,180]
    expression: BinaryExpression[164,179] operator="in"
      left: Literal[164,167] value="x" raw="\"x\""
      right: ObjectExpression[171,179]
        properties: Property[173,177] kind="init"
          key: Identifier[173,174] name="a"
          value: Literal[176,177] value=1 raw="1"
  body[7]: ExpressionStatement[182,216]
    expression: BinaryExpression[182,215] operator="in"
      left: Literal[182,185] value="x" raw="\"x\""
      right: ObjectExpression[189,215]
        properties: Property[191,213] kind="init"
          key: Identifier[191,192] name="a"
          value: CallExpression[194,213]
            callee: MemberExpression[194,205]
              object: Identifier[194,201] name="console"
              property: Identifier[202,205] name="log"
            arguments: Literal[206,212] value="runs" raw="\"runs\""
  body[8]: ExpressionStatement[217,233]
    expression: BinaryExpression[217,232] operator="in"
      left: Literal[217,220] raw="/x/"
      right: ObjectExpression[224,232]
        properties: Property[226,230] kind="init"
          key: Identifier[226,227] name="a"
          value: Literal[229,230] value=1 raw="1"
  body[9]: ExpressionStatement[234,273]
    expression: BinaryExpression[234,272] operator="in"
      left: CallExpression[234,260]
        callee: Identifier[234,240] name="String"
        arguments: CallExpression[241,259]
          callee: MemberExpression[241,252]
            object: Identifier[241,248] name="console"
            property: Identifier[249,252] name="log"
          arguments: Literal[253,258] value="key" raw="\"key\""
      right: ObjectExpression[264,272]
        properties: Property[266,270] kind="init"
          key: Identifier[266,267] name="a"
          value: Literal[269,270] value=1 raw="1"
  body[10]: ExpressionStatement[274,284]
    expression: BinaryExpression[274,283] operator="in"
      left: Literal[274,277] value="x" raw="\"x\""
      right: ArrayExpression[281,283]
  body[11]: TryStatement[285,347]
    block: BlockStatement[289,306]
      body: ExpressionStatement[292,304]
        expression: BinaryExpression[292,303] operator="in"
          left: Literal[292,295] value="x" raw="\"x\""
          right: Identifier[299,303] name="late"
    handler: CatchClause[307,347]
      param: Identifier[314,315] name="e"
      body: BlockStatement[317,347]
        body: ExpressionStatement[320,345]
          expression: CallExpression[320,344]
            callee: MemberExpression[320,331]
              object: Identifier[320,327] name="console"
              property: Identifier[328,331] name="log"
            arguments: Literal[332,343] value="dead zone" raw="\"dead zone\""
  body[12]: VariableDeclaration[348,368] kind="let"
    declarations: VariableDeclarator[352,367]
      id: Identifier[352,356] name="late"
      init: ObjectExpression[359,367]
        properties: Property[361,365] kind="init"
          key: Identifier[361,362] name="a"
          value: Literal[364,365] value=1 raw="1"
  body[13]: FunctionDeclaration[369,411]
    id: Identifier[378,379] name="f"
    body: BlockStatement[382,411]
      body[0]: ExpressionStatement[385,398]
        expression: BinaryExpression[385,397] operator="in"
          left: Literal[385,388] value="x" raw="\"x\""
          right: Identifier[392,397] name="later"
      body[1]: ReturnStatement[400,409]
        argument: Literal[407,408] value=1 raw="1"
  body[14]: TryStatement[412,476]
    block: BlockStatement[416,425]
      body: ExpressionStatement[419,423]
        expression: CallExpression[419,422]
          callee: Identifier[419,420] name="f"
    handler: CatchClause[426,476]
      param: Identifier[433,434] name="e"
      body: BlockStatement[436,476]
        body: ExpressionStatement[439,474]
          expression: CallExpression[439,473]
            callee: MemberExpression[439,450]
              object: Identifier[439,446] name="console"
              property: Identifier[447,450] name="log"
            arguments: Literal[451,472] value="dead zone in a call" raw="\"dead zone in a call\""
  body[15]: VariableDeclaration[477,500] kind="const"
    declarations: VariableDeclarator[483,499]
      id: Identifier[483,488] name="later"
      init: ObjectExpression[491,499]
        properties: Property[493,497] kind="init"
          key: Identifier[493,494] name="a"
          value: Literal[496,497] value=1 raw="1"
  body[16]: ExpressionStatement[501,518]
    expression: CallExpression[501,517]
      callee: MemberExpression[501,512]
        object: Identifier[501,508] name="console"
        property: Identifier[509,512] name="log"
      arguments: CallExpression[513,516]
        callee: Identifier[513,514] name="f"
```

## prints {"mode":"beautify"}: code

```
const object = { someprop: "bar", o: true };
"someprop" in object;
"someprop" in object;
let asked = { a: 1 };
"x" in asked, 1 in asked;
console.log("a" in asked);
"x" in { a: 1 };

"x" in { a: console.log("runs") };
/x/  in { a: 1 };
String(console.log("key")) in { a: 1 };
"x" in [];
try {
  "x" in late;
} catch (e) {
  console.log("dead zone");
}
let late = { a: 1 };
function f() {
  "x" in later;
  return 1;
}
try {
  f();
} catch (e) {
  console.log("dead zone in a call");
}
const later = { a: 1 };
console.log(f());
```

## prints {"mode":"minify"}: code

```
const object={someprop:"bar",o:true};"someprop"in object;"someprop"in object;let asked={a:1};"x"in asked,1 in asked;console.log("a"in asked);"x"in{a:1};"x"in{a:console.log("runs")};/x/ in{a:1};String(console.log("key"))in{a:1};"x"in[];try{"x"in late}catch(e){console.log("dead zone")}let late={a:1};function f(){"x"in later;return 1}try{f()}catch(e){console.log("dead zone in a call")}const later={a:1};console.log(f());
```

## prints {"mode":"minify","compress":{"toplevel":true,"pure_conversions":false},"mangle":false}: code

```
console.log("a"in{a:1}),"x"in{a:console.log("runs")};/x/ in{a:1};String(console.log("key"))in{a:1},"x"in[];try{"x"in late}catch(e){console.log("dead zone")}let late={a:1};function f(){return"x"in later,1}try{f()}catch(e){console.log("dead zone in a call")}let later={a:1};console.log(f());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
const object={someprop:"bar",o:!0};"someprop"in object,"someprop"in object;let asked={a:1};"x"in asked,1 in asked,console.log("a"in asked),"x"in{a:console.log("runs")},/x/ in{a:1},String(console.log("key"))in{a:1},"x"in[];try{"x"in late}catch(e){console.log("dead zone")}let late={a:1};function f(){return"x"in later,1}try{f()}catch(e){console.log("dead zone in a call")}const later={a:1};console.log(f());
```

## prints {"mode":"copy"}: code

```
const object = { someprop: "bar", o: true };
"someprop" in object;
"someprop" in object;
let asked = { a: 1 };
"x" in asked, 1 in asked;
console.log("a" in asked);
"x" in { a: 1 };

"x" in { a: console.log("runs") };
/x/ in { a: 1 };
String(console.log("key")) in { a: 1 };
"x" in [];
try {
	"x" in late;
} catch (e) {
	console.log("dead zone");
}
let late = { a: 1 };
function f() {
	"x" in later;
	return 1;
}
try {
	f();
} catch (e) {
	console.log("dead zone in a call");
}
const later = { a: 1 };
console.log(f());

```
