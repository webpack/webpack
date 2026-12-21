## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,21] ,[21,22] name[23,31] )[31,32] {[33,34] return[36,42] typeof[43,49] name[50,55] </>/<=/>=[56,57] string[58,61|59,60]="u" ?[62,63] string[64,73|65,72]="missing" :[74,75] name[76,84] ;[84,85] }[86,87] function[88,96] name[97,103] ([103,104] name[104,109] ,[109,110] name[111,119] )[119,120] {[121,122] return[124,130] typeof[131,137] name[138,143] </>/<=/>=[144,145] string[146,149|147,148]="u" ?[150,151] name[152,157] :[158,159] typeof[160,166] name[167,175] </>/<=/>=[176,177] string[178,181|179,180]="u" ?[182,183] name[184,192] :[193,194] string[195,204|196,203]="missing" ;[204,205] }[206,207] function[208,216] name[217,224] ([224,225] name[225,230] ,[230,231] name[232,236] )[236,237] {[238,239] return[241,247] !/~[248,249] ([249,250] ([250,251] name[251,255] ??[256,258] num[259,261] )[261,262] ==/!=/===/!==[263,266] ([267,268] typeof[268,274] name[275,280] </>/<=/>=[281,282] string[283,286|284,285]="u" )[286,287] )[287,288] ;[288,289] }[290,291] function[292,300] name[301,312] ([312,313] name[313,318] ,[318,319] name[320,324] )[324,325] {[326,327] return[329,335] name[336,340] ==/!=/===/!==[341,344] function[345,353] ([354,355] )[355,356] {[357,358] return[359,365] typeof[366,372] name[373,378] </>/<=/>=[379,380] string[381,384|382,383]="u" ;[384,385] }[386,387] ([387,388] )[388,389] ;[389,390] }[391,392] function[393,401] name[402,412] ([412,413] name[413,418] ,[418,419] name[420,425] )[425,426] {[427,428] return[430,436] function[437,445] ([446,447] )[447,448] {[449,450] return[451,457] typeof[458,464] name[465,470] </>/<=/>=[471,472] string[473,476|474,475]="u" ;[476,477] }[478,479] ([479,480] )[480,481] </>/<=/>=[482,483] name[484,489] ;[489,490] }[491,492] name[493,500] .[500,501] name[501,504] ([504,505] name[505,511] ([511,512] void[512,516] num[517,518] ,[518,519] num[520,521] )[521,522] ,[522,523] name[524,530] ([530,531] null[531,535] ,[535,536] num[537,538] )[538,539] ,[539,540] name[541,547] ([547,548] void[548,552] num[553,554] ,[554,555] num[556,557] )[557,558] )[558,559] ;[559,560] name[561,568] .[568,569] name[569,572] ([572,573] name[573,580] ([580,581] void[581,585] num[586,587] ,[587,588] false[589,594] )[594,595] ,[595,596] name[597,604] ([604,605] {[605,606] }[606,607] ,[607,608] num[609,610] )[610,611] )[611,612] ;[612,613] name[614,621] .[621,622] name[622,625] ([625,626] name[626,637] ([637,638] void[638,642] num[643,644] ,[644,645] true[646,650] )[650,651] ,[651,652] name[653,663] ([663,664] num[664,665] ,[665,666] num[667,668] )[668,669] )[669,670] ;[670,671] comment[672,753|674,753|672,674]// name[754,764] .[764,765] name[765,784] =[785,786] [[787,788] name[788,794] ,[794,795] name[796,802] ,[802,803] name[804,811] ,[811,812] name[813,824] ,[824,825] name[826,836] ][836,837] ;[837,838] end=839
```

## parses: tree

```
Program[0,839] sourceType="module"
  body[0]: FunctionDeclaration[0,87]
    id: Identifier[9,15] name="choose"
    params[0]: Identifier[16,21] name="value"
    params[1]: Identifier[23,31] name="fallback"
    body: BlockStatement[33,87]
      body: ReturnStatement[36,85]
        argument: ConditionalExpression[43,84]
          test: BinaryExpression[43,61] operator=">"
            left: UnaryExpression[43,55] prefix operator="typeof"
              argument: Identifier[50,55] name="value"
            right: Literal[58,61] value="u" raw="\"u\""
          consequent: Literal[64,73] value="missing" raw="\"missing\""
          alternate: Identifier[76,84] name="fallback"
  body[1]: FunctionDeclaration[88,207]
    id: Identifier[97,103] name="nested"
    params[0]: Identifier[104,109] name="value"
    params[1]: Identifier[111,119] name="fallback"
    body: BlockStatement[121,207]
      body: ReturnStatement[124,205]
        argument: ConditionalExpression[131,204]
          test: BinaryExpression[131,149] operator="<"
            left: UnaryExpression[131,143] prefix operator="typeof"
              argument: Identifier[138,143] name="value"
            right: Literal[146,149] value="u" raw="\"u\""
          consequent: Identifier[152,157] name="value"
          alternate: ConditionalExpression[160,204]
            test: BinaryExpression[160,181] operator="<"
              left: UnaryExpression[160,175] prefix operator="typeof"
                argument: Identifier[167,175] name="fallback"
              right: Literal[178,181] value="u" raw="\"u\""
            consequent: Identifier[184,192] name="fallback"
            alternate: Literal[195,204] value="missing" raw="\"missing\""
  body[2]: FunctionDeclaration[208,291]
    id: Identifier[217,224] name="compare"
    params[0]: Identifier[225,230] name="value"
    params[1]: Identifier[232,236] name="left"
    body: BlockStatement[238,291]
      body: ReturnStatement[241,289]
        argument: UnaryExpression[248,288] prefix operator="!"
          argument: BinaryExpression[250,287] operator="==="
            left: LogicalExpression[251,261] operator="??"
              left: Identifier[251,255] name="left"
              right: Literal[259,261] value=16 raw="16"
            right: BinaryExpression[268,286] operator=">"
              left: UnaryExpression[268,280] prefix operator="typeof"
                argument: Identifier[275,280] name="value"
              right: Literal[283,286] value="u" raw="\"u\""
  body[3]: FunctionDeclaration[292,392]
    id: Identifier[301,312] name="equalInline"
    params[0]: Identifier[313,318] name="value"
    params[1]: Identifier[320,324] name="left"
    body: BlockStatement[326,392]
      body: ReturnStatement[329,390]
        argument: BinaryExpression[336,389] operator="==="
          left: Identifier[336,340] name="left"
          right: CallExpression[345,389]
            callee: FunctionExpression[345,387]
              body: BlockStatement[357,387]
                body: ReturnStatement[359,385]
                  argument: BinaryExpression[366,384] operator=">"
                    left: UnaryExpression[366,378] prefix operator="typeof"
                      argument: Identifier[373,378] name="value"
                    right: Literal[381,384] value="u" raw="\"u\""
  body[4]: FunctionDeclaration[393,492]
    id: Identifier[402,412] name="lessInline"
    params[0]: Identifier[413,418] name="value"
    params[1]: Identifier[420,425] name="right"
    body: BlockStatement[427,492]
      body: ReturnStatement[430,490]
        argument: BinaryExpression[437,489] operator="<"
          left: CallExpression[437,481]
            callee: FunctionExpression[437,479]
              body: BlockStatement[449,479]
                body: ReturnStatement[451,477]
                  argument: BinaryExpression[458,476] operator=">"
                    left: UnaryExpression[458,470] prefix operator="typeof"
                      argument: Identifier[465,470] name="value"
                    right: Literal[473,476] value="u" raw="\"u\""
          right: Identifier[484,489] name="right"
  body[5]: ExpressionStatement[493,560]
    expression: CallExpression[493,559]
      callee: MemberExpression[493,504]
        object: Identifier[493,500] name="console"
        property: Identifier[501,504] name="log"
      arguments[0]: CallExpression[505,522]
        callee: Identifier[505,511] name="choose"
        arguments[0]: UnaryExpression[512,518] prefix operator="void"
          argument: Literal[517,518] value=0 raw="0"
        arguments[1]: Literal[520,521] value=0 raw="0"
      arguments[1]: CallExpression[524,539]
        callee: Identifier[524,530] name="choose"
        arguments[0]: Literal[531,535] raw="null"
        arguments[1]: Literal[537,538] value=2 raw="2"
      arguments[2]: CallExpression[541,558]
        callee: Identifier[541,547] name="nested"
        arguments[0]: UnaryExpression[548,554] prefix operator="void"
          argument: Literal[553,554] value=0 raw="0"
        arguments[1]: Literal[556,557] value=3 raw="3"
  body[6]: ExpressionStatement[561,613]
    expression: CallExpression[561,612]
      callee: MemberExpression[561,572]
        object: Identifier[561,568] name="console"
        property: Identifier[569,572] name="log"
      arguments[0]: CallExpression[573,595]
        callee: Identifier[573,580] name="compare"
        arguments[0]: UnaryExpression[581,587] prefix operator="void"
          argument: Literal[586,587] value=0 raw="0"
        arguments[1]: Literal[589,594] value=false raw="false"
      arguments[1]: CallExpression[597,611]
        callee: Identifier[597,604] name="compare"
        arguments[0]: ObjectExpression[605,607]
        arguments[1]: Literal[609,610] value=0 raw="0"
  body[7]: ExpressionStatement[614,671]
    expression: CallExpression[614,670]
      callee: MemberExpression[614,625]
        object: Identifier[614,621] name="console"
        property: Identifier[622,625] name="log"
      arguments[0]: CallExpression[626,651]
        callee: Identifier[626,637] name="equalInline"
        arguments[0]: UnaryExpression[638,644] prefix operator="void"
          argument: Literal[643,644] value=0 raw="0"
        arguments[1]: Literal[646,650] value=true raw="true"
      arguments[1]: CallExpression[653,669]
        callee: Identifier[653,663] name="lessInline"
        arguments[0]: Literal[664,665] value=0 raw="0"
        arguments[1]: Literal[667,668] value=1 raw="1"
  body[8]: ExpressionStatement[754,838]
    expression: AssignmentExpression[754,837] operator="="
      left: MemberExpression[754,784]
        object: Identifier[754,764] name="globalThis"
        property: Identifier[765,784] name="minifyEqualityCases"
      right: ArrayExpression[787,837]
        elements[0]: Identifier[788,794] name="choose"
        elements[1]: Identifier[796,802] name="nested"
        elements[2]: Identifier[804,811] name="compare"
        elements[3]: Identifier[813,824] name="equalInline"
        elements[4]: Identifier[826,836] name="lessInline"
```

## prints {"mode":"beautify"}: code

```
function choose(value, fallback) {
  return typeof value > "u" ? "missing" : fallback;
}
function nested(value, fallback) {
  return typeof value < "u" ? value : typeof fallback <
    "u" ? fallback : "missing";
}
function compare(value, left) {
  return !((left ?? 16) === typeof value > "u");
}
function equalInline(value, left) {
  return left ===
    function () {
      return typeof value > "u";
    }();
}
function lessInline(value, right) {
  return function () {
      return typeof value > "u";
    }() <
    right;
}
console.log(choose(void 0, 0), choose(null, 2), nested(void 0, 3));
console.log(compare(void 0, false), compare({}, 0));
console.log(equalInline(void 0, true), lessInline(0, 1));
globalThis.minifyEqualityCases = [
  choose,
  nested,
  compare,
  equalInline,
  lessInline
];
```

## prints {"mode":"minify"}: code

```
function choose(value,fallback){return typeof value>"u"?"missing":fallback}function nested(value,fallback){return typeof value<"u"?value:typeof fallback<"u"?fallback:"missing"}function compare(value,left){return!((left??16)===typeof value>"u")}function equalInline(value,left){return left===function(){return typeof value>"u"}()}function lessInline(value,right){return function(){return typeof value>"u"}()<right}console.log(choose(void 0,0),choose(null,2),nested(void 0,3));console.log(compare(void 0,false),compare({},0));console.log(equalInline(void 0,true),lessInline(0,1));globalThis.minifyEqualityCases=[choose,nested,compare,equalInline,lessInline];
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
function choose(value,fallback){return typeof value>`u`?`missing`:fallback}function nested(value,fallback){return typeof value<`u`?value:typeof fallback<`u`?fallback:`missing`}function compare(value,left){return(left??16)!==typeof value>`u`}function equalInline(value,left){return left===typeof value>`u`}function lessInline(value,right){return typeof value>`u`<right}console.log(choose(void 0,0),choose(null,2),nested(void 0,3)),console.log(compare(void 0,!1),compare({},0)),console.log(equalInline(void 0,!0),lessInline(0,1)),globalThis.minifyEqualityCases=[choose,nested,compare,equalInline,lessInline];
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":true}: code

```
function choose(e,n){return typeof e>`u`?`missing`:n}function nested(e,n){return typeof e<`u`?e:typeof n<`u`?n:`missing`}function compare(e,n){return(n??16)!==typeof e>`u`}function equalInline(e,n){return n===typeof e>`u`}function lessInline(e,n){return typeof e>`u`<n}console.log(choose(void 0,0),choose(null,2),nested(void 0,3)),console.log(compare(void 0,!1),compare({},0)),console.log(equalInline(void 0,!0),lessInline(0,1)),globalThis.minifyEqualityCases=[choose,nested,compare,equalInline,lessInline];
```

## prints {"mode":"copy"}: code

```
function choose(value, fallback) {
	return typeof value > "u" ? "missing" : fallback;
}
function nested(value, fallback) {
	return typeof value < "u" ? value : typeof fallback < "u" ? fallback : "missing";
}
function compare(value, left) {
	return !((left ?? 16) === (typeof value > "u"));
}
function equalInline(value, left) {
	return left === function () { return typeof value > "u"; }();
}
function lessInline(value, right) {
	return function () { return typeof value > "u"; }() < right;
}
console.log(choose(void 0, 0), choose(null, 2), nested(void 0, 3));
console.log(compare(void 0, false), compare({}, 0));
console.log(equalInline(void 0, true), lessInline(0, 1));
// Keep the comparisons observable when the invariant preset drops local helpers.
globalThis.minifyEqualityCases = [choose, nested, compare, equalInline, lessInline];

```
