## tokenizes: tokens

```
comment[0,72|2,72|0,2]// comment[73,128|75,128|73,75]// var[129,132] name[133,138] =[139,140] num[141,142] ;[142,143] function[144,152] name[153,157] ([157,158] )[158,159] {[160,161] name[163,168] ++/--[168,170] ;[170,171] return[173,179] num[180,181] ;[181,182] }[183,184] function[185,193] name[194,199] ([199,200] )[200,201] {[202,203] function[205,213] name[214,219] ([219,220] )[220,221] {[222,223] name[226,227] :[227,228] for[229,232] ([233,234] ;[234,235] ;[235,236] )[236,237] break[238,243] name[244,245] ;[245,246] }[248,249] name[251,256] ([256,257] )[257,258] ;[258,259] }[260,261] name[262,267] ([267,268] )[268,269] ;[269,270] ([271,272] function[272,280] ([281,282] )[282,283] {[284,285] while[287,292] ([293,294] num[294,295] )[295,296] {[297,298] break[301,306] ;[306,307] }[309,310] }[311,312] )[312,313] ([313,314] )[314,315] ;[315,316] ([317,318] function[318,326] ([327,328] )[328,329] {[330,331] name[333,334] :[334,335] do[336,338] {[339,340] break[343,348] name[349,350] ;[350,351] }[353,354] while[355,360] ([361,362] name[362,366] ([366,367] )[367,368] )[368,369] ;[369,370] }[371,372] )[372,373] ([373,374] )[374,375] ;[375,376] name[377,384] .[384,385] name[385,388] ([388,389] ([391,392] function[392,400] ([401,402] )[402,403] {[404,405] for[408,411] ([412,413] ;[413,414] ;[414,415] )[415,416] break[417,422] ;[422,423] }[425,426] )[426,427] ([427,428] )[428,429] ,[429,430] name[432,437] )[438,439] ;[439,440] comment[441,500|443,500|441,443]// name[501,508] .[508,509] name[509,512] ([512,513] ([515,516] function[516,524] ([525,526] )[526,527] {[528,529] for[532,535] ([536,537] ;[537,538] name[539,543] ([543,544] )[544,545] ;[545,546] )[547,548] break[549,554] ;[554,555] }[557,558] )[558,559] ([559,560] )[560,561] ,[561,562] name[564,569] )[570,571] ;[571,572] name[573,580] .[580,581] name[581,584] ([584,585] ([587,588] function[588,596] ([597,598] )[598,599] {[600,601] name[604,605] :[605,606] {[607,608] name[612,613] :[613,614] for[615,618] ([619,620] ;[620,621] ;[621,622] )[622,623] break[624,629] name[630,631] ;[631,632] name[636,640] ([640,641] )[641,642] ;[642,643] }[646,647] }[649,650] )[650,651] ([651,652] )[652,653] ,[653,654] name[656,661] )[662,663] ;[663,664] name[665,672] .[672,673] name[673,676] ([676,677] ([679,680] function[680,688] ([689,690] )[690,691] {[692,693] for[696,699] ([700,701] var[701,704] name[705,706] =[707,708] name[709,713] ([713,714] )[714,715] ;[715,716] ;[717,718] )[719,720] break[721,726] ;[726,727] }[729,730] )[730,731] ([731,732] )[732,733] ,[733,734] name[736,741] )[742,743] ;[743,744] name[745,752] .[752,753] name[753,756] ([756,757] ([759,760] function[760,768] ([769,770] )[770,771] {[772,773] do[776,778] continue[779,787] ;[787,788] while[791,796] ([797,798] name[798,803] ++/--[803,805] </>/<=/>=[806,807] num[808,809] )[809,810] ;[810,811] }[813,814] )[814,815] ([815,816] )[816,817] ,[817,818] name[820,825] )[826,827] ;[827,828] name[829,836] .[836,837] name[837,840] ([840,841] ([843,844] function[844,852] *[852,853] ([854,855] )[855,856] {[857,858] for[861,864] ([865,866] ;[866,867] ;[867,868] )[868,869] break[870,875] ;[875,876] }[878,879] )[879,880] ([880,881] )[881,882] .[882,883] name[883,887] ([887,888] )[888,889] .[889,890] name[890,894] ,[894,895] name[897,902] )[903,904] ;[904,905] end=906
```

## parses: tree

```
Program[0,906] sourceType="module"
  body[0]: VariableDeclaration[129,143] kind="var"
    declarations: VariableDeclarator[133,142]
      id: Identifier[133,138] name="count"
      init: Literal[141,142] value=0 raw="0"
  body[1]: FunctionDeclaration[144,184]
    id: Identifier[153,157] name="tick"
    body: BlockStatement[160,184]
      body[0]: ExpressionStatement[163,171]
        expression: UpdateExpression[163,170] operator="++"
          argument: Identifier[163,168] name="count"
      body[1]: ReturnStatement[173,182]
        argument: Literal[180,181] value=1 raw="1"
  body[2]: FunctionDeclaration[185,261]
    id: Identifier[194,199] name="outer"
    body: BlockStatement[202,261]
      body[0]: FunctionDeclaration[205,249]
        id: Identifier[214,219] name="inner"
        body: BlockStatement[222,249]
          body: LabeledStatement[226,246]
            label: Identifier[226,227] name="L"
            body: ForStatement[229,246]
              body: BreakStatement[238,246]
                label: Identifier[244,245] name="L"
      body[1]: ExpressionStatement[251,259]
        expression: CallExpression[251,258]
          callee: Identifier[251,256] name="inner"
  body[3]: ExpressionStatement[262,270]
    expression: CallExpression[262,269]
      callee: Identifier[262,267] name="outer"
  body[4]: ExpressionStatement[271,316]
    expression: CallExpression[271,315]
      callee: FunctionExpression[272,312]
        body: BlockStatement[284,312]
          body: WhileStatement[287,310]
            test: Literal[294,295] value=1 raw="1"
            body: BlockStatement[297,310]
              body: BreakStatement[301,307]
  body[5]: ExpressionStatement[317,376]
    expression: CallExpression[317,375]
      callee: FunctionExpression[318,372]
        body: BlockStatement[330,372]
          body: LabeledStatement[333,370]
            label: Identifier[333,334] name="L"
            body: DoWhileStatement[336,370]
              body: BlockStatement[339,354]
                body: BreakStatement[343,351]
                  label: Identifier[349,350] name="L"
              test: CallExpression[362,368]
                callee: Identifier[362,366] name="tick"
  body[6]: ExpressionStatement[377,440]
    expression: CallExpression[377,439]
      callee: MemberExpression[377,388]
        object: Identifier[377,384] name="console"
        property: Identifier[385,388] name="log"
      arguments[0]: CallExpression[391,429]
        callee: FunctionExpression[392,426]
          body: BlockStatement[404,426]
            body: ForStatement[408,423]
              body: BreakStatement[417,423]
      arguments[1]: Identifier[432,437] name="count"
  body[7]: ExpressionStatement[501,572]
    expression: CallExpression[501,571]
      callee: MemberExpression[501,512]
        object: Identifier[501,508] name="console"
        property: Identifier[509,512] name="log"
      arguments[0]: CallExpression[515,561]
        callee: FunctionExpression[516,558]
          body: BlockStatement[528,558]
            body: ForStatement[532,555]
              test: CallExpression[539,545]
                callee: Identifier[539,543] name="tick"
              body: BreakStatement[549,555]
      arguments[1]: Identifier[564,569] name="count"
  body[8]: ExpressionStatement[573,664]
    expression: CallExpression[573,663]
      callee: MemberExpression[573,584]
        object: Identifier[573,580] name="console"
        property: Identifier[581,584] name="log"
      arguments[0]: CallExpression[587,653]
        callee: FunctionExpression[588,650]
          body: BlockStatement[600,650]
            body: LabeledStatement[604,647]
              label: Identifier[604,605] name="M"
              body: BlockStatement[607,647]
                body[0]: LabeledStatement[612,632]
                  label: Identifier[612,613] name="L"
                  body: ForStatement[615,632]
                    body: BreakStatement[624,632]
                      label: Identifier[630,631] name="M"
                body[1]: ExpressionStatement[636,643]
                  expression: CallExpression[636,642]
                    callee: Identifier[636,640] name="tick"
      arguments[1]: Identifier[656,661] name="count"
  body[9]: ExpressionStatement[665,744]
    expression: CallExpression[665,743]
      callee: MemberExpression[665,676]
        object: Identifier[665,672] name="console"
        property: Identifier[673,676] name="log"
      arguments[0]: CallExpression[679,733]
        callee: FunctionExpression[680,730]
          body: BlockStatement[692,730]
            body: ForStatement[696,727]
              init: VariableDeclaration[701,715] kind="var"
                declarations: VariableDeclarator[705,715]
                  id: Identifier[705,706] name="i"
                  init: CallExpression[709,715]
                    callee: Identifier[709,713] name="tick"
              body: BreakStatement[721,727]
      arguments[1]: Identifier[736,741] name="count"
  body[10]: ExpressionStatement[745,828]
    expression: CallExpression[745,827]
      callee: MemberExpression[745,756]
        object: Identifier[745,752] name="console"
        property: Identifier[753,756] name="log"
      arguments[0]: CallExpression[759,817]
        callee: FunctionExpression[760,814]
          body: BlockStatement[772,814]
            body: DoWhileStatement[776,811]
              body: ContinueStatement[779,788]
              test: BinaryExpression[798,809] operator="<"
                left: UpdateExpression[798,805] operator="++"
                  argument: Identifier[798,803] name="count"
                right: Literal[808,809] value=3 raw="3"
      arguments[1]: Identifier[820,825] name="count"
  body[11]: ExpressionStatement[829,905]
    expression: CallExpression[829,904]
      callee: MemberExpression[829,840]
        object: Identifier[829,836] name="console"
        property: Identifier[837,840] name="log"
      arguments[0]: MemberExpression[843,894]
        object: CallExpression[843,889]
          callee: MemberExpression[843,887]
            object: CallExpression[843,882]
              callee: FunctionExpression[844,879] generator
                body: BlockStatement[857,879]
                  body: ForStatement[861,876]
                    body: BreakStatement[870,876]
            property: Identifier[883,887] name="next"
        property: Identifier[890,894] name="done"
      arguments[1]: Identifier[897,902] name="count"
```

## prints {"mode":"beautify"}: code

```
var count = 0;
function tick() {
  count++;
  return 1;
}
function outer() {
  function inner() {
    L: for (;;) break L;
  }
  inner();
}
outer();
(
  function () {
    while (1) {
      break;
    }
  }
)();
(
  function () {
    L: do {
      break L;
    } while (tick());
  }
)();
console.log(
  function () {
    for (;;) break;
  }(),
  count
);
console.log(
  function () {
    for (;tick();) break;
  }(),
  count
);
console.log(
  function () {
    M: {
      L: for (;;) break M;
      tick();
    }
  }(),
  count
);
console.log(
  function () {
    for (var i = tick(); ;) break;
  }(),
  count
);
console.log(
  function () {
    do {
      continue;
    } while (count++ < 3);
  }(),
  count
);
console.log(
  function* () {
    for (;;) break;
  }()
    .next()
    .done,
  count
);
```

## prints {"mode":"minify"}: code

```
var count=0;function tick(){count++;return 1}function outer(){function inner(){L:for(;;)break L}inner()}outer();(function(){while(1){break}})();(function(){L:do{break L}while(tick())})();console.log(function(){for(;;)break}(),count);console.log(function(){for(;tick();)break}(),count);console.log(function(){M:{L:for(;;)break M;tick()}}(),count);console.log(function(){for(var i=tick();;)break}(),count);console.log(function(){do{continue}while(count++<3)}(),count);console.log(function*(){for(;;)break}().next().done,count);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var count=0;function tick(){return count++,1}console.log(void 0,count),console.log(function(){tick()}(),count),console.log(function(){M:{for(;;)break M;tick()}}(),count),console.log(function(){var i=tick()}(),count),console.log(function(){do{}while(count++<3)}(),count),console.log(function*(){}().next().done,count);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var count=0;function tick(){return count++,1}function outer(){}outer(),console.log(void 0,count),console.log(function(){tick()}(),count),console.log(function(){M:{for(;;)break M;tick()}}(),count),console.log(function(){var i=tick()}(),count),console.log(function(){do{}while(count++<3)}(),count),console.log(function*(){}().next().done,count);
```

## prints {"mode":"copy"}: code

```
// A loop whose body leaves it the first time it runs does nothing, so a
// function holding only that does nothing when called.
var count = 0;
function tick() {
	count++;
	return 1;
}
function outer() {
	function inner() {
		L: for (;;) break L;
	}
	inner();
}
outer();
(function () {
	while (1) {
		break;
	}
})();
(function () {
	L: do {
		break L;
	} while (tick());
})();
console.log(
	(function () {
		for (;;) break;
	})(),
	count
);
// Each of these runs something, or does not leave at once.
console.log(
	(function () {
		for (; tick(); ) break;
	})(),
	count
);
console.log(
	(function () {
		M: {
			L: for (;;) break M;
			tick();
		}
	})(),
	count
);
console.log(
	(function () {
		for (var i = tick(); ; ) break;
	})(),
	count
);
console.log(
	(function () {
		do continue;
		while (count++ < 3);
	})(),
	count
);
console.log(
	(function* () {
		for (;;) break;
	})().next().done,
	count
);

```
