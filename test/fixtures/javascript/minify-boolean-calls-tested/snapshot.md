## tokenizes: tokens

```
comment[0,75|2,75|0,2]// comment[76,155|78,155|76,78]// var[156,159] name[160,163] =[164,165] [[166,167] ][167,168] ;[168,169] function[170,178] name[179,184] ([184,185] name[185,190] )[190,191] {[192,193] if[195,197] ([198,199] name[199,206] ([206,207] name[207,212] )[212,213] )[213,214] name[215,218] .[218,219] name[219,223] ([223,224] string[224,228|225,227]="if" )[228,229] ;[229,230] name[232,235] .[235,236] name[236,240] ([240,241] name[241,248] ([248,249] name[249,254] )[254,255] ?[256,257] num[258,259] :[260,261] num[262,263] ,[263,264] !/~[265,266] name[266,273] ([273,274] name[274,279] )[279,280] )[280,281] ;[281,282] while[284,289] ([290,291] name[291,298] ([298,299] name[299,304] )[304,305] )[305,306] name[307,312] =[313,314] num[315,316] ;[316,317] do[319,321] {[322,323] name[326,331] ++/--[331,333] ;[333,334] }[336,337] while[338,343] ([344,345] name[345,352] ([352,353] name[353,358] </>/<=/>=[359,360] num[361,362] )[362,363] )[363,364] ;[364,365] name[367,370] .[370,371] name[371,375] ([375,376] name[376,381] &&[382,384] name[385,392] ([392,393] name[393,398] )[398,399] ,[399,400] name[401,406] ?[407,408] name[409,416] ([416,417] name[417,422] +/-[423,424] num[425,426] )[426,427] :[428,429] num[430,431] )[431,432] ;[432,433] if[435,437] ([438,439] name[439,444] ||[445,447] !/~[448,449] name[449,456] ([456,457] name[457,460] )[460,461] )[461,462] name[463,466] .[466,467] name[467,471] ([471,472] string[472,476|473,475]="or" )[476,477] ;[477,478] }[479,480] function[481,489] name[490,498] ([498,499] name[499,506] ,[506,507] name[508,513] )[513,514] {[515,516] return[518,524] name[525,532] ([532,533] name[533,538] )[538,539] ?[540,541] num[542,543] :[544,545] num[546,547] ;[547,548] }[549,550] function[551,559] name[560,566] ([566,567] name[567,573] )[573,574] {[575,576] return[578,584] name[585,592] ([592,593] ...[593,596] name[596,602] )[602,603] ?[604,605] num[606,607] :[608,609] num[610,611] ;[611,612] }[613,614] name[615,620] ([620,621] string[621,623|622,622]="" )[623,624] ;[624,625] name[626,631] ([631,632] string[632,635|633,634]="a" )[635,636] ;[636,637] name[638,641] .[641,642] name[642,646] ([646,647] name[649,657] ([657,658] function[658,666] ([667,668] )[668,669] {[670,671] return[674,680] num[681,682] ;[682,683] }[685,686] ,[686,687] num[688,689] )[689,690] ,[690,691] name[693,701] ([701,702] name[702,708] ,[708,709] num[710,711] )[711,712] ,[712,713] name[715,721] ([721,722] [[722,723] ][723,724] )[724,725] ,[725,726] name[728,734] ([734,735] [[735,736] num[736,737] ][737,738] )[738,739] )[740,741] ;[741,742] name[743,750] .[750,751] name[751,754] ([754,755] name[755,758] .[758,759] name[759,763] ([763,764] )[764,765] )[765,766] ;[766,767] end=768
```

## parses: tree

```
Program[0,768] sourceType="module"
  body[0]: VariableDeclaration[156,169] kind="var"
    declarations: VariableDeclarator[160,168]
      id: Identifier[160,163] name="log"
      init: ArrayExpression[166,168]
  body[1]: FunctionDeclaration[170,480]
    id: Identifier[179,184] name="check"
    params: Identifier[185,190] name="value"
    body: BlockStatement[192,480]
      body[0]: IfStatement[195,230]
        test: CallExpression[199,213]
          callee: Identifier[199,206] name="Boolean"
          arguments: Identifier[207,212] name="value"
        consequent: ExpressionStatement[215,230]
          expression: CallExpression[215,229]
            callee: MemberExpression[215,223]
              object: Identifier[215,218] name="log"
              property: Identifier[219,223] name="push"
            arguments: Literal[224,228] value="if" raw="\"if\""
      body[1]: ExpressionStatement[232,282]
        expression: CallExpression[232,281]
          callee: MemberExpression[232,240]
            object: Identifier[232,235] name="log"
            property: Identifier[236,240] name="push"
          arguments[0]: ConditionalExpression[241,263]
            test: CallExpression[241,255]
              callee: Identifier[241,248] name="Boolean"
              arguments: Identifier[249,254] name="value"
            consequent: Literal[258,259] value=1 raw="1"
            alternate: Literal[262,263] value=2 raw="2"
          arguments[1]: UnaryExpression[265,280] prefix operator="!"
            argument: CallExpression[266,280]
              callee: Identifier[266,273] name="Boolean"
              arguments: Identifier[274,279] name="value"
      body[2]: WhileStatement[284,317]
        test: CallExpression[291,305]
          callee: Identifier[291,298] name="Boolean"
          arguments: Identifier[299,304] name="value"
        body: ExpressionStatement[307,317]
          expression: AssignmentExpression[307,316] operator="="
            left: Identifier[307,312] name="value"
            right: Literal[315,316] value=0 raw="0"
      body[3]: DoWhileStatement[319,365]
        body: BlockStatement[322,337]
          body: ExpressionStatement[326,334]
            expression: UpdateExpression[326,333] operator="++"
              argument: Identifier[326,331] name="value"
        test: CallExpression[345,363]
          callee: Identifier[345,352] name="Boolean"
          arguments: BinaryExpression[353,362] operator="<"
            left: Identifier[353,358] name="value"
            right: Literal[361,362] value=2 raw="2"
      body[4]: ExpressionStatement[367,433]
        expression: CallExpression[367,432]
          callee: MemberExpression[367,375]
            object: Identifier[367,370] name="log"
            property: Identifier[371,375] name="push"
          arguments[0]: LogicalExpression[376,399] operator="&&"
            left: Identifier[376,381] name="value"
            right: CallExpression[385,399]
              callee: Identifier[385,392] name="Boolean"
              arguments: Identifier[393,398] name="value"
          arguments[1]: ConditionalExpression[401,431]
            test: Identifier[401,406] name="value"
            consequent: CallExpression[409,427]
              callee: Identifier[409,416] name="Boolean"
              arguments: BinaryExpression[417,426] operator="-"
                left: Identifier[417,422] name="value"
                right: Literal[425,426] value=2 raw="2"
            alternate: Literal[430,431] value=3 raw="3"
      body[5]: IfStatement[435,478]
        test: LogicalExpression[439,461] operator="||"
          left: Identifier[439,444] name="value"
          right: UnaryExpression[448,461] prefix operator="!"
            argument: CallExpression[449,461]
              callee: Identifier[449,456] name="Boolean"
              arguments: Identifier[457,460] name="log"
        consequent: ExpressionStatement[463,478]
          expression: CallExpression[463,477]
            callee: MemberExpression[463,471]
              object: Identifier[463,466] name="log"
              property: Identifier[467,471] name="push"
            arguments: Literal[472,476] value="or" raw="\"or\""
  body[2]: FunctionDeclaration[481,550]
    id: Identifier[490,498] name="shadowed"
    params[0]: Identifier[499,506] name="Boolean"
    params[1]: Identifier[508,513] name="value"
    body: BlockStatement[515,550]
      body: ReturnStatement[518,548]
        argument: ConditionalExpression[525,547]
          test: CallExpression[525,539]
            callee: Identifier[525,532] name="Boolean"
            arguments: Identifier[533,538] name="value"
          consequent: Literal[542,543] value=1 raw="1"
          alternate: Literal[546,547] value=2 raw="2"
  body[3]: FunctionDeclaration[551,614]
    id: Identifier[560,566] name="spread"
    params: Identifier[567,573] name="values"
    body: BlockStatement[575,614]
      body: ReturnStatement[578,612]
        argument: ConditionalExpression[585,611]
          test: CallExpression[585,603]
            callee: Identifier[585,592] name="Boolean"
            arguments: SpreadElement[593,602]
              argument: Identifier[596,602] name="values"
          consequent: Literal[606,607] value=1 raw="1"
          alternate: Literal[610,611] value=2 raw="2"
  body[4]: ExpressionStatement[615,625]
    expression: CallExpression[615,624]
      callee: Identifier[615,620] name="check"
      arguments: Literal[621,623] raw="\"\""
  body[5]: ExpressionStatement[626,637]
    expression: CallExpression[626,636]
      callee: Identifier[626,631] name="check"
      arguments: Literal[632,635] value="a" raw="\"a\""
  body[6]: ExpressionStatement[638,742]
    expression: CallExpression[638,741]
      callee: MemberExpression[638,646]
        object: Identifier[638,641] name="log"
        property: Identifier[642,646] name="push"
      arguments[0]: CallExpression[649,690]
        callee: Identifier[649,657] name="shadowed"
        arguments[0]: FunctionExpression[658,686]
          body: BlockStatement[670,686]
            body: ReturnStatement[674,683]
              argument: Literal[681,682] value=0 raw="0"
        arguments[1]: Literal[688,689] value=1 raw="1"
      arguments[1]: CallExpression[693,712]
        callee: Identifier[693,701] name="shadowed"
        arguments[0]: Identifier[702,708] name="String"
        arguments[1]: Literal[710,711] value=0 raw="0"
      arguments[2]: CallExpression[715,725]
        callee: Identifier[715,721] name="spread"
        arguments: ArrayExpression[722,724]
      arguments[3]: CallExpression[728,739]
        callee: Identifier[728,734] name="spread"
        arguments: ArrayExpression[735,738]
          elements: Literal[736,737] value=1 raw="1"
  body[7]: ExpressionStatement[743,767]
    expression: CallExpression[743,766]
      callee: MemberExpression[743,754]
        object: Identifier[743,750] name="console"
        property: Identifier[751,754] name="log"
      arguments: CallExpression[755,765]
        callee: MemberExpression[755,763]
          object: Identifier[755,758] name="log"
          property: Identifier[759,763] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function check(value) {
  if (Boolean(value)) log.push("if");
  log.push(Boolean(value) ? 1 : 2, !Boolean(value));
  while (Boolean(value)) value = 0;
  do {
    value++;
  } while (Boolean(value < 2));
  log.push(value && Boolean(value), value ? Boolean(value - 2) : 3);
  if (value || !Boolean(log)) log.push("or");
}
function shadowed(Boolean, value) {
  return Boolean(value) ? 1 : 2;
}
function spread(values) {
  return Boolean(...values) ? 1 : 2;
}
check("");
check("a");
log.push(
  shadowed(
    function () {
      return 0;
    },
    1
  ),
  shadowed(String, 0),
  spread([]),
  spread([1])
);
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function check(value){if(Boolean(value))log.push("if");log.push(Boolean(value)?1:2,!Boolean(value));while(Boolean(value))value=0;do{value++}while(Boolean(value<2));log.push(value&&Boolean(value),value?Boolean(value-2):3);if(value||!Boolean(log))log.push("or")}function shadowed(Boolean,value){return Boolean(value)?1:2}function spread(values){return Boolean(...values)?1:2}check("");check("a");log.push(shadowed(function(){return 0},1),shadowed(String,0),spread([]),spread([1]));console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function check(value){for(value&&log.push("if"),log.push(!value+1,!value);value;)value=0;do{value++}while(value<2);log.push(value&&!!value,value?!!(value-2):3),!value&&log||log.push("or")}function shadowed(Boolean,value){return Boolean(value)?1:2}function spread(values){return Boolean(...values)?1:2}check(""),check("a"),log.push(shadowed(function(){return 0},1),shadowed(String,0),spread([]),spread([1])),console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var log=[];function check(o){for(o&&log.push("if"),log.push(!o+1,!o);o;)o=0;do{o++}while(o<2);log.push(o&&!!o,o?!!(o-2):3),!o&&log||log.push("or")}function shadowed(o,i){return o(i)?1:2}function spread(o){return Boolean(...o)?1:2}check(""),check("a"),log.push(shadowed(function(){return 0},1),shadowed(String,0),spread([]),spread([1])),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
// `Boolean(a)` prints as `a` where its truth alone is read, as `!!a` as an
// operand or a branch, and as written where `Boolean` may be another function.
var log = [];
function check(value) {
	if (Boolean(value)) log.push("if");
	log.push(Boolean(value) ? 1 : 2, !Boolean(value));
	while (Boolean(value)) value = 0;
	do {
		value++;
	} while (Boolean(value < 2));
	log.push(value && Boolean(value), value ? Boolean(value - 2) : 3);
	if (value || !Boolean(log)) log.push("or");
}
function shadowed(Boolean, value) {
	return Boolean(value) ? 1 : 2;
}
function spread(values) {
	return Boolean(...values) ? 1 : 2;
}
check("");
check("a");
log.push(
	shadowed(function () {
		return 0;
	}, 1),
	shadowed(String, 0),
	spread([]),
	spread([1])
);
console.log(log.join());

```
