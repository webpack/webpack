## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,31] ([31,32] name[32,37] ,[37,38] name[39,46] )[46,47] {[48,49] if[51,53] ([54,55] !/~[55,56] name[56,61] )[61,62] return[63,69] true[70,74] ;[74,75] name[77,84] ([84,85] string[85,94|86,93]="invalid" )[94,95] ;[95,96] return[98,104] false[105,110] ;[110,111] }[112,113] function[114,122] name[123,130] ([130,131] name[131,136] ,[136,137] name[138,145] )[145,146] {[147,148] if[150,152] ([153,154] !/~[154,155] name[155,160] )[160,161] return[162,168] true[169,173] ;[173,174] name[176,183] ([183,184] string[184,193|185,192]="counted" )[193,194] ;[194,195] return[197,203] num[204,205] ;[205,206] }[207,208] function[209,217] name[218,223] ([223,224] name[224,228] ,[228,229] name[230,237] )[237,238] {[239,240] if[242,244] ([245,246] name[246,250] ==/!=/===/!==[251,254] num[255,256] )[256,257] return[258,264] false[265,270] ;[270,271] name[273,280] ([280,281] string[281,288|282,287]="equal" )[288,289] ;[289,290] return[292,298] true[299,303] ;[303,304] }[305,306] function[307,315] name[316,320] ([320,321] name[321,325] ,[325,326] name[327,334] )[334,335] {[336,337] if[339,341] ([342,343] name[343,347] </>/<=/>=[348,349] num[350,351] )[351,352] return[353,359] false[360,365] ;[365,366] name[368,375] ([375,376] string[376,382|377,381]="less" )[382,383] ;[383,384] return[386,392] true[393,397] ;[397,398] }[399,400] function[401,409] name[410,414] ([414,415] name[415,418] )[418,419] {[420,421] name[423,426] .[426,427] name[427,431] ([431,432] name[432,435] )[435,436] ;[436,437] }[438,439] name[440,447] .[447,448] name[448,451] ([451,452] name[454,462] ([462,463] num[463,464] ,[464,465] name[466,470] )[470,471] ,[471,472] name[474,482] ([482,483] num[483,484] ,[484,485] name[486,490] )[490,491] ,[491,492] name[494,501] ([501,502] num[502,503] ,[503,504] name[505,509] )[509,510] ,[510,511] name[513,520] ([520,521] num[521,522] ,[522,523] name[524,528] )[528,529] ,[529,530] name[532,537] ([537,538] num[538,539] ,[539,540] name[541,545] )[545,546] ,[546,547] name[549,554] ([554,555] num[555,556] ,[556,557] name[558,562] )[562,563] ,[563,564] name[566,570] ([570,571] num[571,572] ,[572,573] name[574,578] )[578,579] ,[579,580] name[582,586] ([586,587] num[587,588] ,[588,589] name[590,594] )[594,595] ,[595,596] name[598,601] .[601,602] name[602,606] ([606,607] )[607,608] )[609,610] ;[610,611] end=612
```

## parses: tree

```
Program[0,612] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,113]
    id: Identifier[23,31] name="validate"
    params[0]: Identifier[32,37] name="error"
    params[1]: Identifier[39,46] name="trigger"
    body: BlockStatement[48,113]
      body[0]: IfStatement[51,75]
        test: UnaryExpression[55,61] prefix operator="!"
          argument: Identifier[56,61] name="error"
        consequent: ReturnStatement[63,75]
          argument: Literal[70,74] value=true raw="true"
      body[1]: ExpressionStatement[77,96]
        expression: CallExpression[77,95]
          callee: Identifier[77,84] name="trigger"
          arguments: Literal[85,94] value="invalid" raw="\"invalid\""
      body[2]: ReturnStatement[98,111]
        argument: Literal[105,110] value=false raw="false"
  body[2]: FunctionDeclaration[114,208]
    id: Identifier[123,130] name="counted"
    params[0]: Identifier[131,136] name="error"
    params[1]: Identifier[138,145] name="trigger"
    body: BlockStatement[147,208]
      body[0]: IfStatement[150,174]
        test: UnaryExpression[154,160] prefix operator="!"
          argument: Identifier[155,160] name="error"
        consequent: ReturnStatement[162,174]
          argument: Literal[169,173] value=true raw="true"
      body[1]: ExpressionStatement[176,195]
        expression: CallExpression[176,194]
          callee: Identifier[176,183] name="trigger"
          arguments: Literal[184,193] value="counted" raw="\"counted\""
      body[2]: ReturnStatement[197,206]
        argument: Literal[204,205] value=1 raw="1"
  body[3]: FunctionDeclaration[209,306]
    id: Identifier[218,223] name="equal"
    params[0]: Identifier[224,228] name="kind"
    params[1]: Identifier[230,237] name="trigger"
    body: BlockStatement[239,306]
      body[0]: IfStatement[242,271]
        test: BinaryExpression[246,256] operator="==="
          left: Identifier[246,250] name="kind"
          right: Literal[255,256] value=1 raw="1"
        consequent: ReturnStatement[258,271]
          argument: Literal[265,270] value=false raw="false"
      body[1]: ExpressionStatement[273,290]
        expression: CallExpression[273,289]
          callee: Identifier[273,280] name="trigger"
          arguments: Literal[281,288] value="equal" raw="\"equal\""
      body[2]: ReturnStatement[292,304]
        argument: Literal[299,303] value=true raw="true"
  body[4]: FunctionDeclaration[307,400]
    id: Identifier[316,320] name="less"
    params[0]: Identifier[321,325] name="kind"
    params[1]: Identifier[327,334] name="trigger"
    body: BlockStatement[336,400]
      body[0]: IfStatement[339,366]
        test: BinaryExpression[343,351] operator="<"
          left: Identifier[343,347] name="kind"
          right: Literal[350,351] value=1 raw="1"
        consequent: ReturnStatement[353,366]
          argument: Literal[360,365] value=false raw="false"
      body[1]: ExpressionStatement[368,384]
        expression: CallExpression[368,383]
          callee: Identifier[368,375] name="trigger"
          arguments: Literal[376,382] value="less" raw="\"less\""
      body[2]: ReturnStatement[386,398]
        argument: Literal[393,397] value=true raw="true"
  body[5]: FunctionDeclaration[401,439]
    id: Identifier[410,414] name="push"
    params: Identifier[415,418] name="tag"
    body: BlockStatement[420,439]
      body: ExpressionStatement[423,437]
        expression: CallExpression[423,436]
          callee: MemberExpression[423,431]
            object: Identifier[423,426] name="log"
            property: Identifier[427,431] name="push"
          arguments: Identifier[432,435] name="tag"
  body[6]: ExpressionStatement[440,611]
    expression: CallExpression[440,610]
      callee: MemberExpression[440,451]
        object: Identifier[440,447] name="console"
        property: Identifier[448,451] name="log"
      arguments[0]: CallExpression[454,471]
        callee: Identifier[454,462] name="validate"
        arguments[0]: Literal[463,464] value=0 raw="0"
        arguments[1]: Identifier[466,470] name="push"
      arguments[1]: CallExpression[474,491]
        callee: Identifier[474,482] name="validate"
        arguments[0]: Literal[483,484] value=1 raw="1"
        arguments[1]: Identifier[486,490] name="push"
      arguments[2]: CallExpression[494,510]
        callee: Identifier[494,501] name="counted"
        arguments[0]: Literal[502,503] value=0 raw="0"
        arguments[1]: Identifier[505,509] name="push"
      arguments[3]: CallExpression[513,529]
        callee: Identifier[513,520] name="counted"
        arguments[0]: Literal[521,522] value=2 raw="2"
        arguments[1]: Identifier[524,528] name="push"
      arguments[4]: CallExpression[532,546]
        callee: Identifier[532,537] name="equal"
        arguments[0]: Literal[538,539] value=1 raw="1"
        arguments[1]: Identifier[541,545] name="push"
      arguments[5]: CallExpression[549,563]
        callee: Identifier[549,554] name="equal"
        arguments[0]: Literal[555,556] value=2 raw="2"
        arguments[1]: Identifier[558,562] name="push"
      arguments[6]: CallExpression[566,579]
        callee: Identifier[566,570] name="less"
        arguments[0]: Literal[571,572] value=0 raw="0"
        arguments[1]: Identifier[574,578] name="push"
      arguments[7]: CallExpression[582,595]
        callee: Identifier[582,586] name="less"
        arguments[0]: Literal[587,588] value=2 raw="2"
        arguments[1]: Identifier[590,594] name="push"
      arguments[8]: CallExpression[598,608]
        callee: MemberExpression[598,606]
          object: Identifier[598,601] name="log"
          property: Identifier[602,606] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function validate(error, trigger) {
  if (!error) return true;
  trigger("invalid");
  return false;
}
function counted(error, trigger) {
  if (!error) return true;
  trigger("counted");
  return 1;
}
function equal(kind, trigger) {
  if (kind === 1) return false;
  trigger("equal");
  return true;
}
function less(kind, trigger) {
  if (kind < 1) return false;
  trigger("less");
  return true;
}
function push(tag) {
  log.push(tag);
}
console.log(
  validate(0, push),
  validate(1, push),
  counted(0, push),
  counted(2, push),
  equal(1, push),
  equal(2, push),
  less(0, push),
  less(2, push),
  log.join()
);
```

## prints {"mode":"minify"}: code

```
var log=[];function validate(error,trigger){if(!error)return true;trigger("invalid");return false}function counted(error,trigger){if(!error)return true;trigger("counted");return 1}function equal(kind,trigger){if(kind===1)return false;trigger("equal");return true}function less(kind,trigger){if(kind<1)return false;trigger("less");return true}function push(tag){log.push(tag)}console.log(validate(0,push),validate(1,push),counted(0,push),counted(2,push),equal(1,push),equal(2,push),less(0,push),less(2,push),log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function validate(error,trigger){return!error||(trigger("invalid"),!1)}function counted(error,trigger){return!error||(trigger("counted"),1)}function equal(kind,trigger){return kind!==1&&(trigger("equal"),!0)}function less(kind,trigger){return kind<1?!1:(trigger("less"),!0)}function push(tag){log.push(tag)}console.log(validate(0,push),validate(1,push),counted(0,push),counted(2,push),equal(1,push),equal(2,push),less(0,push),less(2,push),log.join());
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var log=[];function validate(error,trigger){return!error||(trigger(`invalid`),!1)}function counted(error,trigger){return!error||(trigger(`counted`),1)}function equal(kind,trigger){return kind!==1&&(trigger(`equal`),!0)}function less(kind,trigger){return kind<1?!1:(trigger(`less`),!0)}function push(tag){log.push(tag)}console.log(validate(0,push),validate(1,push),counted(0,push),counted(2,push),equal(1,push),equal(2,push),less(0,push),less(2,push),log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function validate(error, trigger) {
	if (!error) return true;
	trigger("invalid");
	return false;
}
function counted(error, trigger) {
	if (!error) return true;
	trigger("counted");
	return 1;
}
function equal(kind, trigger) {
	if (kind === 1) return false;
	trigger("equal");
	return true;
}
function less(kind, trigger) {
	if (kind < 1) return false;
	trigger("less");
	return true;
}
function push(tag) {
	log.push(tag);
}
console.log(
	validate(0, push),
	validate(1, push),
	counted(0, push),
	counted(2, push),
	equal(1, push),
	equal(2, push),
	less(0, push),
	less(2, push),
	log.join()
);

```
