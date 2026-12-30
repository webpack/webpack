## tokenizes: tokens

```
comment[0,75|2,75|0,2]// comment[76,136|78,136|76,78]// var[137,140] name[141,144] =[145,146] [[147,148] ][148,149] ;[149,150] var[151,154] name[155,160] =[161,162] num[163,164] ;[164,165] function[166,174] name[175,179] ([179,180] )[180,181] {[182,183] return[185,191] string[192,198|193,197]="held" ;[198,199] }[200,201] function[202,210] name[211,218] ([218,219] name[219,224] )[224,225] {[226,227] return[229,235] !/~[236,237] name[237,242] ;[242,243] }[244,245] function[246,254] name[255,262] ([262,263] name[263,268] )[268,269] {[270,271] return[273,279] name[280,285] ==/!=/===/!==[286,288] null[289,293] ?[294,295] void[296,300] num[301,302] :[303,304] name[305,310] ;[310,311] }[312,313] function[314,322] name[323,327] ([327,328] name[328,332] )[332,333] {[334,335] return[337,343] name[344,348] ?[349,350] void[351,355] num[356,357] :[358,359] num[360,361] ;[361,362] }[363,364] function[365,373] name[374,380] ([380,381] )[381,382] {[383,384] return[386,392] ++/--[393,395] name[395,400] ;[400,401] }[402,403] function[404,412] name[413,421] ([421,422] name[422,426] )[426,427] {[428,429] var[431,434] name[435,440] =[441,442] num[443,444] ;[444,445] return[447,453] name[454,458] ?[459,460] name[461,466] :[467,468] name[469,475] ([475,476] )[476,477] ;[477,478] }[479,480] function[481,489] name[490,499] ([499,500] name[500,501] )[501,502] {[503,504] return[506,512] name[513,514] </>/<=/>=[515,516] num[517,518] ?[519,520] num[521,522] :[523,524] name[525,526] *[527,528] name[529,538] ([538,539] name[539,540] +/-[541,542] num[543,544] )[544,545] ;[545,546] }[547,548] function[549,557] name[558,565] ([565,566] )[566,567] {[568,569] return[571,577] name[578,587] .[587,588] name[588,594] ;[594,595] }[596,597] function[598,606] name[607,613] ([613,614] name[614,619] )[619,620] {[621,622] return[624,630] name[631,636] *[637,638] num[639,640] ;[640,641] }[642,643] name[644,647] .[647,648] name[648,652] ([652,653] name[653,657] ([657,658] )[658,659] ,[659,660] name[661,668] ([668,669] {[669,670] }[670,671] )[671,672] ,[672,673] name[674,681] ([681,682] null[682,686] )[686,687] ,[687,688] name[689,693] ([693,694] true[694,698] )[698,699] ,[699,700] name[701,709] ([709,710] num[710,711] )[711,712] ,[712,713] name[714,719] )[719,720] ;[720,721] name[722,725] .[725,726] name[726,730] ([730,731] name[731,740] ([740,741] num[741,742] )[742,743] ,[743,744] name[745,754] ([754,755] num[755,756] )[756,757] ,[757,758] name[759,766] ([766,767] num[767,768] ,[768,769] num[770,771] )[771,772] ,[772,773] typeof[774,780] name[781,787] )[787,788] ;[788,789] name[790,797] .[797,798] name[798,801] ([801,802] name[802,805] .[805,806] name[806,810] ([810,811] )[811,812] )[812,813] ;[813,814] end=815
```

## parses: tree

```
Program[0,815] sourceType="module"
  body[0]: VariableDeclaration[137,150] kind="var"
    declarations: VariableDeclarator[141,149]
      id: Identifier[141,144] name="log"
      init: ArrayExpression[147,149]
  body[1]: VariableDeclaration[151,165] kind="var"
    declarations: VariableDeclarator[155,164]
      id: Identifier[155,160] name="count"
      init: Literal[163,164] value=0 raw="0"
  body[2]: FunctionDeclaration[166,201]
    id: Identifier[175,179] name="held"
    body: BlockStatement[182,201]
      body: ReturnStatement[185,199]
        argument: Literal[192,198] value="held" raw="\"held\""
  body[3]: FunctionDeclaration[202,245]
    id: Identifier[211,218] name="negated"
    params: Identifier[219,224] name="value"
    body: BlockStatement[226,245]
      body: ReturnStatement[229,243]
        argument: UnaryExpression[236,242] prefix operator="!"
          argument: Identifier[237,242] name="value"
  body[4]: FunctionDeclaration[246,313]
    id: Identifier[255,262] name="nullish"
    params: Identifier[263,268] name="value"
    body: BlockStatement[270,313]
      body: ReturnStatement[273,311]
        argument: ConditionalExpression[280,310]
          test: BinaryExpression[280,293] operator="=="
            left: Identifier[280,285] name="value"
            right: Literal[289,293] raw="null"
          consequent: UnaryExpression[296,302] prefix operator="void"
            argument: Literal[301,302] value=0 raw="0"
          alternate: Identifier[305,310] name="value"
  body[5]: FunctionDeclaration[314,364]
    id: Identifier[323,327] name="tail"
    params: Identifier[328,332] name="flag"
    body: BlockStatement[334,364]
      body: ReturnStatement[337,362]
        argument: ConditionalExpression[344,361]
          test: Identifier[344,348] name="flag"
          consequent: UnaryExpression[351,357] prefix operator="void"
            argument: Literal[356,357] value=5 raw="5"
          alternate: Literal[360,361] value=5 raw="5"
  body[6]: FunctionDeclaration[365,403]
    id: Identifier[374,380] name="bumped"
    body: BlockStatement[383,403]
      body: ReturnStatement[386,401]
        argument: UpdateExpression[393,400] prefix operator="++"
          argument: Identifier[395,400] name="count"
  body[7]: FunctionDeclaration[404,480]
    id: Identifier[413,421] name="shadowed"
    params: Identifier[422,426] name="flag"
    body: BlockStatement[428,480]
      body[0]: VariableDeclaration[431,445] kind="var"
        declarations: VariableDeclarator[435,444]
          id: Identifier[435,440] name="count"
          init: Literal[443,444] value=5 raw="5"
      body[1]: ReturnStatement[447,478]
        argument: ConditionalExpression[454,477]
          test: Identifier[454,458] name="flag"
          consequent: Identifier[461,466] name="count"
          alternate: CallExpression[469,477]
            callee: Identifier[469,475] name="bumped"
  body[8]: FunctionDeclaration[481,548]
    id: Identifier[490,499] name="recursive"
    params: Identifier[500,501] name="n"
    body: BlockStatement[503,548]
      body: ReturnStatement[506,546]
        argument: ConditionalExpression[513,545]
          test: BinaryExpression[513,518] operator="<"
            left: Identifier[513,514] name="n"
            right: Literal[517,518] value=2 raw="2"
          consequent: Literal[521,522] value=1 raw="1"
          alternate: BinaryExpression[525,545] operator="*"
            left: Identifier[525,526] name="n"
            right: CallExpression[529,545]
              callee: Identifier[529,538] name="recursive"
              arguments: BinaryExpression[539,544] operator="-"
                left: Identifier[539,540] name="n"
                right: Literal[543,544] value=1 raw="1"
  body[9]: FunctionDeclaration[549,597]
    id: Identifier[558,565] name="counted"
    body: BlockStatement[568,597]
      body: ReturnStatement[571,595]
        argument: MemberExpression[578,594]
          object: Identifier[578,587] name="arguments"
          property: Identifier[588,594] name="length"
  body[10]: FunctionDeclaration[598,643]
    id: Identifier[607,613] name="folded"
    params: Identifier[614,619] name="value"
    body: BlockStatement[621,643]
      body: ReturnStatement[624,641]
        argument: BinaryExpression[631,640] operator="*"
          left: Identifier[631,636] name="value"
          right: Literal[639,640] value=2 raw="2"
  body[11]: ExpressionStatement[644,721]
    expression: CallExpression[644,720]
      callee: MemberExpression[644,652]
        object: Identifier[644,647] name="log"
        property: Identifier[648,652] name="push"
      arguments[0]: CallExpression[653,659]
        callee: Identifier[653,657] name="held"
      arguments[1]: CallExpression[661,672]
        callee: Identifier[661,668] name="negated"
        arguments: ObjectExpression[669,671]
      arguments[2]: CallExpression[674,687]
        callee: Identifier[674,681] name="nullish"
        arguments: Literal[682,686] raw="null"
      arguments[3]: CallExpression[689,699]
        callee: Identifier[689,693] name="tail"
        arguments: Literal[694,698] value=true raw="true"
      arguments[4]: CallExpression[701,712]
        callee: Identifier[701,709] name="shadowed"
        arguments: Literal[710,711] value=0 raw="0"
      arguments[5]: Identifier[714,719] name="count"
  body[12]: ExpressionStatement[722,789]
    expression: CallExpression[722,788]
      callee: MemberExpression[722,730]
        object: Identifier[722,725] name="log"
        property: Identifier[726,730] name="push"
      arguments[0]: CallExpression[731,743]
        callee: Identifier[731,740] name="recursive"
        arguments: Literal[741,742] value=4 raw="4"
      arguments[1]: CallExpression[745,757]
        callee: Identifier[745,754] name="recursive"
        arguments: Literal[755,756] value=3 raw="3"
      arguments[2]: CallExpression[759,772]
        callee: Identifier[759,766] name="counted"
        arguments[0]: Literal[767,768] value=1 raw="1"
        arguments[1]: Literal[770,771] value=2 raw="2"
      arguments[3]: UnaryExpression[774,787] prefix operator="typeof"
        argument: Identifier[781,787] name="folded"
  body[13]: ExpressionStatement[790,814]
    expression: CallExpression[790,813]
      callee: MemberExpression[790,801]
        object: Identifier[790,797] name="console"
        property: Identifier[798,801] name="log"
      arguments: CallExpression[802,812]
        callee: MemberExpression[802,810]
          object: Identifier[802,805] name="log"
          property: Identifier[806,810] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
var count = 0;
function held() {
  return "held";
}
function negated(value) {
  return !value;
}
function nullish(value) {
  return value == null ? void 0 : value;
}
function tail(flag) {
  return flag ? void 5 : 5;
}
function bumped() {
  return ++count;
}
function shadowed(flag) {
  var count = 5;
  return flag ? count : bumped();
}
function recursive(n) {
  return n < 2 ? 1 : n * recursive(n - 1);
}
function counted() {
  return arguments.length;
}
function folded(value) {
  return value * 2;
}
log.push(held(), negated({}), nullish(null), tail(true), shadowed(0), count);
log.push(recursive(4), recursive(3), counted(1, 2), typeof folded);
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];var count=0;function held(){return"held"}function negated(value){return!value}function nullish(value){return value==null?void 0:value}function tail(flag){return flag?void 5:5}function bumped(){return++count}function shadowed(flag){var count=5;return flag?count:bumped()}function recursive(n){return n<2?1:n*recursive(n-1)}function counted(){return arguments.length}function folded(value){return value*2}log.push(held(),negated({}),nullish(null),tail(true),shadowed(0),count);log.push(recursive(4),recursive(3),counted(1,2),typeof folded);console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[],count=0;function held(){return"held"}function negated(value){return!value}function nullish(value){return value==null?void 0:value}function tail(flag){return flag?void 5:5}function bumped(){return++count}function shadowed(flag){return flag?5:bumped()}function recursive(n){return n<2?1:n*recursive(n-1)}function counted(){return arguments.length}function folded(value){return value*2}log.push(held(),negated({}),nullish(null),tail(!0),shadowed(0),count),log.push(recursive(4),recursive(3),counted(1,2),typeof folded),console.log(log.join());
```

## prints {"mode":"minify","compress":{"side_effects":false},"mangle":false}: code

```
var log=[],count=0;function held(){return"held"}function negated(value){return!value}function nullish(value){return value==null?void 0:value}function tail(flag){return flag?void 5:5}function bumped(){return++count}function shadowed(flag){return flag?5:bumped()}function recursive(n){return n<2?1:n*recursive(n-1)}function counted(){return arguments.length}function folded(value){return value*2}log.push(held(),negated({}),nullish(null),tail(!0),shadowed(0),count),log.push(recursive(4),recursive(3),counted(1,2),typeof folded),console.log(log.join());
```

## prints {"mode":"minify","compress":{"keepClassnames":true,"keepFnames":true},"mangle":false}: code

```
var log=[],count=0;function held(){return"held"}function negated(value){return!value}function nullish(value){return value==null?void 0:value}function tail(flag){return flag?void 5:5}function bumped(){return++count}function shadowed(flag){return flag?5:bumped()}function recursive(n){return n<2?1:n*recursive(n-1)}function counted(){return arguments.length}function folded(value){return value*2}log.push(held(),negated({}),nullish(null),tail(!0),shadowed(0),count),log.push(recursive(4),recursive(3),counted(1,2),typeof folded),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
// A function declared once and called once, returning one value, prints as
// that value where the edits after printing leave the call.
var log = [];
var count = 0;
function held() {
	return "held";
}
function negated(value) {
	return !value;
}
function nullish(value) {
	return value == null ? void 0 : value;
}
function tail(flag) {
	return flag ? void 5 : 5;
}
function bumped() {
	return ++count;
}
function shadowed(flag) {
	var count = 5;
	return flag ? count : bumped();
}
function recursive(n) {
	return n < 2 ? 1 : n * recursive(n - 1);
}
function counted() {
	return arguments.length;
}
function folded(value) {
	return value * 2;
}
log.push(held(), negated({}), nullish(null), tail(true), shadowed(0), count);
log.push(recursive(4), recursive(3), counted(1, 2), typeof folded);
console.log(log.join());

```
