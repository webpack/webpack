## tokenizes: tokens

```
comment[0,85|2,85|0,2]// function[86,94] name[95,100] ([100,101] name[101,102] ,[102,103] name[104,105] )[105,106] {[107,108] if[110,112] ([113,114] !/~[114,115] ([115,116] name[116,117] ==/!=/===/!==[118,120] name[121,122] )[122,123] )[123,124] {[125,126] num[129,130] ;[130,131] }[133,134] else[135,139] {[140,141] return[144,150] string[151,154|152,153]="B" ;[154,155] }[157,158] }[159,160] name[161,168] .[168,169] name[169,172] ([172,173] name[173,178] ([178,179] num[179,180] ,[180,181] num[182,183] )[183,184] ,[184,185] name[186,191] ([191,192] num[192,193] ,[193,194] num[195,196] )[196,197] )[197,198] ;[198,199] function[200,208] name[209,215] ([215,216] name[216,217] ,[217,218] name[219,220] )[220,221] {[222,223] if[225,227] ([228,229] !/~[229,230] ([230,231] name[231,232] ==/!=/===/!==[233,236] name[237,238] )[238,239] )[239,240] {[241,242] }[244,245] else[246,250] {[251,252] return[255,261] string[262,265|263,264]="B" ;[265,266] }[268,269] }[270,271] name[272,279] .[279,280] name[280,283] ([283,284] name[284,290] ([290,291] num[291,292] ,[292,293] num[294,295] )[295,296] ,[296,297] name[298,304] ([304,305] num[305,306] ,[306,307] num[308,309] )[309,310] )[310,311] ;[311,312] function[313,321] name[322,330] ([330,331] name[331,332] ,[332,333] name[334,335] )[335,336] {[337,338] if[340,342] ([343,344] !/~[344,345] ([345,346] name[346,347] ==/!=/===/!==[348,350] name[351,352] )[352,353] )[353,354] num[355,356] ;[356,357] else[359,363] return[364,370] string[371,374|372,373]="B" ;[374,375] }[376,377] name[378,385] .[385,386] name[386,389] ([389,390] name[390,398] ([398,399] num[399,400] ,[400,401] num[402,403] )[403,404] ,[404,405] name[406,414] ([414,415] num[415,416] ,[416,417] num[418,419] )[419,420] )[420,421] ;[421,422] function[423,431] name[432,441] ([441,442] name[442,443] ,[443,444] name[445,446] )[446,447] {[448,449] if[451,453] ([454,455] !/~[455,456] ([456,457] name[457,458] ==/!=/===/!==[459,462] name[463,464] )[464,465] )[465,466] ;[466,467] else[469,473] return[474,480] string[481,484|482,483]="B" ;[484,485] }[486,487] name[488,495] .[495,496] name[496,499] ([499,500] name[500,509] ([509,510] num[510,511] ,[511,512] num[513,514] )[514,515] ,[515,516] name[517,526] ([526,527] num[527,528] ,[528,529] num[530,531] )[531,532] )[532,533] ;[533,534] comment[535,590|537,590|535,537]// var[591,594] name[595,600] =[601,602] num[603,604] ;[604,605] function[606,614] name[615,619] ([619,620] name[620,621] ,[621,622] name[623,624] )[624,625] {[626,627] if[629,631] ([632,633] !/~[633,634] ([634,635] name[635,636] ==/!=/===/!==[637,639] name[640,641] )[641,642] )[642,643] {[644,645] name[648,653] ++/--[653,655] ;[655,656] }[658,659] else[660,664] {[665,666] return[669,675] string[676,679|677,678]="B" ;[679,680] }[682,683] }[684,685] name[686,693] .[693,694] name[694,697] ([697,698] name[698,702] ([702,703] num[703,704] ,[704,705] num[706,707] )[707,708] ,[708,709] name[710,714] ([714,715] num[715,716] ,[716,717] num[718,719] )[719,720] ,[720,721] name[722,727] )[727,728] ;[728,729] function[730,738] name[739,744] ([744,745] name[745,746] ,[746,747] name[748,749] )[749,750] {[751,752] if[754,756] ([757,758] !/~[758,759] ([759,760] name[760,761] ==/!=/===/!==[762,764] name[765,766] )[766,767] )[767,768] name[769,774] ++/--[774,776] ;[776,777] else[779,783] name[784,789] ++/--[789,791] ;[791,792] }[793,794] name[795,800] ([800,801] num[801,802] ,[802,803] num[804,805] )[805,806] ;[806,807] name[808,813] ([813,814] num[814,815] ,[815,816] num[817,818] )[818,819] ;[819,820] name[821,828] .[828,829] name[829,832] ([832,833] name[833,838] )[838,839] ;[839,840] end=841
```

## parses: tree

```
Program[0,841] sourceType="module"
  body[0]: FunctionDeclaration[86,160]
    id: Identifier[95,100] name="loose"
    params[0]: Identifier[101,102] name="a"
    params[1]: Identifier[104,105] name="b"
    body: BlockStatement[107,160]
      body: IfStatement[110,158]
        test: UnaryExpression[114,123] prefix operator="!"
          argument: BinaryExpression[116,122] operator="=="
            left: Identifier[116,117] name="a"
            right: Identifier[121,122] name="b"
        consequent: BlockStatement[125,134]
          body: ExpressionStatement[129,131]
            expression: Literal[129,130] value=1 raw="1"
        alternate: BlockStatement[140,158]
          body: ReturnStatement[144,155]
            argument: Literal[151,154] value="B" raw="\"B\""
  body[1]: ExpressionStatement[161,199]
    expression: CallExpression[161,198]
      callee: MemberExpression[161,172]
        object: Identifier[161,168] name="console"
        property: Identifier[169,172] name="log"
      arguments[0]: CallExpression[173,184]
        callee: Identifier[173,178] name="loose"
        arguments[0]: Literal[179,180] value=1 raw="1"
        arguments[1]: Literal[182,183] value=2 raw="2"
      arguments[1]: CallExpression[186,197]
        callee: Identifier[186,191] name="loose"
        arguments[0]: Literal[192,193] value=1 raw="1"
        arguments[1]: Literal[195,196] value=1 raw="1"
  body[2]: FunctionDeclaration[200,271]
    id: Identifier[209,215] name="strict"
    params[0]: Identifier[216,217] name="a"
    params[1]: Identifier[219,220] name="b"
    body: BlockStatement[222,271]
      body: IfStatement[225,269]
        test: UnaryExpression[229,239] prefix operator="!"
          argument: BinaryExpression[231,238] operator="==="
            left: Identifier[231,232] name="a"
            right: Identifier[237,238] name="b"
        consequent: BlockStatement[241,245]
        alternate: BlockStatement[251,269]
          body: ReturnStatement[255,266]
            argument: Literal[262,265] value="B" raw="\"B\""
  body[3]: ExpressionStatement[272,312]
    expression: CallExpression[272,311]
      callee: MemberExpression[272,283]
        object: Identifier[272,279] name="console"
        property: Identifier[280,283] name="log"
      arguments[0]: CallExpression[284,296]
        callee: Identifier[284,290] name="strict"
        arguments[0]: Literal[291,292] value=1 raw="1"
        arguments[1]: Literal[294,295] value=2 raw="2"
      arguments[1]: CallExpression[298,310]
        callee: Identifier[298,304] name="strict"
        arguments[0]: Literal[305,306] value=1 raw="1"
        arguments[1]: Literal[308,309] value=1 raw="1"
  body[4]: FunctionDeclaration[313,377]
    id: Identifier[322,330] name="looseNot"
    params[0]: Identifier[331,332] name="a"
    params[1]: Identifier[334,335] name="b"
    body: BlockStatement[337,377]
      body: IfStatement[340,375]
        test: UnaryExpression[344,353] prefix operator="!"
          argument: BinaryExpression[346,352] operator="!="
            left: Identifier[346,347] name="a"
            right: Identifier[351,352] name="b"
        consequent: ExpressionStatement[355,357]
          expression: Literal[355,356] value=1 raw="1"
        alternate: ReturnStatement[364,375]
          argument: Literal[371,374] value="B" raw="\"B\""
  body[5]: ExpressionStatement[378,422]
    expression: CallExpression[378,421]
      callee: MemberExpression[378,389]
        object: Identifier[378,385] name="console"
        property: Identifier[386,389] name="log"
      arguments[0]: CallExpression[390,404]
        callee: Identifier[390,398] name="looseNot"
        arguments[0]: Literal[399,400] value=1 raw="1"
        arguments[1]: Literal[402,403] value=2 raw="2"
      arguments[1]: CallExpression[406,420]
        callee: Identifier[406,414] name="looseNot"
        arguments[0]: Literal[415,416] value=1 raw="1"
        arguments[1]: Literal[418,419] value=1 raw="1"
  body[6]: FunctionDeclaration[423,487]
    id: Identifier[432,441] name="strictNot"
    params[0]: Identifier[442,443] name="a"
    params[1]: Identifier[445,446] name="b"
    body: BlockStatement[448,487]
      body: IfStatement[451,485]
        test: UnaryExpression[455,465] prefix operator="!"
          argument: BinaryExpression[457,464] operator="!=="
            left: Identifier[457,458] name="a"
            right: Identifier[463,464] name="b"
        consequent: EmptyStatement[466,467]
        alternate: ReturnStatement[474,485]
          argument: Literal[481,484] value="B" raw="\"B\""
  body[7]: ExpressionStatement[488,534]
    expression: CallExpression[488,533]
      callee: MemberExpression[488,499]
        object: Identifier[488,495] name="console"
        property: Identifier[496,499] name="log"
      arguments[0]: CallExpression[500,515]
        callee: Identifier[500,509] name="strictNot"
        arguments[0]: Literal[510,511] value=1 raw="1"
        arguments[1]: Literal[513,514] value=2 raw="2"
      arguments[1]: CallExpression[517,532]
        callee: Identifier[517,526] name="strictNot"
        arguments[0]: Literal[527,528] value=1 raw="1"
        arguments[1]: Literal[530,531] value=1 raw="1"
  body[8]: VariableDeclaration[591,605] kind="var"
    declarations: VariableDeclarator[595,604]
      id: Identifier[595,600] name="calls"
      init: Literal[603,604] value=0 raw="0"
  body[9]: FunctionDeclaration[606,685]
    id: Identifier[615,619] name="kept"
    params[0]: Identifier[620,621] name="a"
    params[1]: Identifier[623,624] name="b"
    body: BlockStatement[626,685]
      body: IfStatement[629,683]
        test: UnaryExpression[633,642] prefix operator="!"
          argument: BinaryExpression[635,641] operator="=="
            left: Identifier[635,636] name="a"
            right: Identifier[640,641] name="b"
        consequent: BlockStatement[644,659]
          body: ExpressionStatement[648,656]
            expression: UpdateExpression[648,655] operator="++"
              argument: Identifier[648,653] name="calls"
        alternate: BlockStatement[665,683]
          body: ReturnStatement[669,680]
            argument: Literal[676,679] value="B" raw="\"B\""
  body[10]: ExpressionStatement[686,729]
    expression: CallExpression[686,728]
      callee: MemberExpression[686,697]
        object: Identifier[686,693] name="console"
        property: Identifier[694,697] name="log"
      arguments[0]: CallExpression[698,708]
        callee: Identifier[698,702] name="kept"
        arguments[0]: Literal[703,704] value=1 raw="1"
        arguments[1]: Literal[706,707] value=2 raw="2"
      arguments[1]: CallExpression[710,720]
        callee: Identifier[710,714] name="kept"
        arguments[0]: Literal[715,716] value=1 raw="1"
        arguments[1]: Literal[718,719] value=1 raw="1"
      arguments[2]: Identifier[722,727] name="calls"
  body[11]: FunctionDeclaration[730,794]
    id: Identifier[739,744] name="other"
    params[0]: Identifier[745,746] name="a"
    params[1]: Identifier[748,749] name="b"
    body: BlockStatement[751,794]
      body: IfStatement[754,792]
        test: UnaryExpression[758,767] prefix operator="!"
          argument: BinaryExpression[760,766] operator="=="
            left: Identifier[760,761] name="a"
            right: Identifier[765,766] name="b"
        consequent: ExpressionStatement[769,777]
          expression: UpdateExpression[769,776] operator="++"
            argument: Identifier[769,774] name="calls"
        alternate: ExpressionStatement[784,792]
          expression: UpdateExpression[784,791] operator="--"
            argument: Identifier[784,789] name="calls"
  body[12]: ExpressionStatement[795,807]
    expression: CallExpression[795,806]
      callee: Identifier[795,800] name="other"
      arguments[0]: Literal[801,802] value=1 raw="1"
      arguments[1]: Literal[804,805] value=2 raw="2"
  body[13]: ExpressionStatement[808,820]
    expression: CallExpression[808,819]
      callee: Identifier[808,813] name="other"
      arguments[0]: Literal[814,815] value=1 raw="1"
      arguments[1]: Literal[817,818] value=1 raw="1"
  body[14]: ExpressionStatement[821,840]
    expression: CallExpression[821,839]
      callee: MemberExpression[821,832]
        object: Identifier[821,828] name="console"
        property: Identifier[829,832] name="log"
      arguments: Identifier[833,838] name="calls"
```

## prints {"mode":"beautify"}: code

```
function loose(a, b) {
  if (!(a == b)) {
    1;
  } else {
    return "B";
  }
}
console.log(loose(1, 2), loose(1, 1));
function strict(a, b) {
  if (!(a === b)) {} else {
    return "B";
  }
}
console.log(strict(1, 2), strict(1, 1));
function looseNot(a, b) {
  if (!(a != b)) 1; else return "B";
}
console.log(looseNot(1, 2), looseNot(1, 1));
function strictNot(a, b) {
  if (!(a !== b)) ; else return "B";
}
console.log(strictNot(1, 2), strictNot(1, 1));
var calls = 0;
function kept(a, b) {
  if (!(a == b)) {
    calls++;
  } else {
    return "B";
  }
}
console.log(kept(1, 2), kept(1, 1), calls);
function other(a, b) {
  if (!(a == b)) calls++; else calls--;
}
other(1, 2);
other(1, 1);
console.log(calls);
```

## prints {"mode":"minify"}: code

```
function loose(a,b){if(!(a==b)){1}else{return"B"}}console.log(loose(1,2),loose(1,1));function strict(a,b){if(!(a===b)){}else{return"B"}}console.log(strict(1,2),strict(1,1));function looseNot(a,b){if(!(a!=b))1;else return"B"}console.log(looseNot(1,2),looseNot(1,1));function strictNot(a,b){if(!(a!==b));else return"B"}console.log(strictNot(1,2),strictNot(1,1));var calls=0;function kept(a,b){if(!(a==b)){calls++}else{return"B"}}console.log(kept(1,2),kept(1,1),calls);function other(a,b){if(!(a==b))calls++;else calls--}other(1,2);other(1,1);console.log(calls);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function loose(a,b){if(a==b)return"B"}console.log(loose(1,2),loose(1,1));function strict(a,b){if(a===b)return"B"}console.log(strict(1,2),strict(1,1));function looseNot(a,b){if(a!=b)return"B"}console.log(looseNot(1,2),looseNot(1,1));function strictNot(a,b){if(a!==b)return"B"}console.log(strictNot(1,2),strictNot(1,1));var calls=0;function kept(a,b){if(a==b)return"B";calls++}console.log(kept(1,2),kept(1,1),calls);function other(a,b){a!=b?calls++:calls--}other(1,2),other(1,1),console.log(calls);
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true}: code

```
function o(o,l){if(o==l)return"B"}console.log(o(1,2),o(1,1));function l(o,l){if(o===l)return"B"}console.log(l(1,2),l(1,1));function e(o,l){if(o!=l)return"B"}console.log(e(1,2),e(1,1));function t(o,l){if(o!==l)return"B"}console.log(t(1,2),t(1,1));var s=0;function c(o,l){if(o==l)return"B";s++}console.log(c(1,2),c(1,1),s);function n(o,l){o!=l?s++:s--}n(1,2),n(1,1),console.log(s);
```

## prints {"mode":"copy"}: code

```
// A test `!(a==b)` prints as `a!=b`, which negating to swap the branches flips back.
function loose(a, b) {
	if (!(a == b)) {
		1;
	} else {
		return "B";
	}
}
console.log(loose(1, 2), loose(1, 1));
function strict(a, b) {
	if (!(a === b)) {
	} else {
		return "B";
	}
}
console.log(strict(1, 2), strict(1, 1));
function looseNot(a, b) {
	if (!(a != b)) 1;
	else return "B";
}
console.log(looseNot(1, 2), looseNot(1, 1));
function strictNot(a, b) {
	if (!(a !== b));
	else return "B";
}
console.log(strictNot(1, 2), strictNot(1, 1));
// A branch left after the swap runs on the other side.
var calls = 0;
function kept(a, b) {
	if (!(a == b)) {
		calls++;
	} else {
		return "B";
	}
}
console.log(kept(1, 2), kept(1, 1), calls);
function other(a, b) {
	if (!(a == b)) calls++;
	else calls--;
}
other(1, 2);
other(1, 1);
console.log(calls);

```
