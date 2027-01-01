## tokenizes: tokens

```
comment[0,106|2,106|0,2]// var[107,110] name[111,114] =[115,116] [[117,118] ][118,119] ;[119,120] name[121,124] .[124,125] name[125,129] ([129,130] {[130,131] }[131,132] ==/!=/===/!==[133,135] null[136,140] ,[140,141] [[142,143] ][143,144] ==/!=/===/!==[145,148] void[149,153] num[154,155] ,[155,156] null[157,161] ==/!=/===/!==[162,164] function[165,173] ([174,175] )[175,176] {[177,178] }[178,179] ,[179,180] regexp[181,184|182,183]=/a/ ==/!=/===/!==[185,188] name[189,198] )[198,199] ;[199,200] const[201,206] name[207,214] =[215,216] {[217,218] name[219,224] :[224,225] num[226,228] }[229,230] ;[230,231] name[232,235] .[235,236] name[236,240] ([240,241] name[241,248] )[248,249] ;[249,250] name[251,254] .[254,255] name[255,259] ([259,260] name[260,267] ==/!=/===/!==[268,270] null[271,275] ?[276,277] void[278,282] num[283,284] :[285,286] name[287,294] .[294,295] name[295,300] )[300,301] ;[301,302] name[303,306] .[306,307] name[307,311] ([311,312] name[312,319] ==/!=/===/!==[320,323] null[324,328] ||[329,331] name[332,339] ==/!=/===/!==[340,343] void[344,348] num[349,350] ?[351,352] string[353,359|354,358]="none" :[360,361] name[362,369] .[369,370] name[370,375] )[375,376] ;[376,377] name[378,381] name[382,386] =[387,388] [[389,390] ][390,391] ;[391,392] name[393,396] .[396,397] name[397,401] ([401,402] name[402,406] )[406,407] ;[407,408] name[409,412] .[412,413] name[413,417] ([417,418] name[418,422] ?[423,424] name[425,429] .[429,430] name[430,436] :[437,438] +/-[439,440] num[440,441] ,[441,442] name[443,447] &&[448,450] string[451,456|452,455]="set" )[456,457] ;[457,458] comment[459,564|461,564|459,461]// var[565,568] name[569,573] =[574,575] {[576,577] }[577,578] ;[578,579] name[580,583] .[583,584] name[584,588] ([588,589] name[589,593] )[593,594] ;[594,595] name[596,599] .[599,600] name[600,604] ([604,605] name[605,609] ==/!=/===/!==[610,612] null[613,617] )[617,618] ;[618,619] name[620,623] name[624,631] =[632,633] {[634,635] }[635,636] ;[636,637] name[638,641] .[641,642] name[642,646] ([646,647] name[647,654] )[654,655] ;[655,656] name[657,664] =[665,666] null[667,671] ;[671,672] name[673,676] .[676,677] name[677,681] ([681,682] name[682,689] ==/!=/===/!==[690,692] null[693,697] )[697,698] ;[698,699] function[700,708] name[709,714] ([714,715] )[715,716] {[717,718] return[720,726] name[727,731] ==/!=/===/!==[732,734] null[735,739] ;[739,740] }[741,742] try[743,746] {[747,748] name[750,755] ([755,756] )[756,757] ;[757,758] }[759,760] catch[761,766] ([767,768] name[768,773] )[773,774] {[775,776] name[778,781] .[781,782] name[782,786] ([786,787] name[787,792] .[792,793] name[793,797] )[797,798] ;[798,799] }[800,801] const[802,807] name[808,812] =[813,814] {[815,816] }[816,817] ;[817,818] name[819,822] .[822,823] name[823,827] ([827,828] name[828,832] ,[832,833] name[834,839] ([839,840] )[840,841] )[841,842] ;[842,843] name[844,847] .[847,848] name[848,852] ([852,853] {[853,854] name[855,856] :[856,857] name[858,861] .[861,862] name[862,866] ([866,867] string[867,872|868,871]="ran" )[872,873] }[874,875] ==/!=/===/!==[876,878] null[879,883] )[883,884] ;[884,885] name[886,893] .[893,894] name[894,897] ([897,898] name[898,901] )[901,902] ;[902,903] end=904
```

## parses: tree

```
Program[0,904] sourceType="module"
  body[0]: VariableDeclaration[107,120] kind="var"
    declarations: VariableDeclarator[111,119]
      id: Identifier[111,114] name="log"
      init: ArrayExpression[117,119]
  body[1]: ExpressionStatement[121,200]
    expression: CallExpression[121,199]
      callee: MemberExpression[121,129]
        object: Identifier[121,124] name="log"
        property: Identifier[125,129] name="push"
      arguments[0]: BinaryExpression[130,140] operator="=="
        left: ObjectExpression[130,132]
        right: Literal[136,140] raw="null"
      arguments[1]: BinaryExpression[142,155] operator="==="
        left: ArrayExpression[142,144]
        right: UnaryExpression[149,155] prefix operator="void"
          argument: Literal[154,155] value=0 raw="0"
      arguments[2]: BinaryExpression[157,179] operator="!="
        left: Literal[157,161] raw="null"
        right: FunctionExpression[165,179]
          body: BlockStatement[177,179]
      arguments[3]: BinaryExpression[181,198] operator="!=="
        left: Literal[181,184] raw="/a/"
        right: Identifier[189,198] name="undefined"
  body[2]: VariableDeclaration[201,231] kind="const"
    declarations: VariableDeclarator[207,230]
      id: Identifier[207,214] name="options"
      init: ObjectExpression[217,230]
        properties: Property[219,228] kind="init"
          key: Identifier[219,224] name="value"
          value: Literal[226,228] value=42 raw="42"
  body[3]: ExpressionStatement[232,250]
    expression: CallExpression[232,249]
      callee: MemberExpression[232,240]
        object: Identifier[232,235] name="log"
        property: Identifier[236,240] name="push"
      arguments: Identifier[241,248] name="options"
  body[4]: ExpressionStatement[251,302]
    expression: CallExpression[251,301]
      callee: MemberExpression[251,259]
        object: Identifier[251,254] name="log"
        property: Identifier[255,259] name="push"
      arguments: ConditionalExpression[260,300]
        test: BinaryExpression[260,275] operator="=="
          left: Identifier[260,267] name="options"
          right: Literal[271,275] raw="null"
        consequent: UnaryExpression[278,284] prefix operator="void"
          argument: Literal[283,284] value=0 raw="0"
        alternate: MemberExpression[287,300]
          object: Identifier[287,294] name="options"
          property: Identifier[295,300] name="value"
  body[5]: ExpressionStatement[303,377]
    expression: CallExpression[303,376]
      callee: MemberExpression[303,311]
        object: Identifier[303,306] name="log"
        property: Identifier[307,311] name="push"
      arguments: ConditionalExpression[312,375]
        test: LogicalExpression[312,350] operator="||"
          left: BinaryExpression[312,328] operator="==="
            left: Identifier[312,319] name="options"
            right: Literal[324,328] raw="null"
          right: BinaryExpression[332,350] operator="==="
            left: Identifier[332,339] name="options"
            right: UnaryExpression[344,350] prefix operator="void"
              argument: Literal[349,350] value=0 raw="0"
        consequent: Literal[353,359] value="none" raw="\"none\""
        alternate: MemberExpression[362,375]
          object: Identifier[362,369] name="options"
          property: Identifier[370,375] name="value"
  body[6]: VariableDeclaration[378,392] kind="let"
    declarations: VariableDeclarator[382,391]
      id: Identifier[382,386] name="list"
      init: ArrayExpression[389,391]
  body[7]: ExpressionStatement[393,408]
    expression: CallExpression[393,407]
      callee: MemberExpression[393,401]
        object: Identifier[393,396] name="log"
        property: Identifier[397,401] name="push"
      arguments: Identifier[402,406] name="list"
  body[8]: ExpressionStatement[409,458]
    expression: CallExpression[409,457]
      callee: MemberExpression[409,417]
        object: Identifier[409,412] name="log"
        property: Identifier[413,417] name="push"
      arguments[0]: ConditionalExpression[418,441]
        test: Identifier[418,422] name="list"
        consequent: MemberExpression[425,436]
          object: Identifier[425,429] name="list"
          property: Identifier[430,436] name="length"
        alternate: UnaryExpression[439,441] prefix operator="-"
          argument: Literal[440,441] value=1 raw="1"
      arguments[1]: LogicalExpression[443,456] operator="&&"
        left: Identifier[443,447] name="list"
        right: Literal[451,456] value="set" raw="\"set\""
  body[9]: VariableDeclaration[565,579] kind="var"
    declarations: VariableDeclarator[569,578]
      id: Identifier[569,573] name="held"
      init: ObjectExpression[576,578]
  body[10]: ExpressionStatement[580,595]
    expression: CallExpression[580,594]
      callee: MemberExpression[580,588]
        object: Identifier[580,583] name="log"
        property: Identifier[584,588] name="push"
      arguments: Identifier[589,593] name="held"
  body[11]: ExpressionStatement[596,619]
    expression: CallExpression[596,618]
      callee: MemberExpression[596,604]
        object: Identifier[596,599] name="log"
        property: Identifier[600,604] name="push"
      arguments: BinaryExpression[605,617] operator="=="
        left: Identifier[605,609] name="held"
        right: Literal[613,617] raw="null"
  body[12]: VariableDeclaration[620,637] kind="let"
    declarations: VariableDeclarator[624,636]
      id: Identifier[624,631] name="changed"
      init: ObjectExpression[634,636]
  body[13]: ExpressionStatement[638,656]
    expression: CallExpression[638,655]
      callee: MemberExpression[638,646]
        object: Identifier[638,641] name="log"
        property: Identifier[642,646] name="push"
      arguments: Identifier[647,654] name="changed"
  body[14]: ExpressionStatement[657,672]
    expression: AssignmentExpression[657,671] operator="="
      left: Identifier[657,664] name="changed"
      right: Literal[667,671] raw="null"
  body[15]: ExpressionStatement[673,699]
    expression: CallExpression[673,698]
      callee: MemberExpression[673,681]
        object: Identifier[673,676] name="log"
        property: Identifier[677,681] name="push"
      arguments: BinaryExpression[682,697] operator="=="
        left: Identifier[682,689] name="changed"
        right: Literal[693,697] raw="null"
  body[16]: FunctionDeclaration[700,742]
    id: Identifier[709,714] name="early"
    body: BlockStatement[717,742]
      body: ReturnStatement[720,740]
        argument: BinaryExpression[727,739] operator="=="
          left: Identifier[727,731] name="late"
          right: Literal[735,739] raw="null"
  body[17]: TryStatement[743,801]
    block: BlockStatement[747,760]
      body: ExpressionStatement[750,758]
        expression: CallExpression[750,757]
          callee: Identifier[750,755] name="early"
    handler: CatchClause[761,801]
      param: Identifier[768,773] name="error"
      body: BlockStatement[775,801]
        body: ExpressionStatement[778,799]
          expression: CallExpression[778,798]
            callee: MemberExpression[778,786]
              object: Identifier[778,781] name="log"
              property: Identifier[782,786] name="push"
            arguments: MemberExpression[787,797]
              object: Identifier[787,792] name="error"
              property: Identifier[793,797] name="name"
  body[18]: VariableDeclaration[802,818] kind="const"
    declarations: VariableDeclarator[808,817]
      id: Identifier[808,812] name="late"
      init: ObjectExpression[815,817]
  body[19]: ExpressionStatement[819,843]
    expression: CallExpression[819,842]
      callee: MemberExpression[819,827]
        object: Identifier[819,822] name="log"
        property: Identifier[823,827] name="push"
      arguments[0]: Identifier[828,832] name="late"
      arguments[1]: CallExpression[834,841]
        callee: Identifier[834,839] name="early"
  body[20]: ExpressionStatement[844,885]
    expression: CallExpression[844,884]
      callee: MemberExpression[844,852]
        object: Identifier[844,847] name="log"
        property: Identifier[848,852] name="push"
      arguments: BinaryExpression[853,883] operator="=="
        left: ObjectExpression[853,875]
          properties: Property[855,873] kind="init"
            key: Identifier[855,856] name="a"
            value: CallExpression[858,873]
              callee: MemberExpression[858,866]
                object: Identifier[858,861] name="log"
                property: Identifier[862,866] name="push"
              arguments: Literal[867,872] value="ran" raw="\"ran\""
        right: Literal[879,883] raw="null"
  body[21]: ExpressionStatement[886,903]
    expression: CallExpression[886,902]
      callee: MemberExpression[886,897]
        object: Identifier[886,893] name="console"
        property: Identifier[894,897] name="log"
      arguments: Identifier[898,901] name="log"
```

## prints {"mode":"beautify"}: code

```
var log = [];
log.push({} == null, [] === void 0, null != function () {}, /a/ !== undefined);
const options = { value: 42 };
log.push(options);
log.push(options == null ? void 0 : options.value);
log.push(options === null || options === void 0 ? "none" : options.value);
let list = [];
log.push(list);
log.push(list ? list.length : -1, list && "set");
var held = {};
log.push(held);
log.push(held == null);
let changed = {};
log.push(changed);
changed = null;
log.push(changed == null);
function early() {
  return late == null;
}
try {
  early();
} catch (error) {
  log.push(error.name);
}
const late = {};
log.push(late, early());
log.push({ a: log.push("ran") } == null);
console.log(log);
```

## prints {"mode":"minify"}: code

```
var log=[];log.push({}==null,[]===void 0,null!=function(){},/a/!==undefined);const options={value:42};log.push(options);log.push(options==null?void 0:options.value);log.push(options===null||options===void 0?"none":options.value);let list=[];log.push(list);log.push(list?list.length:-1,list&&"set");var held={};log.push(held);log.push(held==null);let changed={};log.push(changed);changed=null;log.push(changed==null);function early(){return late==null}try{early()}catch(error){log.push(error.name)}const late={};log.push(late,early());log.push({a:log.push("ran")}==null);console.log(log);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];log.push(!1,!1,!0,!0);const options={value:42};log.push(options),log.push(options.value),log.push(options.value);let list=[];log.push(list),log.push(list.length,"set");var held={};log.push(held),log.push(held==null);let changed={};log.push(changed),changed=null,log.push(changed==null);function early(){return late==null}try{early()}catch(error){log.push(error.name)}const late={};log.push(late,early()),log.push({a:log.push("ran")}==null),console.log(log);
```

## prints {"mode":"minify","compress":{"toplevel":true,"passes":2,"pure_conversions":false},"mangle":true}: code

```
var log=[];log.push(!1,!1,!0,!0);let options={value:42};log.push(options),log.push(options.value),log.push(options.value);let list=[];log.push(list),log.push(list.length,"set");var held={};log.push(held),log.push(held==null);let changed={};log.push(changed),changed=null,log.push(changed==null);function early(){return late==null}try{early()}catch(l){log.push(l.name)}let late={};log.push(late,early()),log.push({a:log.push("ran")}==null),console.log(log);
```

## prints {"mode":"copy"}: code

```
// No object equals `null` or `undefined`: a literal, or a `let` or `const` set once to one, read past it.
var log = [];
log.push({} == null, [] === void 0, null != function () {}, /a/ !== undefined);
const options = { value: 42 };
log.push(options);
log.push(options == null ? void 0 : options.value);
log.push(options === null || options === void 0 ? "none" : options.value);
let list = [];
log.push(list);
log.push(list ? list.length : -1, list && "set");
// A `var`, a name written again or read before its declarator, and a literal running code keep the test.
var held = {};
log.push(held);
log.push(held == null);
let changed = {};
log.push(changed);
changed = null;
log.push(changed == null);
function early() {
	return late == null;
}
try {
	early();
} catch (error) {
	log.push(error.name);
}
const late = {};
log.push(late, early());
log.push({ a: log.push("ran") } == null);
console.log(log);

```
