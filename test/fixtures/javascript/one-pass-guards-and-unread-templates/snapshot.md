## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] var[14,17] name[18,25] =[26,27] {[28,29] name[31,39] :[39,40] function[41,49] ([50,51] )[51,52] {[53,54] name[57,60] .[60,61] name[61,65] ([65,66] string[66,76|67,75]="toString" )[76,77] ;[77,78] return[81,87] string[88,94|89,93]="text" ;[94,95] }[97,98] }[99,100] ;[100,101] var[102,105] name[106,110] ;[110,111] comment[113,183|115,183|113,115]// `[184,185] template[185,185] ${[185,187] name[187,194] ?[195,196] num[197,198] :[199,200] num[201,202] }[202,203] template[203,203] `[203,204] ;[204,205] `[206,207] template[207,207] ${[207,209] name[209,216] ?[217,218] num[219,220] :[221,222] num[223,224] }[224,225] template[225,225] ${[225,227] name[227,234] }[234,235] template[235,235] `[235,236] ;[236,237] function[239,247] name[248,254] ([254,255] name[255,260] ,[260,261] name[262,268] ,[268,269] name[270,275] )[275,276] {[277,278] if[280,282] ([283,284] !/~[284,285] name[285,290] )[290,291] name[292,298] =[299,300] string[301,306|302,305]="set" ;[306,307] if[309,311] ([312,313] name[313,318] )[318,319] {[320,321] if[324,326] ([327,328] name[328,333] )[333,334] name[335,341] =[342,343] string[344,350|345,349]="both" ;[350,351] }[353,354] ([356,357] !/~[357,358] name[358,363] &&[364,366] !/~[367,368] name[368,374] &&[375,377] !/~[378,379] name[379,384] )[384,385] ||[386,388] name[389,392] .[392,393] name[393,397] ([397,398] string[398,403|399,402]="ran" )[403,404] ;[404,405] return[407,413] name[414,420] ;[420,421] }[422,423] name[424,427] .[427,428] name[428,432] ([432,433] name[433,439] ([439,440] num[440,441] ,[441,442] num[443,444] ,[444,445] num[446,447] )[447,448] ,[448,449] name[450,456] ([456,457] num[457,458] ,[458,459] num[460,461] ,[461,462] num[463,464] )[464,465] ,[465,466] name[467,473] ([473,474] num[474,475] ,[475,476] num[477,478] ,[478,479] num[480,481] )[481,482] ,[482,483] name[484,490] ([490,491] num[491,492] ,[492,493] num[494,495] ,[495,496] num[497,498] )[498,499] )[499,500] ;[500,501] function[503,511] name[512,517] ([517,518] name[518,523] )[523,524] {[525,526] for[528,531] ([532,533] var[533,536] name[537,538] =[539,540] num[541,542] ;[542,543] name[544,545] </>/<=/>=[546,547] num[548,549] ;[549,550] name[551,552] ++/--[552,554] )[554,555] if[558,560] ([561,562] name[562,567] ==/!=/===/!==[568,571] name[572,573] )[573,574] return[575,581] string[582,589|583,588]="found" ;[589,590] else[593,597] if[598,600] ([601,602] name[602,607] </>/<=/>=[608,609] num[610,611] )[611,612] name[613,616] .[616,617] name[617,621] ([621,622] name[622,623] )[623,624] ;[624,625] return[627,633] string[634,640|635,639]="none" ;[640,641] }[642,643] name[644,647] .[647,648] name[648,652] ([652,653] name[653,658] ([658,659] num[659,660] )[660,661] ,[661,662] name[663,668] ([668,669] num[669,670] )[670,671] ,[671,672] name[673,677] ==/!=/===/!==[678,680] null[681,685] ?[686,687] name[688,692] :[693,694] string[695,704|696,703]="nothing" )[704,705] ;[705,706] function[708,716] name[717,721] ([721,722] )[722,723] {[724,725] name[727,730] name[731,735] ;[735,736] name[738,742] =[743,744] [[745,746] ][746,747] ;[747,748] name[750,754] .[754,755] name[755,759] ([759,760] typeof[760,766] name[767,771] )[771,772] ;[772,773] return[775,781] [[782,783] ][783,784] +/-[785,786] typeof[787,793] name[794,798] ;[798,799] }[800,801] name[802,805] .[805,806] name[806,810] ([810,811] name[811,815] ([815,816] )[816,817] )[817,818] ;[818,819] name[821,828] .[828,829] name[829,832] ([832,833] name[833,836] .[836,837] name[837,841] ([841,842] )[842,843] )[843,844] ;[844,845] end=846
```

## parses: tree

```
Program[0,846] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: VariableDeclaration[14,101] kind="var"
    declarations: VariableDeclarator[18,100]
      id: Identifier[18,25] name="watched"
      init: ObjectExpression[28,100]
        properties: Property[31,98] kind="init"
          key: Identifier[31,39] name="toString"
          value: FunctionExpression[41,98]
            body: BlockStatement[53,98]
              body[0]: ExpressionStatement[57,78]
                expression: CallExpression[57,77]
                  callee: MemberExpression[57,65]
                    object: Identifier[57,60] name="log"
                    property: Identifier[61,65] name="push"
                  arguments: Literal[66,76] value="toString" raw="\"toString\""
              body[1]: ReturnStatement[81,95]
                argument: Literal[88,94] value="text" raw="\"text\""
  body[2]: VariableDeclaration[102,111] kind="var"
    declarations: VariableDeclarator[106,110]
      id: Identifier[106,110] name="none"
  body[3]: ExpressionStatement[184,205]
    expression: TemplateLiteral[184,204]
      quasis[0]: TemplateElement[185,185] value={"raw":"","cooked":""}
      quasis[1]: TemplateElement[203,203] value={"raw":"","cooked":""} tail
      expressions: ConditionalExpression[187,202]
        test: Identifier[187,194] name="watched"
        consequent: Literal[197,198] value=1 raw="1"
        alternate: Literal[201,202] value=2 raw="2"
  body[4]: ExpressionStatement[206,237]
    expression: TemplateLiteral[206,236]
      quasis[0]: TemplateElement[207,207] value={"raw":"","cooked":""}
      quasis[1]: TemplateElement[225,225] value={"raw":"","cooked":""}
      quasis[2]: TemplateElement[235,235] value={"raw":"","cooked":""} tail
      expressions[0]: ConditionalExpression[209,224]
        test: Identifier[209,216] name="watched"
        consequent: Literal[219,220] value=1 raw="1"
        alternate: Literal[223,224] value=2 raw="2"
      expressions[1]: Identifier[227,234] name="watched"
  body[5]: FunctionDeclaration[239,423]
    id: Identifier[248,254] name="guards"
    params[0]: Identifier[255,260] name="first"
    params[1]: Identifier[262,268] name="second"
    params[2]: Identifier[270,275] name="third"
    body: BlockStatement[277,423]
      body[0]: IfStatement[280,307]
        test: UnaryExpression[284,290] prefix operator="!"
          argument: Identifier[285,290] name="first"
        consequent: ExpressionStatement[292,307]
          expression: AssignmentExpression[292,306] operator="="
            left: Identifier[292,298] name="second"
            right: Literal[301,306] value="set" raw="\"set\""
      body[1]: IfStatement[309,354]
        test: Identifier[313,318] name="first"
        consequent: BlockStatement[320,354]
          body: IfStatement[324,351]
            test: Identifier[328,333] name="third"
            consequent: ExpressionStatement[335,351]
              expression: AssignmentExpression[335,350] operator="="
                left: Identifier[335,341] name="second"
                right: Literal[344,350] value="both" raw="\"both\""
      body[2]: ExpressionStatement[356,405]
        expression: LogicalExpression[356,404] operator="||"
          left: LogicalExpression[357,384] operator="&&"
            left: LogicalExpression[357,374] operator="&&"
              left: UnaryExpression[357,363] prefix operator="!"
                argument: Identifier[358,363] name="first"
              right: UnaryExpression[367,374] prefix operator="!"
                argument: Identifier[368,374] name="second"
            right: UnaryExpression[378,384] prefix operator="!"
              argument: Identifier[379,384] name="third"
          right: CallExpression[389,404]
            callee: MemberExpression[389,397]
              object: Identifier[389,392] name="log"
              property: Identifier[393,397] name="push"
            arguments: Literal[398,403] value="ran" raw="\"ran\""
      body[3]: ReturnStatement[407,421]
        argument: Identifier[414,420] name="second"
  body[6]: ExpressionStatement[424,501]
    expression: CallExpression[424,500]
      callee: MemberExpression[424,432]
        object: Identifier[424,427] name="log"
        property: Identifier[428,432] name="push"
      arguments[0]: CallExpression[433,448]
        callee: Identifier[433,439] name="guards"
        arguments[0]: Literal[440,441] value=0 raw="0"
        arguments[1]: Literal[443,444] value=1 raw="1"
        arguments[2]: Literal[446,447] value=1 raw="1"
      arguments[1]: CallExpression[450,465]
        callee: Identifier[450,456] name="guards"
        arguments[0]: Literal[457,458] value=1 raw="1"
        arguments[1]: Literal[460,461] value=1 raw="1"
        arguments[2]: Literal[463,464] value=1 raw="1"
      arguments[2]: CallExpression[467,482]
        callee: Identifier[467,473] name="guards"
        arguments[0]: Literal[474,475] value=1 raw="1"
        arguments[1]: Literal[477,478] value=2 raw="2"
        arguments[2]: Literal[480,481] value=0 raw="0"
      arguments[3]: CallExpression[484,499]
        callee: Identifier[484,490] name="guards"
        arguments[0]: Literal[491,492] value=0 raw="0"
        arguments[1]: Literal[494,495] value=0 raw="0"
        arguments[2]: Literal[497,498] value=0 raw="0"
  body[7]: FunctionDeclaration[503,643]
    id: Identifier[512,517] name="exits"
    params: Identifier[518,523] name="value"
    body: BlockStatement[525,643]
      body[0]: ForStatement[528,625]
        init: VariableDeclaration[533,542] kind="var"
          declarations: VariableDeclarator[537,542]
            id: Identifier[537,538] name="i"
            init: Literal[541,542] value=0 raw="0"
        test: BinaryExpression[544,549] operator="<"
          left: Identifier[544,545] name="i"
          right: Literal[548,549] value=3 raw="3"
        update: UpdateExpression[551,554] operator="++"
          argument: Identifier[551,552] name="i"
        body: IfStatement[558,625]
          test: BinaryExpression[562,573] operator="==="
            left: Identifier[562,567] name="value"
            right: Identifier[572,573] name="i"
          consequent: ReturnStatement[575,590]
            argument: Literal[582,589] value="found" raw="\"found\""
          alternate: IfStatement[598,625]
            test: BinaryExpression[602,611] operator=">"
              left: Identifier[602,607] name="value"
              right: Literal[610,611] value=2 raw="2"
            consequent: ExpressionStatement[613,625]
              expression: CallExpression[613,624]
                callee: MemberExpression[613,621]
                  object: Identifier[613,616] name="log"
                  property: Identifier[617,621] name="push"
                arguments: Identifier[622,623] name="i"
      body[1]: ReturnStatement[627,641]
        argument: Literal[634,640] value="none" raw="\"none\""
  body[8]: ExpressionStatement[644,706]
    expression: CallExpression[644,705]
      callee: MemberExpression[644,652]
        object: Identifier[644,647] name="log"
        property: Identifier[648,652] name="push"
      arguments[0]: CallExpression[653,661]
        callee: Identifier[653,658] name="exits"
        arguments: Literal[659,660] value=1 raw="1"
      arguments[1]: CallExpression[663,671]
        callee: Identifier[663,668] name="exits"
        arguments: Literal[669,670] value=3 raw="3"
      arguments[2]: ConditionalExpression[673,704]
        test: BinaryExpression[673,685] operator="!="
          left: Identifier[673,677] name="none"
          right: Literal[681,685] raw="null"
        consequent: Identifier[688,692] name="none"
        alternate: Literal[695,704] value="nothing" raw="\"nothing\""
  body[9]: FunctionDeclaration[708,801]
    id: Identifier[717,721] name="made"
    body: BlockStatement[724,801]
      body[0]: VariableDeclaration[727,736] kind="let"
        declarations: VariableDeclarator[731,735]
          id: Identifier[731,735] name="kept"
      body[1]: ExpressionStatement[738,748]
        expression: AssignmentExpression[738,747] operator="="
          left: Identifier[738,742] name="kept"
          right: ArrayExpression[745,747]
      body[2]: ExpressionStatement[750,773]
        expression: CallExpression[750,772]
          callee: MemberExpression[750,759]
            object: Identifier[750,754] name="kept"
            property: Identifier[755,759] name="push"
          arguments: UnaryExpression[760,771] prefix operator="typeof"
            argument: Identifier[767,771] name="kept"
      body[3]: ReturnStatement[775,799]
        argument: BinaryExpression[782,798] operator="+"
          left: ArrayExpression[782,784]
          right: UnaryExpression[787,798] prefix operator="typeof"
            argument: Identifier[794,798] name="kept"
  body[10]: ExpressionStatement[802,819]
    expression: CallExpression[802,818]
      callee: MemberExpression[802,810]
        object: Identifier[802,805] name="log"
        property: Identifier[806,810] name="push"
      arguments: CallExpression[811,817]
        callee: Identifier[811,815] name="made"
  body[11]: ExpressionStatement[821,845]
    expression: CallExpression[821,844]
      callee: MemberExpression[821,832]
        object: Identifier[821,828] name="console"
        property: Identifier[829,832] name="log"
      arguments: CallExpression[833,843]
        callee: MemberExpression[833,841]
          object: Identifier[833,836] name="log"
          property: Identifier[837,841] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
var watched = {
  toString: function () {
    log.push("toString");
    return "text";
  },
};
var none;
`${watched ? 1 : 2}`;
`${watched ? 1 : 2}${watched}`;

function guards(first, second, third) {
  if (!first) second = "set";
  if (first) {
    if (third) second = "both";
  }
  !first && !second && !third || log.push("ran");
  return second;
}
log.push(guards(0, 1, 1), guards(1, 1, 1), guards(1, 2, 0), guards(0, 0, 0));

function exits(value) {
  for (var i = 0; i < 3; i++) if (value === i) return "found"; else if (
    value > 2
  ) log.push(i);
  return "none";
}
log.push(exits(1), exits(3), none != null ? none : "nothing");

function made() {
  let kept;
  kept = [];
  kept.push(typeof kept);
  return [] + typeof kept;
}
log.push(made());

console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];var watched={toString:function(){log.push("toString");return"text"}};var none;`${watched?1:2}`;`${watched?1:2}${watched}`;function guards(first,second,third){if(!first)second="set";if(first){if(third)second="both"}!first&&!second&&!third||log.push("ran");return second}log.push(guards(0,1,1),guards(1,1,1),guards(1,2,0),guards(0,0,0));function exits(value){for(var i=0;i<3;i++)if(value===i)return"found";else if(value>2)log.push(i);return"none"}log.push(exits(1),exits(3),none!=null?none:"nothing");function made(){let kept;kept=[];kept.push(typeof kept);return[]+typeof kept}log.push(made());console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[],watched={toString:function(){log.push("toString");return"text"}},none;`${watched}`;function guards(first,second,third){first||(second="set");if(first&&third)second="both";return(first||second||third)&&log.push("ran"),second}log.push(guards(0,1,1),guards(1,1,1),guards(1,2,0),guards(0,0,0));function exits(value){for(var i=0;i<3;i++)if(value===i)return"found";else value>2&&log.push(i);return"none"}log.push(exits(1),exits(3),none!=null?none:"nothing");function made(){let kept=[];kept.push("object");return"object"}log.push(made()),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
var watched = {
	toString: function () {
		log.push("toString");
		return "text";
	}
};
var none;

// Nobody reads these: a branch picked by `watched` never converts it.
`${watched ? 1 : 2}`;
`${watched ? 1 : 2}${watched}`;

function guards(first, second, third) {
	if (!first) second = "set";
	if (first) {
		if (third) second = "both";
	}
	(!first && !second && !third) || log.push("ran");
	return second;
}
log.push(guards(0, 1, 1), guards(1, 1, 1), guards(1, 2, 0), guards(0, 0, 0));

function exits(value) {
	for (var i = 0; i < 3; i++)
		if (value === i) return "found";
		else if (value > 2) log.push(i);
	return "none";
}
log.push(exits(1), exits(3), none != null ? none : "nothing");

function made() {
	let kept;
	kept = [];
	kept.push(typeof kept);
	return [] + typeof kept;
}
log.push(made());

console.log(log.join());

```
