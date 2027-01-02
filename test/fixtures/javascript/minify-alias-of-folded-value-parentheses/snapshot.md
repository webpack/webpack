## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,24] ([24,25] name[25,30] )[30,31] {[32,33] name[35,38] .[38,39] name[39,43] ([43,44] string[44,47|45,46]="g" )[47,48] ;[48,49] return[51,57] name[58,63] ;[63,64] }[65,66] const[67,72] name[73,75] =[76,77] ([78,79] name[79,80] )[80,81] =>[82,84] name[85,86] +/-[87,88] name[89,90] ;[90,91] const[92,97] name[98,100] =[101,102] name[103,105] ;[105,106] name[107,110] .[110,111] name[111,115] ([115,116] name[116,118] ([118,119] name[119,120] ([120,121] num[121,122] )[122,123] )[123,124] )[124,125] ;[125,126] const[127,132] name[133,135] =[136,137] ([138,139] name[139,140] )[140,141] =>[142,144] name[145,146] +/-[147,148] name[149,150] ;[150,151] const[152,157] name[158,160] =[161,162] name[163,165] ;[165,166] name[167,170] .[170,171] name[171,175] ([175,176] name[176,178] .[178,179] name[179,183] ([183,184] num[184,185] ,[185,186] name[187,188] ([188,189] num[189,190] )[190,191] )[191,192] )[192,193] ;[193,194] const[195,200] name[201,203] =[204,205] ([206,207] name[207,208] )[208,209] =>[210,212] name[213,214] .[214,215] name[215,221] ;[221,222] const[223,228] name[229,231] =[232,233] name[234,236] ;[236,237] name[238,241] .[241,242] name[242,246] ([246,247] name[247,249] `[249,250] template[250,251] `[251,252] )[252,253] ;[253,254] const[255,260] name[261,263] =[264,265] ([266,267] name[267,268] )[268,269] =>[270,272] name[273,274] +/-[275,276] name[277,278] ;[278,279] const[280,285] name[286,288] =[289,290] name[291,293] ;[293,294] name[295,298] .[298,299] name[299,303] ([303,304] typeof[304,310] ([311,312] name[312,314] +/-[315,316] num[317,318] )[318,319] )[319,320] ;[320,321] const[322,327] name[328,330] =[331,332] ([333,334] name[334,335] )[335,336] =>[337,339] name[340,341] +/-[342,343] name[344,345] ;[345,346] const[347,352] name[353,355] =[356,357] name[358,360] ;[360,361] name[362,365] .[365,366] name[366,370] ([370,371] +/-[371,372] name[372,374] )[374,375] ;[375,376] const[377,382] name[383,385] =[386,387] name[388,393] ([394,395] )[395,396] =>[397,399] num[400,401] ;[401,402] const[403,408] name[409,411] =[412,413] name[414,416] ;[416,417] name[418,421] .[421,422] name[422,426] ([426,427] typeof[427,433] name[434,436] ([436,437] )[437,438] )[438,439] ;[439,440] const[441,446] name[447,450] =[451,452] name[453,458] ?[459,460] name[461,469] :[470,471] name[472,482] ;[482,483] const[484,489] name[490,493] =[494,495] name[496,499] ;[499,500] name[501,504] .[504,505] name[505,509] ([509,510] name[510,513] ([513,514] string[514,518|515,517]="10" )[518,519] )[519,520] ;[520,521] const[522,527] name[528,531] =[532,533] name[534,539] ?[540,541] name[542,547] :[548,549] name[550,556] ;[556,557] const[558,563] name[564,567] =[568,569] name[570,573] ;[573,574] name[575,578] .[578,579] name[579,583] ([583,584] new[584,587] name[588,591] ([591,592] )[592,593] .[593,594] name[594,600] )[600,601] ;[601,602] const[603,608] name[609,612] =[613,614] name[615,621] ||[622,624] name[625,633] ;[633,634] const[635,640] name[641,644] =[645,646] name[647,650] ;[650,651] name[652,655] .[655,656] name[656,660] ([660,661] name[661,664] ([664,665] string[665,668|666,667]="x" )[668,669] )[669,670] ;[670,671] const[672,677] name[678,681] =[682,683] name[684,689] +/-[690,691] name[692,700] ;[700,701] const[702,707] name[708,711] =[712,713] name[714,717] ;[717,718] name[719,722] .[722,723] name[723,727] ([727,728] typeof[728,734] ([735,736] name[736,739] *[740,741] num[742,743] )[743,744] )[744,745] ;[745,746] const[747,752] name[753,756] =[757,758] name[759,765] .[765,766] name[766,775] .[775,776] name[776,784] ;[784,785] const[786,791] name[792,795] =[796,797] name[798,801] ;[801,802] name[803,806] .[806,807] name[807,811] ([811,812] name[812,815] ([815,816] )[816,817] )[817,818] ;[818,819] name[820,827] .[827,828] name[828,831] ([831,832] name[832,835] .[835,836] name[836,840] ([840,841] string[841,844|842,843]="," )[844,845] )[845,846] ;[846,847] end=848
```

## parses: tree

```
Program[0,848] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,66]
    id: Identifier[23,24] name="g"
    params: Identifier[25,30] name="value"
    body: BlockStatement[32,66]
      body[0]: ExpressionStatement[35,49]
        expression: CallExpression[35,48]
          callee: MemberExpression[35,43]
            object: Identifier[35,38] name="log"
            property: Identifier[39,43] name="push"
          arguments: Literal[44,47] value="g" raw="\"g\""
      body[1]: ReturnStatement[51,64]
        argument: Identifier[58,63] name="value"
  body[2]: VariableDeclaration[67,91] kind="const"
    declarations: VariableDeclarator[73,90]
      id: Identifier[73,75] name="q2"
      init: ArrowFunctionExpression[78,90] expression
        params: Identifier[79,80] name="h"
        body: BinaryExpression[85,90] operator="+"
          left: Identifier[85,86] name="h"
          right: Identifier[89,90] name="h"
  body[3]: VariableDeclaration[92,106] kind="const"
    declarations: VariableDeclarator[98,105]
      id: Identifier[98,100] name="a2"
      init: Identifier[103,105] name="q2"
  body[4]: ExpressionStatement[107,126]
    expression: CallExpression[107,125]
      callee: MemberExpression[107,115]
        object: Identifier[107,110] name="log"
        property: Identifier[111,115] name="push"
      arguments: CallExpression[116,124]
        callee: Identifier[116,118] name="a2"
        arguments: CallExpression[119,123]
          callee: Identifier[119,120] name="g"
          arguments: Literal[121,122] value=2 raw="2"
  body[5]: VariableDeclaration[127,151] kind="const"
    declarations: VariableDeclarator[133,150]
      id: Identifier[133,135] name="q4"
      init: ArrowFunctionExpression[138,150] expression
        params: Identifier[139,140] name="h"
        body: BinaryExpression[145,150] operator="+"
          left: Identifier[145,146] name="h"
          right: Identifier[149,150] name="h"
  body[6]: VariableDeclaration[152,166] kind="const"
    declarations: VariableDeclarator[158,165]
      id: Identifier[158,160] name="a4"
      init: Identifier[163,165] name="q4"
  body[7]: ExpressionStatement[167,194]
    expression: CallExpression[167,193]
      callee: MemberExpression[167,175]
        object: Identifier[167,170] name="log"
        property: Identifier[171,175] name="push"
      arguments: CallExpression[176,192]
        callee: MemberExpression[176,183]
          object: Identifier[176,178] name="a4"
          property: Identifier[179,183] name="call"
        arguments[0]: Literal[184,185] value=0 raw="0"
        arguments[1]: CallExpression[187,191]
          callee: Identifier[187,188] name="g"
          arguments: Literal[189,190] value=4 raw="4"
  body[8]: VariableDeclaration[195,222] kind="const"
    declarations: VariableDeclarator[201,221]
      id: Identifier[201,203] name="q6"
      init: ArrowFunctionExpression[206,221] expression
        params: Identifier[207,208] name="h"
        body: MemberExpression[213,221]
          object: Identifier[213,214] name="h"
          property: Identifier[215,221] name="length"
  body[9]: VariableDeclaration[223,237] kind="const"
    declarations: VariableDeclarator[229,236]
      id: Identifier[229,231] name="a6"
      init: Identifier[234,236] name="q6"
  body[10]: ExpressionStatement[238,254]
    expression: CallExpression[238,253]
      callee: MemberExpression[238,246]
        object: Identifier[238,241] name="log"
        property: Identifier[242,246] name="push"
      arguments: TaggedTemplateExpression[247,252]
        tag: Identifier[247,249] name="a6"
        quasi: TemplateLiteral[249,252]
          quasis: TemplateElement[250,251] value={"raw":"x","cooked":"x"} tail
  body[11]: VariableDeclaration[255,279] kind="const"
    declarations: VariableDeclarator[261,278]
      id: Identifier[261,263] name="q7"
      init: ArrowFunctionExpression[266,278] expression
        params: Identifier[267,268] name="h"
        body: BinaryExpression[273,278] operator="+"
          left: Identifier[273,274] name="h"
          right: Identifier[277,278] name="h"
  body[12]: VariableDeclaration[280,294] kind="const"
    declarations: VariableDeclarator[286,293]
      id: Identifier[286,288] name="a7"
      init: Identifier[291,293] name="q7"
  body[13]: ExpressionStatement[295,321]
    expression: CallExpression[295,320]
      callee: MemberExpression[295,303]
        object: Identifier[295,298] name="log"
        property: Identifier[299,303] name="push"
      arguments: UnaryExpression[304,319] prefix operator="typeof"
        argument: BinaryExpression[312,318] operator="+"
          left: Identifier[312,314] name="a7"
          right: Literal[317,318] value=1 raw="1"
  body[14]: VariableDeclaration[322,346] kind="const"
    declarations: VariableDeclarator[328,345]
      id: Identifier[328,330] name="q8"
      init: ArrowFunctionExpression[333,345] expression
        params: Identifier[334,335] name="h"
        body: BinaryExpression[340,345] operator="+"
          left: Identifier[340,341] name="h"
          right: Identifier[344,345] name="h"
  body[15]: VariableDeclaration[347,361] kind="const"
    declarations: VariableDeclarator[353,360]
      id: Identifier[353,355] name="a8"
      init: Identifier[358,360] name="q8"
  body[16]: ExpressionStatement[362,376]
    expression: CallExpression[362,375]
      callee: MemberExpression[362,370]
        object: Identifier[362,365] name="log"
        property: Identifier[366,370] name="push"
      arguments: UnaryExpression[371,374] prefix operator="-"
        argument: Identifier[372,374] name="a8"
  body[17]: VariableDeclaration[377,402] kind="const"
    declarations: VariableDeclarator[383,401]
      id: Identifier[383,385] name="q9"
      init: ArrowFunctionExpression[388,401] expression async
        body: Literal[400,401] value=1 raw="1"
  body[18]: VariableDeclaration[403,417] kind="const"
    declarations: VariableDeclarator[409,416]
      id: Identifier[409,411] name="a9"
      init: Identifier[414,416] name="q9"
  body[19]: ExpressionStatement[418,440]
    expression: CallExpression[418,439]
      callee: MemberExpression[418,426]
        object: Identifier[418,421] name="log"
        property: Identifier[422,426] name="push"
      arguments: UnaryExpression[427,438] prefix operator="typeof"
        argument: CallExpression[434,438]
          callee: Identifier[434,436] name="a9"
  body[20]: VariableDeclaration[441,483] kind="const"
    declarations: VariableDeclarator[447,482]
      id: Identifier[447,450] name="q10"
      init: ConditionalExpression[453,482]
        test: Identifier[453,458] name="isNaN"
        consequent: Identifier[461,469] name="parseInt"
        alternate: Identifier[472,482] name="parseFloat"
  body[21]: VariableDeclaration[484,500] kind="const"
    declarations: VariableDeclarator[490,499]
      id: Identifier[490,493] name="a10"
      init: Identifier[496,499] name="q10"
  body[22]: ExpressionStatement[501,521]
    expression: CallExpression[501,520]
      callee: MemberExpression[501,509]
        object: Identifier[501,504] name="log"
        property: Identifier[505,509] name="push"
      arguments: CallExpression[510,519]
        callee: Identifier[510,513] name="a10"
        arguments: Literal[514,518] value="10" raw="\"10\""
  body[23]: VariableDeclaration[522,557] kind="const"
    declarations: VariableDeclarator[528,556]
      id: Identifier[528,531] name="q11"
      init: ConditionalExpression[534,556]
        test: Identifier[534,539] name="isNaN"
        consequent: Identifier[542,547] name="Array"
        alternate: Identifier[550,556] name="Object"
  body[24]: VariableDeclaration[558,574] kind="const"
    declarations: VariableDeclarator[564,573]
      id: Identifier[564,567] name="a11"
      init: Identifier[570,573] name="q11"
  body[25]: ExpressionStatement[575,602]
    expression: CallExpression[575,601]
      callee: MemberExpression[575,583]
        object: Identifier[575,578] name="log"
        property: Identifier[579,583] name="push"
      arguments: MemberExpression[584,600]
        object: NewExpression[584,593]
          callee: Identifier[588,591] name="a11"
        property: Identifier[594,600] name="length"
  body[26]: VariableDeclaration[603,634] kind="const"
    declarations: VariableDeclarator[609,633]
      id: Identifier[609,612] name="q12"
      init: LogicalExpression[615,633] operator="||"
        left: Identifier[615,621] name="escape"
        right: Identifier[625,633] name="parseInt"
  body[27]: VariableDeclaration[635,651] kind="const"
    declarations: VariableDeclarator[641,650]
      id: Identifier[641,644] name="a12"
      init: Identifier[647,650] name="q12"
  body[28]: ExpressionStatement[652,671]
    expression: CallExpression[652,670]
      callee: MemberExpression[652,660]
        object: Identifier[652,655] name="log"
        property: Identifier[656,660] name="push"
      arguments: CallExpression[661,669]
        callee: Identifier[661,664] name="a12"
        arguments: Literal[665,668] value="x" raw="\"x\""
  body[29]: VariableDeclaration[672,701] kind="const"
    declarations: VariableDeclarator[678,700]
      id: Identifier[678,681] name="q13"
      init: BinaryExpression[684,700] operator="+"
        left: Identifier[684,689] name="isNaN"
        right: Identifier[692,700] name="isFinite"
  body[30]: VariableDeclaration[702,718] kind="const"
    declarations: VariableDeclarator[708,717]
      id: Identifier[708,711] name="a13"
      init: Identifier[714,717] name="q13"
  body[31]: ExpressionStatement[719,746]
    expression: CallExpression[719,745]
      callee: MemberExpression[719,727]
        object: Identifier[719,722] name="log"
        property: Identifier[723,727] name="push"
      arguments: UnaryExpression[728,744] prefix operator="typeof"
        argument: BinaryExpression[736,743] operator="*"
          left: Identifier[736,739] name="a13"
          right: Literal[742,743] value=3 raw="3"
  body[32]: VariableDeclaration[747,785] kind="const"
    declarations: VariableDeclarator[753,784]
      id: Identifier[753,756] name="q14"
      init: MemberExpression[759,784]
        object: MemberExpression[759,775]
          object: Identifier[759,765] name="Object"
          property: Identifier[766,775] name="prototype"
        property: Identifier[776,784] name="toString"
  body[33]: VariableDeclaration[786,802] kind="const"
    declarations: VariableDeclarator[792,801]
      id: Identifier[792,795] name="a14"
      init: Identifier[798,801] name="q14"
  body[34]: ExpressionStatement[803,819]
    expression: CallExpression[803,818]
      callee: MemberExpression[803,811]
        object: Identifier[803,806] name="log"
        property: Identifier[807,811] name="push"
      arguments: CallExpression[812,817]
        callee: Identifier[812,815] name="a14"
  body[35]: ExpressionStatement[820,847]
    expression: CallExpression[820,846]
      callee: MemberExpression[820,831]
        object: Identifier[820,827] name="console"
        property: Identifier[828,831] name="log"
      arguments: CallExpression[832,845]
        callee: MemberExpression[832,840]
          object: Identifier[832,835] name="log"
          property: Identifier[836,840] name="join"
        arguments: Literal[841,844] value="," raw="\",\""
```

## prints {"mode":"beautify"}: code

```
var log = [];
function g(value) {
  log.push("g");
  return value;
}
const q2 = (h) => h + h;
const a2 = q2;
log.push(a2(g(2)));
const q4 = (h) => h + h;
const a4 = q4;
log.push(a4.call(0, g(4)));
const q6 = (h) => h.length;
const a6 = q6;
log.push(a6`x`);
const q7 = (h) => h + h;
const a7 = q7;
log.push(typeof (a7 + 1));
const q8 = (h) => h + h;
const a8 = q8;
log.push(-a8);
const q9 = async () => 1;
const a9 = q9;
log.push(typeof a9());
const q10 = isNaN ? parseInt : parseFloat;
const a10 = q10;
log.push(a10("10"));
const q11 = isNaN ? Array : Object;
const a11 = q11;
log.push((new a11()).length);
const q12 = escape || parseInt;
const a12 = q12;
log.push(a12("x"));
const q13 = isNaN + isFinite;
const a13 = q13;
log.push(typeof (a13 * 3));
const q14 = Object.prototype.toString;
const a14 = q14;
log.push(a14());
console.log(log.join(","));
```

## prints {"mode":"minify"}: code

```
var log=[];function g(value){log.push("g");return value}const q2=h=>h+h;const a2=q2;log.push(a2(g(2)));const q4=h=>h+h;const a4=q4;log.push(a4.call(0,g(4)));const q6=h=>h.length;const a6=q6;log.push(a6`x`);const q7=h=>h+h;const a7=q7;log.push(typeof(a7+1));const q8=h=>h+h;const a8=q8;log.push(-a8);const q9=async()=>1;const a9=q9;log.push(typeof a9());const q10=isNaN?parseInt:parseFloat;const a10=q10;log.push(a10("10"));const q11=isNaN?Array:Object;const a11=q11;log.push((new a11).length);const q12=escape||parseInt;const a12=q12;log.push(a12("x"));const q13=isNaN+isFinite;const a13=q13;log.push(typeof(a13*3));const q14=Object.prototype.toString;const a14=q14;log.push(a14());console.log(log.join(","));
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":true}: code

```
var log=[];function g(value){return log.push("g"),value}log.push((h=>h+h)(g(2)));log.push((h=>h+h).call(0,g(4)));log.push((h=>h.length)`x`);log.push(typeof((h=>h+h)+1));log.push(-(h=>h+h));log.push(typeof(async()=>1)());log.push((isNaN?parseInt:parseFloat)("10"));log.push((new(isNaN?Array:Object)).length);log.push((escape||parseInt)("x"));let q13=isNaN+isFinite;log.push(typeof(q13*3));log.push((0,Object.prototype.toString)());console.log(log.join(","));
```

## prints {"mode":"copy"}: code

```
var log = [];
function g(value) {
	log.push("g");
	return value;
}
const q2 = (h) => h + h;
const a2 = q2;
log.push(a2(g(2)));
const q4 = (h) => h + h;
const a4 = q4;
log.push(a4.call(0, g(4)));
const q6 = (h) => h.length;
const a6 = q6;
log.push(a6`x`);
const q7 = (h) => h + h;
const a7 = q7;
log.push(typeof (a7 + 1));
const q8 = (h) => h + h;
const a8 = q8;
log.push(-a8);
const q9 = async () => 1;
const a9 = q9;
log.push(typeof a9());
const q10 = isNaN ? parseInt : parseFloat;
const a10 = q10;
log.push(a10("10"));
const q11 = isNaN ? Array : Object;
const a11 = q11;
log.push(new a11().length);
const q12 = escape || parseInt;
const a12 = q12;
log.push(a12("x"));
const q13 = isNaN + isFinite;
const a13 = q13;
log.push(typeof (a13 * 3));
const q14 = Object.prototype.toString;
const a14 = q14;
log.push(a14());
console.log(log.join(","));

```
