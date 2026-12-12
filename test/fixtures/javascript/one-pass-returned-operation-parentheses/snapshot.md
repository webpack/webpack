## tokenizes: tokens

```
comment[0,73|2,73|0,2]// comment[74,143|76,143|74,76]// function[144,152] name[153,160] ([160,161] name[161,165] ,[165,166] name[167,172] )[172,173] {[174,175] return[177,183] name[184,188] &&[189,191] ([192,193] name[193,198] _=[199,202] num[203,204] )[204,205] ;[205,206] }[207,208] name[209,216] .[216,217] name[217,220] ([220,221] name[221,228] ([228,229] num[229,230] ,[230,231] num[232,234] )[234,235] ,[235,236] name[237,244] ([244,245] num[245,246] ,[246,247] num[248,250] )[250,251] )[251,252] ;[252,253] function[254,262] name[263,271] ([271,272] name[272,276] ,[276,277] name[278,283] )[283,284] {[285,286] return[288,294] name[295,299] ?[300,301] ([302,303] name[303,308] _=[309,311] num[312,313] )[313,314] :[315,316] ([317,318] name[318,323] _=[324,326] num[327,328] )[328,329] ;[329,330] }[331,332] name[333,340] .[340,341] name[341,344] ([344,345] name[345,353] ([353,354] num[354,355] ,[355,356] num[357,358] )[358,359] ,[359,360] name[361,369] ([369,370] num[370,371] ,[371,372] num[373,374] )[374,375] )[375,376] ;[376,377] function[378,386] name[387,393] ([393,394] name[394,398] ,[398,399] name[400,405] )[405,406] {[407,408] return[410,416] name[417,421] ||[422,424] ([425,426] name[426,431] _=[432,434] num[435,436] )[436,437] ;[437,438] }[439,440] name[441,448] .[448,449] name[449,452] ([452,453] name[453,459] ([459,460] num[460,461] ,[461,462] num[463,464] )[464,465] ,[465,466] name[467,473] ([473,474] num[474,475] ,[475,476] num[477,478] )[478,479] )[479,480] ;[480,481] function[482,490] name[491,496] ([496,497] name[497,501] ,[501,502] name[503,508] )[508,509] {[510,511] return[513,519] name[520,524] +/-[525,526] ([527,528] name[528,533] _=[534,536] num[537,538] )[538,539] ;[539,540] }[541,542] name[543,550] .[550,551] name[551,554] ([554,555] name[555,560] ([560,561] num[561,562] ,[562,563] num[564,565] )[565,566] )[566,567] ;[567,568] var[569,572] name[573,578] =[579,580] ([581,582] name[582,586] ,[586,587] name[588,593] )[593,594] =>[595,597] name[598,602] &&[603,605] ([606,607] name[607,612] _=[613,616] num[617,618] )[618,619] ;[619,620] name[621,628] .[628,629] name[629,632] ([632,633] name[633,638] ([638,639] num[639,640] ,[640,641] num[642,643] )[643,644] ,[644,645] name[646,651] ([651,652] num[652,653] ,[653,654] num[655,656] )[656,657] )[657,658] ;[658,659] function[660,668] name[669,676] ([676,677] name[677,678] ,[678,679] name[680,681] ,[681,682] name[683,684] )[684,685] {[686,687] return[689,695] ([696,697] name[697,698] =[699,700] name[701,706] ([706,707] )[707,708] )[708,709] ,[709,710] ([711,712] name[712,713] =[714,715] name[716,722] ([722,723] )[723,724] )[724,725] ,[725,726] ([727,728] name[728,729] =[730,731] name[732,733] &&[734,736] ([737,738] name[738,739] _=[740,743] num[744,745] )[745,746] )[746,747] ;[747,748] }[749,750] function[751,759] name[760,765] ([765,766] )[766,767] {[768,769] return[771,777] num[778,779] ;[779,780] }[781,782] function[783,791] name[792,798] ([798,799] )[799,800] {[801,802] name[804,811] .[811,812] name[812,815] ([815,816] string[816,824|817,823]="second" )[824,825] ;[825,826] }[827,828] name[829,836] .[836,837] name[837,840] ([840,841] name[841,848] ([848,849] num[849,850] ,[850,851] num[852,853] ,[853,854] num[855,857] )[857,858] )[858,859] ;[859,860] function[861,869] name[870,874] ([874,875] name[875,879] ,[879,880] name[881,886] )[886,887] {[888,889] try[891,894] {[895,896] return[899,905] name[906,910] &&[911,913] ([914,915] name[915,920] _=[921,924] num[925,926] )[926,927] ;[927,928] }[930,931] finally[932,939] {[940,941] name[944,951] .[951,952] name[952,955] ([955,956] string[956,965|957,964]="finally" ,[965,966] name[967,972] )[972,973] ;[973,974] }[976,977] }[978,979] name[980,987] .[987,988] name[988,991] ([991,992] name[992,996] ([996,997] num[997,998] ,[998,999] num[1000,1001] )[1001,1002] )[1002,1003] ;[1003,1004] end=1005
```

## parses: tree

```
Program[0,1005] sourceType="module"
  body[0]: FunctionDeclaration[144,208]
    id: Identifier[153,160] name="shifted"
    params[0]: Identifier[161,165] name="flag"
    params[1]: Identifier[167,172] name="value"
    body: BlockStatement[174,208]
      body: ReturnStatement[177,206]
        argument: LogicalExpression[184,205] operator="&&"
          left: Identifier[184,188] name="flag"
          right: AssignmentExpression[193,204] operator=">>="
            left: Identifier[193,198] name="value"
            right: Literal[203,204] value=5 raw="5"
  body[1]: ExpressionStatement[209,253]
    expression: CallExpression[209,252]
      callee: MemberExpression[209,220]
        object: Identifier[209,216] name="console"
        property: Identifier[217,220] name="log"
      arguments[0]: CallExpression[221,235]
        callee: Identifier[221,228] name="shifted"
        arguments[0]: Literal[229,230] value=1 raw="1"
        arguments[1]: Literal[232,234] value=64 raw="64"
      arguments[1]: CallExpression[237,251]
        callee: Identifier[237,244] name="shifted"
        arguments[0]: Literal[245,246] value=0 raw="0"
        arguments[1]: Literal[248,250] value=64 raw="64"
  body[2]: FunctionDeclaration[254,332]
    id: Identifier[263,271] name="branches"
    params[0]: Identifier[272,276] name="flag"
    params[1]: Identifier[278,283] name="value"
    body: BlockStatement[285,332]
      body: ReturnStatement[288,330]
        argument: ConditionalExpression[295,329]
          test: Identifier[295,299] name="flag"
          consequent: AssignmentExpression[303,313] operator="+="
            left: Identifier[303,308] name="value"
            right: Literal[312,313] value=1 raw="1"
          alternate: AssignmentExpression[318,328] operator="-="
            left: Identifier[318,323] name="value"
            right: Literal[327,328] value=1 raw="1"
  body[3]: ExpressionStatement[333,377]
    expression: CallExpression[333,376]
      callee: MemberExpression[333,344]
        object: Identifier[333,340] name="console"
        property: Identifier[341,344] name="log"
      arguments[0]: CallExpression[345,359]
        callee: Identifier[345,353] name="branches"
        arguments[0]: Literal[354,355] value=1 raw="1"
        arguments[1]: Literal[357,358] value=4 raw="4"
      arguments[1]: CallExpression[361,375]
        callee: Identifier[361,369] name="branches"
        arguments[0]: Literal[370,371] value=0 raw="0"
        arguments[1]: Literal[373,374] value=4 raw="4"
  body[4]: FunctionDeclaration[378,440]
    id: Identifier[387,393] name="either"
    params[0]: Identifier[394,398] name="flag"
    params[1]: Identifier[400,405] name="value"
    body: BlockStatement[407,440]
      body: ReturnStatement[410,438]
        argument: LogicalExpression[417,437] operator="||"
          left: Identifier[417,421] name="flag"
          right: AssignmentExpression[426,436] operator="*="
            left: Identifier[426,431] name="value"
            right: Literal[435,436] value=2 raw="2"
  body[5]: ExpressionStatement[441,481]
    expression: CallExpression[441,480]
      callee: MemberExpression[441,452]
        object: Identifier[441,448] name="console"
        property: Identifier[449,452] name="log"
      arguments[0]: CallExpression[453,465]
        callee: Identifier[453,459] name="either"
        arguments[0]: Literal[460,461] value=0 raw="0"
        arguments[1]: Literal[463,464] value=4 raw="4"
      arguments[1]: CallExpression[467,479]
        callee: Identifier[467,473] name="either"
        arguments[0]: Literal[474,475] value=3 raw="3"
        arguments[1]: Literal[477,478] value=4 raw="4"
  body[6]: FunctionDeclaration[482,542]
    id: Identifier[491,496] name="added"
    params[0]: Identifier[497,501] name="flag"
    params[1]: Identifier[503,508] name="value"
    body: BlockStatement[510,542]
      body: ReturnStatement[513,540]
        argument: BinaryExpression[520,539] operator="+"
          left: Identifier[520,524] name="flag"
          right: AssignmentExpression[528,538] operator="*="
            left: Identifier[528,533] name="value"
            right: Literal[537,538] value=2 raw="2"
  body[7]: ExpressionStatement[543,568]
    expression: CallExpression[543,567]
      callee: MemberExpression[543,554]
        object: Identifier[543,550] name="console"
        property: Identifier[551,554] name="log"
      arguments: CallExpression[555,566]
        callee: Identifier[555,560] name="added"
        arguments[0]: Literal[561,562] value=1 raw="1"
        arguments[1]: Literal[564,565] value=4 raw="4"
  body[8]: VariableDeclaration[569,620] kind="var"
    declarations: VariableDeclarator[573,619]
      id: Identifier[573,578] name="arrow"
      init: ArrowFunctionExpression[581,619] expression
        params[0]: Identifier[582,586] name="flag"
        params[1]: Identifier[588,593] name="value"
        body: LogicalExpression[598,619] operator="&&"
          left: Identifier[598,602] name="flag"
          right: AssignmentExpression[607,618] operator="<<="
            left: Identifier[607,612] name="value"
            right: Literal[617,618] value=1 raw="1"
  body[9]: ExpressionStatement[621,659]
    expression: CallExpression[621,658]
      callee: MemberExpression[621,632]
        object: Identifier[621,628] name="console"
        property: Identifier[629,632] name="log"
      arguments[0]: CallExpression[633,644]
        callee: Identifier[633,638] name="arrow"
        arguments[0]: Literal[639,640] value=1 raw="1"
        arguments[1]: Literal[642,643] value=3 raw="3"
      arguments[1]: CallExpression[646,657]
        callee: Identifier[646,651] name="arrow"
        arguments[0]: Literal[652,653] value=0 raw="0"
        arguments[1]: Literal[655,656] value=3 raw="3"
  body[10]: FunctionDeclaration[660,750]
    id: Identifier[669,676] name="dropped"
    params[0]: Identifier[677,678] name="a"
    params[1]: Identifier[680,681] name="b"
    params[2]: Identifier[683,684] name="c"
    body: BlockStatement[686,750]
      body: ReturnStatement[689,748]
        argument: SequenceExpression[696,747]
          expressions[0]: AssignmentExpression[697,708] operator="="
            left: Identifier[697,698] name="a"
            right: CallExpression[701,708]
              callee: Identifier[701,706] name="first"
          expressions[1]: AssignmentExpression[712,724] operator="="
            left: Identifier[712,713] name="b"
            right: CallExpression[716,724]
              callee: Identifier[716,722] name="second"
          expressions[2]: AssignmentExpression[728,746] operator="="
            left: Identifier[728,729] name="b"
            right: LogicalExpression[732,746] operator="&&"
              left: Identifier[732,733] name="a"
              right: AssignmentExpression[738,745] operator=">>="
                left: Identifier[738,739] name="c"
                right: Literal[744,745] value=5 raw="5"
  body[11]: FunctionDeclaration[751,782]
    id: Identifier[760,765] name="first"
    body: BlockStatement[768,782]
      body: ReturnStatement[771,780]
        argument: Literal[778,779] value=1 raw="1"
  body[12]: FunctionDeclaration[783,828]
    id: Identifier[792,798] name="second"
    body: BlockStatement[801,828]
      body: ExpressionStatement[804,826]
        expression: CallExpression[804,825]
          callee: MemberExpression[804,815]
            object: Identifier[804,811] name="console"
            property: Identifier[812,815] name="log"
          arguments: Literal[816,824] value="second" raw="\"second\""
  body[13]: ExpressionStatement[829,860]
    expression: CallExpression[829,859]
      callee: MemberExpression[829,840]
        object: Identifier[829,836] name="console"
        property: Identifier[837,840] name="log"
      arguments: CallExpression[841,858]
        callee: Identifier[841,848] name="dropped"
        arguments[0]: Literal[849,850] value=1 raw="1"
        arguments[1]: Literal[852,853] value=2 raw="2"
        arguments[2]: Literal[855,857] value=64 raw="64"
  body[14]: FunctionDeclaration[861,979]
    id: Identifier[870,874] name="kept"
    params[0]: Identifier[875,879] name="flag"
    params[1]: Identifier[881,886] name="value"
    body: BlockStatement[888,979]
      body: TryStatement[891,977]
        block: BlockStatement[895,931]
          body: ReturnStatement[899,928]
            argument: LogicalExpression[906,927] operator="&&"
              left: Identifier[906,910] name="flag"
              right: AssignmentExpression[915,926] operator=">>="
                left: Identifier[915,920] name="value"
                right: Literal[925,926] value=1 raw="1"
        finalizer: BlockStatement[940,977]
          body: ExpressionStatement[944,974]
            expression: CallExpression[944,973]
              callee: MemberExpression[944,955]
                object: Identifier[944,951] name="console"
                property: Identifier[952,955] name="log"
              arguments[0]: Literal[956,965] value="finally" raw="\"finally\""
              arguments[1]: Identifier[967,972] name="value"
  body[15]: ExpressionStatement[980,1004]
    expression: CallExpression[980,1003]
      callee: MemberExpression[980,991]
        object: Identifier[980,987] name="console"
        property: Identifier[988,991] name="log"
      arguments: CallExpression[992,1002]
        callee: Identifier[992,996] name="kept"
        arguments[0]: Literal[997,998] value=1 raw="1"
        arguments[1]: Literal[1000,1001] value=8 raw="8"
```

## prints {"mode":"beautify"}: code

```
function shifted(flag, value) {
  return flag && (value >>= 5);
}
console.log(shifted(1, 64), shifted(0, 64));
function branches(flag, value) {
  return flag ? value += 1 : value -= 1;
}
console.log(branches(1, 4), branches(0, 4));
function either(flag, value) {
  return flag || (value *= 2);
}
console.log(either(0, 4), either(3, 4));
function added(flag, value) {
  return flag + (value *= 2);
}
console.log(added(1, 4));
var arrow = (flag, value) => flag && (value <<= 1);
console.log(arrow(1, 3), arrow(0, 3));
function dropped(a, b, c) {
  return a = first(), b = second(), b = a && (c >>= 5);
}
function first() {
  return 1;
}
function second() {
  console.log("second");
}
console.log(dropped(1, 2, 64));
function kept(flag, value) {
  try {
    return flag && (value >>= 1);
  } finally {
    console.log("finally", value);
  }
}
console.log(kept(1, 8));
```

## prints {"mode":"minify"}: code

```
function shifted(flag,value){return flag&&(value>>=5)}console.log(shifted(1,64),shifted(0,64));function branches(flag,value){return flag?value+=1:value-=1}console.log(branches(1,4),branches(0,4));function either(flag,value){return flag||(value*=2)}console.log(either(0,4),either(3,4));function added(flag,value){return flag+(value*=2)}console.log(added(1,4));var arrow=(flag,value)=>flag&&(value<<=1);console.log(arrow(1,3),arrow(0,3));function dropped(a,b,c){return a=first(),b=second(),b=a&&(c>>=5)}function first(){return 1}function second(){console.log("second")}console.log(dropped(1,2,64));function kept(flag,value){try{return flag&&(value>>=1)}finally{console.log("finally",value)}}console.log(kept(1,8));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function shifted(flag,value){return flag&&value>>5}console.log(shifted(1,64),shifted(0,64));function branches(flag,value){return flag?value+1:value-1}console.log(branches(1,4),branches(0,4));function either(flag,value){return flag||value*2}console.log(either(0,4),either(3,4)),console.log(function(value){return 1+(value*=2)}(4));var arrow=(flag,value)=>flag&&value<<1;console.log(arrow(1,3),arrow(0,3)),console.log(function(a,b,c){return a=1,function(){console.log("second")}(),a&&c>>5}(1,2,64)),console.log(function(value){try{return value>>=1}finally{console.log("finally",value)}}(8));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function shifted(flag,value){return flag&&value>>5}console.log(shifted(1,64),shifted(0,64));function branches(flag,value){return flag?value+1:value-1}console.log(branches(1,4),branches(0,4));function either(flag,value){return flag||value*2}console.log(either(0,4),either(3,4));function added(flag,value){return flag+(value*=2)}console.log(added(1,4));var arrow=(flag,value)=>flag&&value<<1;console.log(arrow(1,3),arrow(0,3));function dropped(a,b,c){return a=first(),second(),a&&c>>5}function first(){return 1}function second(){console.log("second")}console.log(dropped(1,2,64));function kept(flag,value){try{return flag&&(value>>=1)}finally{console.log("finally",value)}}console.log(kept(1,8));
```

## prints {"mode":"copy"}: code

```
// A compound assignment a function returns last prints as its operation,
// taking the parentheses that operation takes, not those of a write.
function shifted(flag, value) {
	return flag && (value >>= 5);
}
console.log(shifted(1, 64), shifted(0, 64));
function branches(flag, value) {
	return flag ? (value += 1) : (value -= 1);
}
console.log(branches(1, 4), branches(0, 4));
function either(flag, value) {
	return flag || (value *= 2);
}
console.log(either(0, 4), either(3, 4));
function added(flag, value) {
	return flag + (value *= 2);
}
console.log(added(1, 4));
var arrow = (flag, value) => flag && (value <<= 1);
console.log(arrow(1, 3), arrow(0, 3));
function dropped(a, b, c) {
	return (a = first()), (b = second()), (b = a && (c >>= 5));
}
function first() {
	return 1;
}
function second() {
	console.log("second");
}
console.log(dropped(1, 2, 64));
function kept(flag, value) {
	try {
		return flag && (value >>= 1);
	} finally {
		console.log("finally", value);
	}
}
console.log(kept(1, 8));

```
