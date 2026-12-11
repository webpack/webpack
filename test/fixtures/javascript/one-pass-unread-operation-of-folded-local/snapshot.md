## tokenizes: tokens

```
comment[0,72|2,72|0,2]// var[73,76] name[77,80] =[81,82] [[83,84] ][84,85] ;[85,86] function[87,95] name[96,99] ([99,100] name[100,105] )[105,106] {[107,108] name[110,113] .[113,114] name[114,118] ([118,119] name[119,124] )[124,125] ;[125,126] }[127,128] function[129,137] name[138,144] ([144,145] )[145,146] {[147,148] var[150,153] name[154,155] =[156,157] num[158,160] ;[160,161] name[163,164] +/-[165,166] string[167,170|168,169]="0" ;[170,171] ++/--[173,175] name[175,176] ;[176,177] name[179,182] ([182,183] name[183,184] )[184,185] ;[185,186] }[187,188] function[189,197] name[198,204] ([204,205] )[205,206] {[207,208] var[210,213] name[214,215] =[216,217] num[218,220] ;[220,221] name[223,224] *[225,226] num[227,228] ;[228,229] +/-[231,232] name[232,233] ;[233,234] name[236,237] ++/--[237,239] ;[239,240] name[242,245] ([245,246] name[246,247] )[247,248] ;[248,249] }[250,251] function[252,260] name[261,266] ([266,267] )[267,268] {[269,270] var[272,275] name[276,277] =[278,279] num[280,281] ;[281,282] name[284,287] ([287,288] string[288,294|289,293]="call" )[294,295] ;[295,296] name[298,299] +/-[300,301] string[302,305|303,304]="0" ;[305,306] ++/--[308,310] name[310,311] ;[311,312] name[314,317] ([317,318] name[318,319] )[319,320] ;[320,321] }[322,323] function[324,332] name[333,341] ([341,342] name[342,347] )[347,348] {[349,350] var[352,355] name[356,357] =[358,359] num[360,362] ;[362,363] name[365,366] +/-[367,368] name[369,374] ;[374,375] ++/--[377,379] name[379,380] ;[380,381] name[383,386] ([386,387] name[387,388] )[388,389] ;[389,390] }[391,392] function[393,401] name[402,407] ([407,408] name[408,413] )[413,414] {[415,416] var[418,421] name[422,423] =[424,425] string[426,429|427,428]="a" ;[429,430] name[432,433] in[434,436] name[437,442] ;[442,443] name[445,446] _=[447,449] string[450,453|451,452]="b" ;[453,454] name[456,459] ([459,460] name[460,461] )[461,462] ;[462,463] }[464,465] name[466,472] ([472,473] )[473,474] ;[474,475] name[476,482] ([482,483] )[483,484] ;[484,485] name[486,491] ([491,492] )[492,493] ;[493,494] name[495,503] ([503,504] {[504,505] name[506,513] ([513,514] )[514,515] {[516,517] name[518,521] .[521,522] name[522,526] ([526,527] string[527,536|528,535]="valueOf" )[536,537] ;[537,538] return[539,545] num[546,547] ;[547,548] }[549,550] }[551,552] )[552,553] ;[553,554] name[555,560] ([560,561] {[561,562] name[563,564] :[564,565] num[566,567] }[568,569] )[569,570] ;[570,571] name[572,579] .[579,580] name[580,583] ([583,584] name[584,587] )[587,588] ;[588,589] end=590
```

## parses: tree

```
Program[0,590] sourceType="module"
  body[0]: VariableDeclaration[73,86] kind="var"
    declarations: VariableDeclarator[77,85]
      id: Identifier[77,80] name="log"
      init: ArrayExpression[83,85]
  body[1]: FunctionDeclaration[87,128]
    id: Identifier[96,99] name="use"
    params: Identifier[100,105] name="value"
    body: BlockStatement[107,128]
      body: ExpressionStatement[110,126]
        expression: CallExpression[110,125]
          callee: MemberExpression[110,118]
            object: Identifier[110,113] name="log"
            property: Identifier[114,118] name="push"
          arguments: Identifier[119,124] name="value"
  body[2]: FunctionDeclaration[129,188]
    id: Identifier[138,144] name="joined"
    body: BlockStatement[147,188]
      body[0]: VariableDeclaration[150,161] kind="var"
        declarations: VariableDeclarator[154,160]
          id: Identifier[154,155] name="x"
          init: Literal[158,160] value=10 raw="10"
      body[1]: ExpressionStatement[163,171]
        expression: BinaryExpression[163,170] operator="+"
          left: Identifier[163,164] name="x"
          right: Literal[167,170] value="0" raw="\"0\""
      body[2]: ExpressionStatement[173,177]
        expression: UpdateExpression[173,176] prefix operator="++"
          argument: Identifier[175,176] name="x"
      body[3]: ExpressionStatement[179,186]
        expression: CallExpression[179,185]
          callee: Identifier[179,182] name="use"
          arguments: Identifier[183,184] name="x"
  body[3]: FunctionDeclaration[189,251]
    id: Identifier[198,204] name="scaled"
    body: BlockStatement[207,251]
      body[0]: VariableDeclaration[210,221] kind="var"
        declarations: VariableDeclarator[214,220]
          id: Identifier[214,215] name="x"
          init: Literal[218,220] value=10 raw="10"
      body[1]: ExpressionStatement[223,229]
        expression: BinaryExpression[223,228] operator="*"
          left: Identifier[223,224] name="x"
          right: Literal[227,228] value=2 raw="2"
      body[2]: ExpressionStatement[231,234]
        expression: UnaryExpression[231,233] prefix operator="-"
          argument: Identifier[232,233] name="x"
      body[3]: ExpressionStatement[236,240]
        expression: UpdateExpression[236,239] operator="++"
          argument: Identifier[236,237] name="x"
      body[4]: ExpressionStatement[242,249]
        expression: CallExpression[242,248]
          callee: Identifier[242,245] name="use"
          arguments: Identifier[246,247] name="x"
  body[4]: FunctionDeclaration[252,323]
    id: Identifier[261,266] name="after"
    body: BlockStatement[269,323]
      body[0]: VariableDeclaration[272,282] kind="var"
        declarations: VariableDeclarator[276,281]
          id: Identifier[276,277] name="x"
          init: Literal[280,281] value=1 raw="1"
      body[1]: ExpressionStatement[284,296]
        expression: CallExpression[284,295]
          callee: Identifier[284,287] name="use"
          arguments: Literal[288,294] value="call" raw="\"call\""
      body[2]: ExpressionStatement[298,306]
        expression: BinaryExpression[298,305] operator="+"
          left: Identifier[298,299] name="x"
          right: Literal[302,305] value="0" raw="\"0\""
      body[3]: ExpressionStatement[308,312]
        expression: UpdateExpression[308,311] prefix operator="++"
          argument: Identifier[310,311] name="x"
      body[4]: ExpressionStatement[314,321]
        expression: CallExpression[314,320]
          callee: Identifier[314,317] name="use"
          arguments: Identifier[318,319] name="x"
  body[5]: FunctionDeclaration[324,392]
    id: Identifier[333,341] name="converts"
    params: Identifier[342,347] name="other"
    body: BlockStatement[349,392]
      body[0]: VariableDeclaration[352,363] kind="var"
        declarations: VariableDeclarator[356,362]
          id: Identifier[356,357] name="x"
          init: Literal[360,362] value=10 raw="10"
      body[1]: ExpressionStatement[365,375]
        expression: BinaryExpression[365,374] operator="+"
          left: Identifier[365,366] name="x"
          right: Identifier[369,374] name="other"
      body[2]: ExpressionStatement[377,381]
        expression: UpdateExpression[377,380] prefix operator="++"
          argument: Identifier[379,380] name="x"
      body[3]: ExpressionStatement[383,390]
        expression: CallExpression[383,389]
          callee: Identifier[383,386] name="use"
          arguments: Identifier[387,388] name="x"
  body[6]: FunctionDeclaration[393,465]
    id: Identifier[402,407] name="tests"
    params: Identifier[408,413] name="other"
    body: BlockStatement[415,465]
      body[0]: VariableDeclaration[418,430] kind="var"
        declarations: VariableDeclarator[422,429]
          id: Identifier[422,423] name="x"
          init: Literal[426,429] value="a" raw="\"a\""
      body[1]: ExpressionStatement[432,443]
        expression: BinaryExpression[432,442] operator="in"
          left: Identifier[432,433] name="x"
          right: Identifier[437,442] name="other"
      body[2]: ExpressionStatement[445,454]
        expression: AssignmentExpression[445,453] operator="+="
          left: Identifier[445,446] name="x"
          right: Literal[450,453] value="b" raw="\"b\""
      body[3]: ExpressionStatement[456,463]
        expression: CallExpression[456,462]
          callee: Identifier[456,459] name="use"
          arguments: Identifier[460,461] name="x"
  body[7]: ExpressionStatement[466,475]
    expression: CallExpression[466,474]
      callee: Identifier[466,472] name="joined"
  body[8]: ExpressionStatement[476,485]
    expression: CallExpression[476,484]
      callee: Identifier[476,482] name="scaled"
  body[9]: ExpressionStatement[486,494]
    expression: CallExpression[486,493]
      callee: Identifier[486,491] name="after"
  body[10]: ExpressionStatement[495,554]
    expression: CallExpression[495,553]
      callee: Identifier[495,503] name="converts"
      arguments: ObjectExpression[504,552]
        properties: Property[506,550] method kind="init"
          key: Identifier[506,513] name="valueOf"
          value: FunctionExpression[513,550]
            body: BlockStatement[516,550]
              body[0]: ExpressionStatement[518,538]
                expression: CallExpression[518,537]
                  callee: MemberExpression[518,526]
                    object: Identifier[518,521] name="log"
                    property: Identifier[522,526] name="push"
                  arguments: Literal[527,536] value="valueOf" raw="\"valueOf\""
              body[1]: ReturnStatement[539,548]
                argument: Literal[546,547] value=1 raw="1"
  body[11]: ExpressionStatement[555,571]
    expression: CallExpression[555,570]
      callee: Identifier[555,560] name="tests"
      arguments: ObjectExpression[561,569]
        properties: Property[563,567] kind="init"
          key: Identifier[563,564] name="a"
          value: Literal[566,567] value=1 raw="1"
  body[12]: ExpressionStatement[572,589]
    expression: CallExpression[572,588]
      callee: MemberExpression[572,583]
        object: Identifier[572,579] name="console"
        property: Identifier[580,583] name="log"
      arguments: Identifier[584,587] name="log"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function use(value) {
  log.push(value);
}
function joined() {
  var x = 10;
  x + "0";
  ++x;
  use(x);
}
function scaled() {
  var x = 10;
  x * 2;
  -x;
  x++;
  use(x);
}
function after() {
  var x = 1;
  use("call");
  x + "0";
  ++x;
  use(x);
}
function converts(other) {
  var x = 10;
  x + other;
  ++x;
  use(x);
}
function tests(other) {
  var x = "a";
  x in other;
  x += "b";
  use(x);
}
joined();
scaled();
after();
converts(
  {
    valueOf() {
      log.push("valueOf");
      return 1;
    }
  }
);
tests({ a: 1 });
console.log(log);
```

## prints {"mode":"minify"}: code

```
var log=[];function use(value){log.push(value)}function joined(){var x=10;x+"0";++x;use(x)}function scaled(){var x=10;x*2;-x;x++;use(x)}function after(){var x=1;use("call");x+"0";++x;use(x)}function converts(other){var x=10;x+other;++x;use(x)}function tests(other){var x="a";x in other;x+="b";use(x)}joined();scaled();after();converts({valueOf(){log.push("valueOf");return 1}});tests({a:1});console.log(log);
```

## prints {"mode":"minify","compress":{"pure_conversions":false},"mangle":false}: code

```
var log=[];function use(value){log.push(value)}function joined(){use(11)}function scaled(){use(11)}function after(){use("call"),use(2)}function converts(other){10+other,use(11)}function tests(other){"a"in other,use("ab")}joined(),scaled(),after(),converts({valueOf:()=>(log.push("valueOf"),1)}),tests({a:1}),console.log(log);
```

## prints {"mode":"minify","compress":{"toplevel":true,"passes":2,"pure_conversions":false},"mangle":true}: code

```
var log=[];function use(e){log.push(e)}use(11),use(11),use("call"),use(2),function(e){10+e,use(11)}({valueOf:()=>(log.push("valueOf"),1)}),"a"in{a:1},use("ab"),console.log(log);
```

## prints {"mode":"copy"}: code

```
// An unread operation goes where the locals it reads fold to constants.
var log = [];
function use(value) {
	log.push(value);
}
function joined() {
	var x = 10;
	x + "0";
	++x;
	use(x);
}
function scaled() {
	var x = 10;
	x * 2;
	-x;
	x++;
	use(x);
}
function after() {
	var x = 1;
	use("call");
	x + "0";
	++x;
	use(x);
}
function converts(other) {
	var x = 10;
	x + other;
	++x;
	use(x);
}
function tests(other) {
	var x = "a";
	x in other;
	x += "b";
	use(x);
}
joined();
scaled();
after();
converts({ valueOf() { log.push("valueOf"); return 1; } });
tests({ a: 1 });
console.log(log);

```
