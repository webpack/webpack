## tokenizes: tokens

```
comment[0,79|2,79|0,2]// function[80,88] name[89,94] ([94,95] name[95,99] )[99,100] {[101,102] var[104,107] name[108,111] =[112,113] [[114,115] ][115,116] ;[116,117] name[119,123] :[123,124] {[125,126] name[129,132] .[132,133] name[133,137] ([137,138] string[138,145|139,144]="start" )[145,146] ;[146,147] if[150,152] ([153,154] name[154,158] )[158,159] break[160,165] name[166,170] ;[170,171] name[174,177] .[177,178] name[178,182] ([182,183] string[183,189|184,188]="rest" )[189,190] ;[190,191] name[194,197] .[197,198] name[198,202] ([202,203] string[203,208|204,207]="end" )[208,209] ;[209,210] }[212,213] return[215,221] name[222,225] .[225,226] name[226,230] ([230,231] string[231,234|232,233]="," )[234,235] ;[235,236] }[237,238] name[239,246] .[246,247] name[247,250] ([250,251] name[251,256] ([256,257] true[257,261] )[261,262] ,[262,263] name[264,269] ([269,270] false[270,275] )[275,276] )[276,277] ;[277,278] function[279,287] name[288,293] ([293,294] name[294,295] ,[295,296] name[297,298] )[298,299] {[300,301] var[303,306] name[307,310] =[311,312] [[313,314] ][314,315] ;[315,316] name[318,322] :[322,323] {[324,325] if[328,330] ([331,332] name[332,333] )[333,334] break[335,340] name[341,345] ;[345,346] name[349,352] .[352,353] name[353,357] ([357,358] string[358,361|359,360]="a" )[361,362] ;[362,363] if[366,368] ([369,370] name[370,371] )[371,372] break[373,378] name[379,383] ;[383,384] name[387,390] .[390,391] name[391,395] ([395,396] string[396,399|397,398]="b" )[399,400] ;[400,401] }[403,404] return[406,412] name[413,416] .[416,417] name[417,421] ([421,422] string[422,425|423,424]="," )[425,426] ;[426,427] }[428,429] name[430,437] .[437,438] name[438,441] ([441,442] name[442,447] ([447,448] false[448,453] ,[453,454] false[455,460] )[460,461] ,[461,462] name[463,468] ([468,469] false[469,474] ,[474,475] true[476,480] )[480,481] ,[481,482] name[483,488] ([488,489] true[489,493] ,[493,494] false[495,500] )[500,501] )[501,502] ;[502,503] function[504,512] name[513,519] ([519,520] name[520,521] ,[521,522] name[523,524] )[524,525] {[526,527] var[529,532] name[533,536] =[537,538] [[539,540] ][540,541] ;[541,542] name[544,548] :[548,549] {[550,551] if[554,556] ([557,558] name[558,559] )[559,560] break[561,566] name[567,571] ;[571,572] for[575,578] ([579,580] var[580,583] name[584,585] =[586,587] num[588,589] ;[589,590] name[591,592] </>/<=/>=[593,594] num[595,596] ;[596,597] name[598,599] ++/--[599,601] )[601,602] {[603,604] if[608,610] ([611,612] name[612,613] &&[614,616] name[617,618] ==/!=/===/!==[619,622] num[623,624] )[624,625] break[626,631] name[632,636] ;[636,637] name[641,644] .[644,645] name[645,649] ([649,650] name[650,651] )[651,652] ;[652,653] }[656,657] name[660,663] .[663,664] name[664,668] ([668,669] string[669,676|670,675]="after" )[676,677] ;[677,678] }[680,681] return[683,689] name[690,693] .[693,694] name[694,698] ([698,699] string[699,702|700,701]="," )[702,703] ;[703,704] }[705,706] name[707,714] .[714,715] name[715,718] ([718,719] name[719,725] ([725,726] false[726,731] ,[731,732] false[733,738] )[738,739] ,[739,740] name[741,747] ([747,748] false[748,753] ,[753,754] true[755,759] )[759,760] ,[760,761] name[762,768] ([768,769] true[769,773] ,[773,774] true[775,779] )[779,780] )[780,781] ;[781,782] function[783,791] name[792,798] ([798,799] name[799,800] )[800,801] {[802,803] var[805,808] name[809,812] =[813,814] [[815,816] ][816,817] ;[817,818] name[820,824] :[824,825] {[826,827] if[830,832] ([833,834] name[834,835] )[835,836] break[837,842] name[843,847] ;[847,848] name[851,854] .[854,855] name[855,859] ([859,860] string[860,872|861,871]="break done" )[872,873] ;[873,874] name[877,880] .[880,881] name[881,882] =[883,884] {[885,886] }[886,887] ;[887,888] }[890,891] return[893,899] name[900,903] .[903,904] name[904,908] ([908,909] string[909,912|910,911]="," )[912,913] ;[913,914] }[915,916] name[917,924] .[924,925] name[925,928] ([928,929] name[929,935] ([935,936] false[936,941] )[941,942] ,[942,943] name[944,950] ([950,951] true[951,955] )[955,956] )[956,957] ;[957,958] end=959
```

## parses: tree

```
Program[0,959] sourceType="module"
  body[0]: FunctionDeclaration[80,238]
    id: Identifier[89,94] name="guard"
    params: Identifier[95,99] name="flag"
    body: BlockStatement[101,238]
      body[0]: VariableDeclaration[104,117] kind="var"
        declarations: VariableDeclarator[108,116]
          id: Identifier[108,111] name="out"
          init: ArrayExpression[114,116]
      body[1]: LabeledStatement[119,213]
        label: Identifier[119,123] name="done"
        body: BlockStatement[125,213]
          body[0]: ExpressionStatement[129,147]
            expression: CallExpression[129,146]
              callee: MemberExpression[129,137]
                object: Identifier[129,132] name="out"
                property: Identifier[133,137] name="push"
              arguments: Literal[138,145] value="start" raw="\"start\""
          body[1]: IfStatement[150,171]
            test: Identifier[154,158] name="flag"
            consequent: BreakStatement[160,171]
              label: Identifier[166,170] name="done"
          body[2]: ExpressionStatement[174,191]
            expression: CallExpression[174,190]
              callee: MemberExpression[174,182]
                object: Identifier[174,177] name="out"
                property: Identifier[178,182] name="push"
              arguments: Literal[183,189] value="rest" raw="\"rest\""
          body[3]: ExpressionStatement[194,210]
            expression: CallExpression[194,209]
              callee: MemberExpression[194,202]
                object: Identifier[194,197] name="out"
                property: Identifier[198,202] name="push"
              arguments: Literal[203,208] value="end" raw="\"end\""
      body[2]: ReturnStatement[215,236]
        argument: CallExpression[222,235]
          callee: MemberExpression[222,230]
            object: Identifier[222,225] name="out"
            property: Identifier[226,230] name="join"
          arguments: Literal[231,234] value="," raw="\",\""
  body[1]: ExpressionStatement[239,278]
    expression: CallExpression[239,277]
      callee: MemberExpression[239,250]
        object: Identifier[239,246] name="console"
        property: Identifier[247,250] name="log"
      arguments[0]: CallExpression[251,262]
        callee: Identifier[251,256] name="guard"
        arguments: Literal[257,261] value=true raw="true"
      arguments[1]: CallExpression[264,276]
        callee: Identifier[264,269] name="guard"
        arguments: Literal[270,275] value=false raw="false"
  body[2]: FunctionDeclaration[279,429]
    id: Identifier[288,293] name="twice"
    params[0]: Identifier[294,295] name="a"
    params[1]: Identifier[297,298] name="b"
    body: BlockStatement[300,429]
      body[0]: VariableDeclaration[303,316] kind="var"
        declarations: VariableDeclarator[307,315]
          id: Identifier[307,310] name="out"
          init: ArrayExpression[313,315]
      body[1]: LabeledStatement[318,404]
        label: Identifier[318,322] name="done"
        body: BlockStatement[324,404]
          body[0]: IfStatement[328,346]
            test: Identifier[332,333] name="a"
            consequent: BreakStatement[335,346]
              label: Identifier[341,345] name="done"
          body[1]: ExpressionStatement[349,363]
            expression: CallExpression[349,362]
              callee: MemberExpression[349,357]
                object: Identifier[349,352] name="out"
                property: Identifier[353,357] name="push"
              arguments: Literal[358,361] value="a" raw="\"a\""
          body[2]: IfStatement[366,384]
            test: Identifier[370,371] name="b"
            consequent: BreakStatement[373,384]
              label: Identifier[379,383] name="done"
          body[3]: ExpressionStatement[387,401]
            expression: CallExpression[387,400]
              callee: MemberExpression[387,395]
                object: Identifier[387,390] name="out"
                property: Identifier[391,395] name="push"
              arguments: Literal[396,399] value="b" raw="\"b\""
      body[2]: ReturnStatement[406,427]
        argument: CallExpression[413,426]
          callee: MemberExpression[413,421]
            object: Identifier[413,416] name="out"
            property: Identifier[417,421] name="join"
          arguments: Literal[422,425] value="," raw="\",\""
  body[3]: ExpressionStatement[430,503]
    expression: CallExpression[430,502]
      callee: MemberExpression[430,441]
        object: Identifier[430,437] name="console"
        property: Identifier[438,441] name="log"
      arguments[0]: CallExpression[442,461]
        callee: Identifier[442,447] name="twice"
        arguments[0]: Literal[448,453] value=false raw="false"
        arguments[1]: Literal[455,460] value=false raw="false"
      arguments[1]: CallExpression[463,481]
        callee: Identifier[463,468] name="twice"
        arguments[0]: Literal[469,474] value=false raw="false"
        arguments[1]: Literal[476,480] value=true raw="true"
      arguments[2]: CallExpression[483,501]
        callee: Identifier[483,488] name="twice"
        arguments[0]: Literal[489,493] value=true raw="true"
        arguments[1]: Literal[495,500] value=false raw="false"
  body[4]: FunctionDeclaration[504,706]
    id: Identifier[513,519] name="nested"
    params[0]: Identifier[520,521] name="a"
    params[1]: Identifier[523,524] name="b"
    body: BlockStatement[526,706]
      body[0]: VariableDeclaration[529,542] kind="var"
        declarations: VariableDeclarator[533,541]
          id: Identifier[533,536] name="out"
          init: ArrayExpression[539,541]
      body[1]: LabeledStatement[544,681]
        label: Identifier[544,548] name="done"
        body: BlockStatement[550,681]
          body[0]: IfStatement[554,572]
            test: Identifier[558,559] name="a"
            consequent: BreakStatement[561,572]
              label: Identifier[567,571] name="done"
          body[1]: ForStatement[575,657]
            init: VariableDeclaration[580,589] kind="var"
              declarations: VariableDeclarator[584,589]
                id: Identifier[584,585] name="i"
                init: Literal[588,589] value=0 raw="0"
            test: BinaryExpression[591,596] operator="<"
              left: Identifier[591,592] name="i"
              right: Literal[595,596] value=3 raw="3"
            update: UpdateExpression[598,601] operator="++"
              argument: Identifier[598,599] name="i"
            body: BlockStatement[603,657]
              body[0]: IfStatement[608,637]
                test: LogicalExpression[612,624] operator="&&"
                  left: Identifier[612,613] name="b"
                  right: BinaryExpression[617,624] operator="==="
                    left: Identifier[617,618] name="i"
                    right: Literal[623,624] value=1 raw="1"
                consequent: BreakStatement[626,637]
                  label: Identifier[632,636] name="done"
              body[1]: ExpressionStatement[641,653]
                expression: CallExpression[641,652]
                  callee: MemberExpression[641,649]
                    object: Identifier[641,644] name="out"
                    property: Identifier[645,649] name="push"
                  arguments: Identifier[650,651] name="i"
          body[2]: ExpressionStatement[660,678]
            expression: CallExpression[660,677]
              callee: MemberExpression[660,668]
                object: Identifier[660,663] name="out"
                property: Identifier[664,668] name="push"
              arguments: Literal[669,676] value="after" raw="\"after\""
      body[2]: ReturnStatement[683,704]
        argument: CallExpression[690,703]
          callee: MemberExpression[690,698]
            object: Identifier[690,693] name="out"
            property: Identifier[694,698] name="join"
          arguments: Literal[699,702] value="," raw="\",\""
  body[5]: ExpressionStatement[707,782]
    expression: CallExpression[707,781]
      callee: MemberExpression[707,718]
        object: Identifier[707,714] name="console"
        property: Identifier[715,718] name="log"
      arguments[0]: CallExpression[719,739]
        callee: Identifier[719,725] name="nested"
        arguments[0]: Literal[726,731] value=false raw="false"
        arguments[1]: Literal[733,738] value=false raw="false"
      arguments[1]: CallExpression[741,760]
        callee: Identifier[741,747] name="nested"
        arguments[0]: Literal[748,753] value=false raw="false"
        arguments[1]: Literal[755,759] value=true raw="true"
      arguments[2]: CallExpression[762,780]
        callee: Identifier[762,768] name="nested"
        arguments[0]: Literal[769,773] value=true raw="true"
        arguments[1]: Literal[775,779] value=true raw="true"
  body[6]: FunctionDeclaration[783,916]
    id: Identifier[792,798] name="quoted"
    params: Identifier[799,800] name="a"
    body: BlockStatement[802,916]
      body[0]: VariableDeclaration[805,818] kind="var"
        declarations: VariableDeclarator[809,817]
          id: Identifier[809,812] name="out"
          init: ArrayExpression[815,817]
      body[1]: LabeledStatement[820,891]
        label: Identifier[820,824] name="done"
        body: BlockStatement[826,891]
          body[0]: IfStatement[830,848]
            test: Identifier[834,835] name="a"
            consequent: BreakStatement[837,848]
              label: Identifier[843,847] name="done"
          body[1]: ExpressionStatement[851,874]
            expression: CallExpression[851,873]
              callee: MemberExpression[851,859]
                object: Identifier[851,854] name="out"
                property: Identifier[855,859] name="push"
              arguments: Literal[860,872] value="break done" raw="\"break done\""
          body[2]: ExpressionStatement[877,888]
            expression: AssignmentExpression[877,887] operator="="
              left: MemberExpression[877,882]
                object: Identifier[877,880] name="out"
                property: Identifier[881,882] name="x"
              right: ObjectExpression[885,887]
      body[2]: ReturnStatement[893,914]
        argument: CallExpression[900,913]
          callee: MemberExpression[900,908]
            object: Identifier[900,903] name="out"
            property: Identifier[904,908] name="join"
          arguments: Literal[909,912] value="," raw="\",\""
  body[7]: ExpressionStatement[917,958]
    expression: CallExpression[917,957]
      callee: MemberExpression[917,928]
        object: Identifier[917,924] name="console"
        property: Identifier[925,928] name="log"
      arguments[0]: CallExpression[929,942]
        callee: Identifier[929,935] name="quoted"
        arguments: Literal[936,941] value=false raw="false"
      arguments[1]: CallExpression[944,956]
        callee: Identifier[944,950] name="quoted"
        arguments: Literal[951,955] value=true raw="true"
```

## prints {"mode":"beautify"}: code

```
function guard(flag) {
  var out = [];
  done: {
    out.push("start");
    if (flag) break done;
    out.push("rest");
    out.push("end");
  }
  return out.join(",");
}
console.log(guard(true), guard(false));
function twice(a, b) {
  var out = [];
  done: {
    if (a) break done;
    out.push("a");
    if (b) break done;
    out.push("b");
  }
  return out.join(",");
}
console.log(twice(false, false), twice(false, true), twice(true, false));
function nested(a, b) {
  var out = [];
  done: {
    if (a) break done;
    for (var i = 0; i < 3; i++) {
      if (b && i === 1) break done;
      out.push(i);
    }
    out.push("after");
  }
  return out.join(",");
}
console.log(nested(false, false), nested(false, true), nested(true, true));
function quoted(a) {
  var out = [];
  done: {
    if (a) break done;
    out.push("break done");
    out.x = {};
  }
  return out.join(",");
}
console.log(quoted(false), quoted(true));
```

## prints {"mode":"minify"}: code

```
function guard(flag){var out=[];done:{out.push("start");if(flag)break done;out.push("rest");out.push("end")}return out.join(",")}console.log(guard(true),guard(false));function twice(a,b){var out=[];done:{if(a)break done;out.push("a");if(b)break done;out.push("b")}return out.join(",")}console.log(twice(false,false),twice(false,true),twice(true,false));function nested(a,b){var out=[];done:{if(a)break done;for(var i=0;i<3;i++){if(b&&i===1)break done;out.push(i)}out.push("after")}return out.join(",")}console.log(nested(false,false),nested(false,true),nested(true,true));function quoted(a){var out=[];done:{if(a)break done;out.push("break done");out.x={}}return out.join(",")}console.log(quoted(false),quoted(true));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function guard(flag){var out=[];out.push("start");if(!flag)out.push("rest"),out.push("end");return out.join(",")}console.log(guard(!0),guard(!1));function twice(a,b){var out=[];if(!a){out.push("a");b||out.push("b")}return out.join(",")}console.log(twice(!1,!1),twice(!1,!0),twice(!0,!1));function nested(a,b){var out=[];done:if(!a){for(var i=0;i<3;i++){if(b&&i===1)break done;out.push(i)}out.push("after")}return out.join(",")}console.log(nested(!1,!1),nested(!1,!0),nested(!0,!0));function quoted(a){var out=[];if(!a)out.push("break done"),out.x={};return out.join(",")}console.log(quoted(!1),quoted(!0));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function guard(flag){var out=[];out.push("start");if(!flag)out.push("rest"),out.push("end");return out.join(",")}console.log(guard(!0),guard(!1));function twice(a,b){var out=[];if(!a){out.push("a");b||out.push("b")}return out.join(",")}console.log(twice(!1,!1),twice(!1,!0),twice(!0,!1));function nested(a,b){var out=[];done:if(!a){for(var i=0;i<3;i++){if(b&&i===1)break done;out.push(i)}out.push("after")}return out.join(",")}console.log(nested(!1,!1),nested(!1,!0),nested(!0,!0));function quoted(a){var out=[];if(!a)out.push("break done"),out.x={};return out.join(",")}console.log(quoted(!1),quoted(!0));
```

## prints {"mode":"copy"}: code

```
// An `if` leaving a labeled block by its `break` guards the rest of the block.
function guard(flag) {
	var out = [];
	done: {
		out.push("start");
		if (flag) break done;
		out.push("rest");
		out.push("end");
	}
	return out.join(",");
}
console.log(guard(true), guard(false));
function twice(a, b) {
	var out = [];
	done: {
		if (a) break done;
		out.push("a");
		if (b) break done;
		out.push("b");
	}
	return out.join(",");
}
console.log(twice(false, false), twice(false, true), twice(true, false));
function nested(a, b) {
	var out = [];
	done: {
		if (a) break done;
		for (var i = 0; i < 3; i++) {
			if (b && i === 1) break done;
			out.push(i);
		}
		out.push("after");
	}
	return out.join(",");
}
console.log(nested(false, false), nested(false, true), nested(true, true));
function quoted(a) {
	var out = [];
	done: {
		if (a) break done;
		out.push("break done");
		out.x = {};
	}
	return out.join(",");
}
console.log(quoted(false), quoted(true));

```
