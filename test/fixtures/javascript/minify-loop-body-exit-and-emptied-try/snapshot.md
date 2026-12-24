## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] [[12,13] ][13,14] ;[14,15] var[16,19] name[20,21] =[22,23] num[24,25] ;[25,26] while[27,32] ([33,34] ++/--[34,36] name[36,37] </>/<=/>=[38,39] num[40,41] )[41,42] continue[43,51] ;[51,52] name[53,58] .[58,59] name[59,63] ([63,64] name[64,65] )[65,66] ;[66,67] name[68,73] :[73,74] for[75,78] ([79,80] name[80,81] =[82,83] num[84,85] ;[85,86] name[87,88] </>/<=/>=[89,90] num[91,92] ;[92,93] name[94,95] ++/--[95,97] )[97,98] continue[99,107] name[108,113] ;[113,114] name[115,120] .[120,121] name[121,125] ([125,126] name[126,127] )[127,128] ;[128,129] for[130,133] ([134,135] var[135,138] name[139,142] in[143,145] {[146,147] name[148,149] :[149,150] num[151,152] ,[152,153] name[154,155] :[155,156] num[157,158] }[159,160] )[160,161] continue[162,170] ;[170,171] name[172,177] .[177,178] name[178,182] ([182,183] name[183,186] )[186,187] ;[187,188] name[189,190] =[191,192] num[193,194] ;[194,195] while[196,201] ([202,203] ++/--[203,205] name[205,206] </>/<=/>=[207,208] num[209,210] )[210,211] {[212,213] try[215,218] {[219,220] name[223,228] .[228,229] name[229,233] ([233,234] string[234,239|235,238]="try" +/-[240,241] name[242,243] )[243,244] ;[244,245] continue[248,256] ;[256,257] }[259,260] catch[261,266] ([267,268] name[268,273] )[273,274] {[275,276] continue[279,287] ;[287,288] }[290,291] }[292,293] name[294,295] =[296,297] num[298,299] ;[299,300] do[301,303] {[304,305] try[307,310] {[311,312] continue[315,323] ;[323,324] }[326,327] catch[328,333] ([334,335] name[335,340] )[340,341] {[342,343] continue[346,354] ;[354,355] }[357,358] }[359,360] while[361,366] ([367,368] ++/--[368,370] name[370,371] </>/<=/>=[372,373] num[374,375] )[375,376] ;[376,377] name[378,383] .[383,384] name[384,388] ([388,389] name[389,390] )[390,391] ;[391,392] for[393,396] ([397,398] name[398,399] =[400,401] num[402,403] ;[403,404] name[405,406] </>/<=/>=[407,408] num[409,410] ;[410,411] name[412,413] ++/--[413,415] )[415,416] try[418,421] {[422,423] continue[426,434] ;[434,435] }[437,438] catch[439,444] ([445,446] name[446,451] )[451,452] {[453,454] }[454,455] name[456,461] .[461,462] name[462,466] ([466,467] name[467,468] )[468,469] ;[469,470] function[471,479] name[480,487] ([487,488] )[488,489] {[490,491] do[493,495] {[496,497] try[500,503] {[504,505] continue[509,517] ;[517,518] }[521,522] catch[523,528] ([529,530] name[530,535] )[535,536] {[537,538] continue[542,550] ;[550,551] }[554,555] }[557,558] while[559,564] ([565,566] true[566,570] )[570,571] ;[571,572] }[573,574] name[575,580] .[580,581] name[581,585] ([585,586] typeof[586,592] name[593,600] )[600,601] ;[601,602] function[603,611] name[612,617] ([617,618] )[618,619] {[620,621] try[623,626] {[627,628] return[631,637] ;[637,638] }[640,641] catch[642,647] ([648,649] name[649,654] )[654,655] {[656,657] return[660,666] ;[666,667] }[669,670] }[671,672] name[673,678] .[678,679] name[679,683] ([683,684] name[684,689] ([689,690] )[690,691] )[691,692] ;[692,693] function[694,702] name[703,709] ([709,710] )[710,711] {[712,713] try[715,718] {[719,720] return[723,729] ;[729,730] }[732,733] catch[734,739] ([740,741] name[741,746] )[746,747] {[748,749] var[752,755] name[756,760] =[761,762] num[763,764] ;[764,765] }[767,768] return[770,776] name[777,781] ;[781,782] }[783,784] name[785,790] .[790,791] name[791,795] ([795,796] name[796,802] ([802,803] )[803,804] )[804,805] ;[805,806] name[807,808] =[809,810] num[811,812] ;[812,813] do[814,816] {[817,818] try[820,823] {[824,825] while[828,833] ([834,835] string[835,837|836,836]="" ==/!=/===/!==[838,840] typeof[841,847] name[848,849] )[849,850] ;[850,851] }[853,854] finally[855,862] {[863,864] continue[867,875] ;[875,876] }[878,879] var[881,884] name[885,889] =[890,891] string[892,901|893,900]="defined" ;[901,902] }[903,904] while[905,910] ([911,912] ++/--[912,914] name[914,915] </>/<=/>=[916,917] num[918,919] &&[920,922] !/~[923,924] name[924,928] )[928,929] ;[929,930] name[931,936] .[936,937] name[937,941] ([941,942] name[942,943] ,[943,944] name[945,949] )[949,950] ;[950,951] name[952,959] .[959,960] name[960,963] ([963,964] name[964,969] .[969,970] name[970,974] ([974,975] )[975,976] )[976,977] ;[977,978] end=979
```

## parses: tree

```
Program[0,979] sourceType="module"
  body[0]: VariableDeclaration[0,15] kind="var"
    declarations: VariableDeclarator[4,14]
      id: Identifier[4,9] name="trace"
      init: ArrayExpression[12,14]
  body[1]: VariableDeclaration[16,26] kind="var"
    declarations: VariableDeclarator[20,25]
      id: Identifier[20,21] name="i"
      init: Literal[24,25] value=0 raw="0"
  body[2]: WhileStatement[27,52]
    test: BinaryExpression[34,41] operator="<"
      left: UpdateExpression[34,37] prefix operator="++"
        argument: Identifier[36,37] name="i"
      right: Literal[40,41] value=3 raw="3"
    body: ContinueStatement[43,52]
  body[3]: ExpressionStatement[53,67]
    expression: CallExpression[53,66]
      callee: MemberExpression[53,63]
        object: Identifier[53,58] name="trace"
        property: Identifier[59,63] name="push"
      arguments: Identifier[64,65] name="i"
  body[4]: LabeledStatement[68,114]
    label: Identifier[68,73] name="outer"
    body: ForStatement[75,114]
      init: AssignmentExpression[80,85] operator="="
        left: Identifier[80,81] name="i"
        right: Literal[84,85] value=0 raw="0"
      test: BinaryExpression[87,92] operator="<"
        left: Identifier[87,88] name="i"
        right: Literal[91,92] value=3 raw="3"
      update: UpdateExpression[94,97] operator="++"
        argument: Identifier[94,95] name="i"
      body: ContinueStatement[99,114]
        label: Identifier[108,113] name="outer"
  body[5]: ExpressionStatement[115,129]
    expression: CallExpression[115,128]
      callee: MemberExpression[115,125]
        object: Identifier[115,120] name="trace"
        property: Identifier[121,125] name="push"
      arguments: Identifier[126,127] name="i"
  body[6]: ForInStatement[130,171]
    left: VariableDeclaration[135,142] kind="var"
      declarations: VariableDeclarator[139,142]
        id: Identifier[139,142] name="key"
    right: ObjectExpression[146,160]
      properties[0]: Property[148,152] kind="init"
        key: Identifier[148,149] name="a"
        value: Literal[151,152] value=1 raw="1"
      properties[1]: Property[154,158] kind="init"
        key: Identifier[154,155] name="b"
        value: Literal[157,158] value=2 raw="2"
    body: ContinueStatement[162,171]
  body[7]: ExpressionStatement[172,188]
    expression: CallExpression[172,187]
      callee: MemberExpression[172,182]
        object: Identifier[172,177] name="trace"
        property: Identifier[178,182] name="push"
      arguments: Identifier[183,186] name="key"
  body[8]: ExpressionStatement[189,195]
    expression: AssignmentExpression[189,194] operator="="
      left: Identifier[189,190] name="i"
      right: Literal[193,194] value=0 raw="0"
  body[9]: WhileStatement[196,293]
    test: BinaryExpression[203,210] operator="<"
      left: UpdateExpression[203,206] prefix operator="++"
        argument: Identifier[205,206] name="i"
      right: Literal[209,210] value=3 raw="3"
    body: BlockStatement[212,293]
      body: TryStatement[215,291]
        block: BlockStatement[219,260]
          body[0]: ExpressionStatement[223,245]
            expression: CallExpression[223,244]
              callee: MemberExpression[223,233]
                object: Identifier[223,228] name="trace"
                property: Identifier[229,233] name="push"
              arguments: BinaryExpression[234,243] operator="+"
                left: Literal[234,239] value="try" raw="\"try\""
                right: Identifier[242,243] name="i"
          body[1]: ContinueStatement[248,257]
        handler: CatchClause[261,291]
          param: Identifier[268,273] name="error"
          body: BlockStatement[275,291]
            body: ContinueStatement[279,288]
  body[10]: ExpressionStatement[294,300]
    expression: AssignmentExpression[294,299] operator="="
      left: Identifier[294,295] name="i"
      right: Literal[298,299] value=0 raw="0"
  body[11]: DoWhileStatement[301,377]
    body: BlockStatement[304,360]
      body: TryStatement[307,358]
        block: BlockStatement[311,327]
          body: ContinueStatement[315,324]
        handler: CatchClause[328,358]
          param: Identifier[335,340] name="error"
          body: BlockStatement[342,358]
            body: ContinueStatement[346,355]
    test: BinaryExpression[368,375] operator="<"
      left: UpdateExpression[368,371] prefix operator="++"
        argument: Identifier[370,371] name="i"
      right: Literal[374,375] value=3 raw="3"
  body[12]: ExpressionStatement[378,392]
    expression: CallExpression[378,391]
      callee: MemberExpression[378,388]
        object: Identifier[378,383] name="trace"
        property: Identifier[384,388] name="push"
      arguments: Identifier[389,390] name="i"
  body[13]: ForStatement[393,455]
    init: AssignmentExpression[398,403] operator="="
      left: Identifier[398,399] name="i"
      right: Literal[402,403] value=0 raw="0"
    test: BinaryExpression[405,410] operator="<"
      left: Identifier[405,406] name="i"
      right: Literal[409,410] value=3 raw="3"
    update: UpdateExpression[412,415] operator="++"
      argument: Identifier[412,413] name="i"
    body: TryStatement[418,455]
      block: BlockStatement[422,438]
        body: ContinueStatement[426,435]
      handler: CatchClause[439,455]
        param: Identifier[446,451] name="error"
        body: BlockStatement[453,455]
  body[14]: ExpressionStatement[456,470]
    expression: CallExpression[456,469]
      callee: MemberExpression[456,466]
        object: Identifier[456,461] name="trace"
        property: Identifier[462,466] name="push"
      arguments: Identifier[467,468] name="i"
  body[15]: FunctionDeclaration[471,574]
    id: Identifier[480,487] name="forever"
    body: BlockStatement[490,574]
      body: DoWhileStatement[493,572]
        body: BlockStatement[496,558]
          body: TryStatement[500,555]
            block: BlockStatement[504,522]
              body: ContinueStatement[509,518]
            handler: CatchClause[523,555]
              param: Identifier[530,535] name="error"
              body: BlockStatement[537,555]
                body: ContinueStatement[542,551]
        test: Literal[566,570] value=true raw="true"
  body[16]: ExpressionStatement[575,602]
    expression: CallExpression[575,601]
      callee: MemberExpression[575,585]
        object: Identifier[575,580] name="trace"
        property: Identifier[581,585] name="push"
      arguments: UnaryExpression[586,600] prefix operator="typeof"
        argument: Identifier[593,600] name="forever"
  body[17]: FunctionDeclaration[603,672]
    id: Identifier[612,617] name="leave"
    body: BlockStatement[620,672]
      body: TryStatement[623,670]
        block: BlockStatement[627,641]
          body: ReturnStatement[631,638]
        handler: CatchClause[642,670]
          param: Identifier[649,654] name="error"
          body: BlockStatement[656,670]
            body: ReturnStatement[660,667]
  body[18]: ExpressionStatement[673,693]
    expression: CallExpression[673,692]
      callee: MemberExpression[673,683]
        object: Identifier[673,678] name="trace"
        property: Identifier[679,683] name="push"
      arguments: CallExpression[684,691]
        callee: Identifier[684,689] name="leave"
  body[19]: FunctionDeclaration[694,784]
    id: Identifier[703,709] name="caught"
    body: BlockStatement[712,784]
      body[0]: TryStatement[715,768]
        block: BlockStatement[719,733]
          body: ReturnStatement[723,730]
        handler: CatchClause[734,768]
          param: Identifier[741,746] name="error"
          body: BlockStatement[748,768]
            body: VariableDeclaration[752,765] kind="var"
              declarations: VariableDeclarator[756,764]
                id: Identifier[756,760] name="kept"
                init: Literal[763,764] value=1 raw="1"
      body[1]: ReturnStatement[770,782]
        argument: Identifier[777,781] name="kept"
  body[20]: ExpressionStatement[785,806]
    expression: CallExpression[785,805]
      callee: MemberExpression[785,795]
        object: Identifier[785,790] name="trace"
        property: Identifier[791,795] name="push"
      arguments: CallExpression[796,804]
        callee: Identifier[796,802] name="caught"
  body[21]: ExpressionStatement[807,813]
    expression: AssignmentExpression[807,812] operator="="
      left: Identifier[807,808] name="i"
      right: Literal[811,812] value=0 raw="0"
  body[22]: DoWhileStatement[814,930]
    body: BlockStatement[817,904]
      body[0]: TryStatement[820,879]
        block: BlockStatement[824,854]
          body: WhileStatement[828,851]
            test: BinaryExpression[835,849] operator="=="
              left: Literal[835,837] raw="\"\""
              right: UnaryExpression[841,849] prefix operator="typeof"
                argument: Identifier[848,849] name="i"
            body: EmptyStatement[850,851]
        finalizer: BlockStatement[863,879]
          body: ContinueStatement[867,876]
      body[1]: VariableDeclaration[881,902] kind="var"
        declarations: VariableDeclarator[885,901]
          id: Identifier[885,889] name="late"
          init: Literal[892,901] value="defined" raw="\"defined\""
    test: LogicalExpression[912,928] operator="&&"
      left: BinaryExpression[912,919] operator="<"
        left: UpdateExpression[912,915] prefix operator="++"
          argument: Identifier[914,915] name="i"
        right: Literal[918,919] value=3 raw="3"
      right: UnaryExpression[923,928] prefix operator="!"
        argument: Identifier[924,928] name="late"
  body[23]: ExpressionStatement[931,951]
    expression: CallExpression[931,950]
      callee: MemberExpression[931,941]
        object: Identifier[931,936] name="trace"
        property: Identifier[937,941] name="push"
      arguments[0]: Identifier[942,943] name="i"
      arguments[1]: Identifier[945,949] name="late"
  body[24]: ExpressionStatement[952,978]
    expression: CallExpression[952,977]
      callee: MemberExpression[952,963]
        object: Identifier[952,959] name="console"
        property: Identifier[960,963] name="log"
      arguments: CallExpression[964,976]
        callee: MemberExpression[964,974]
          object: Identifier[964,969] name="trace"
          property: Identifier[970,974] name="join"
```

## prints {"mode":"beautify"}: code

```
var trace = [];
var i = 0;
while (++i < 3) continue;
trace.push(i);
outer: for (i = 0; i < 3; i++) continue outer;
trace.push(i);
for (var key in { a: 1, b: 2 }) continue;
trace.push(key);
i = 0;
while (++i < 3) {
  try {
    trace.push("try" + i);
    continue;
  } catch (error) {
    continue;
  }
}
i = 0;
do {
  try {
    continue;
  } catch (error) {
    continue;
  }
} while (++i < 3);
trace.push(i);
for (i = 0; i < 3; i++) try {
  continue;
} catch (error) {}
trace.push(i);
function forever() {
  do {
    try {
      continue;
    } catch (error) {
      continue;
    }
  } while (true);
}
trace.push(typeof forever);
function leave() {
  try {
    return;
  } catch (error) {
    return;
  }
}
trace.push(leave());
function caught() {
  try {
    return;
  } catch (error) {
    var kept = 1;
  }
  return kept;
}
trace.push(caught());
i = 0;
do {
  try {
    while ("" == typeof i) ;
  } finally {
    continue;
  }
  var late = "defined";
} while (++i < 3 && !late);
trace.push(i, late);
console.log(trace.join());
```

## prints {"mode":"minify"}: code

```
var trace=[];var i=0;while(++i<3)continue;trace.push(i);outer:for(i=0;i<3;i++)continue outer;trace.push(i);for(var key in{a:1,b:2})continue;trace.push(key);i=0;while(++i<3){try{trace.push("try"+i);continue}catch(error){continue}}i=0;do{try{continue}catch(error){continue}}while(++i<3);trace.push(i);for(i=0;i<3;i++)try{continue}catch(error){}trace.push(i);function forever(){do{try{continue}catch(error){continue}}while(true)}trace.push(typeof forever);function leave(){try{return}catch(error){return}}trace.push(leave());function caught(){try{return}catch(error){var kept=1}return kept}trace.push(caught());i=0;do{try{while(""==typeof i);}finally{continue}var late="defined"}while(++i<3&&!late);trace.push(i,late);console.log(trace.join());
```

## prints {"mode":"minify","compress":{"defaults":true},"mangle":false,"module":false}: code

```
for(var trace=[],i=0;++i<3;);for(trace.push(i),i=0;i<3;i++);trace.push(i);for(var key in{a:1,b:2});for(trace.push(key),i=0;++i<3;)try{trace.push("try"+i)}catch(error){}i=0;do{}while(++i<3);for(trace.push(i),i=0;i<3;i++);trace.push(i);function forever(){for(;;);}trace.push(typeof forever);function leave(){}trace.push(leave());function caught(){try{return}catch(error){var kept=1}return kept}trace.push(caught()),i=0;do{var late}while(++i<3&&!late);trace.push(i,late),console.log(trace.join());
```

## prints {"mode":"minify","compress":{"defaults":true,"side_effects":false},"mangle":false,"module":false}: code

```
for(var trace=[],i=0;++i<3;);for(trace.push(i),i=0;i<3;i++);trace.push(i);for(var key in{a:1,b:2});for(trace.push(key),i=0;++i<3;)try{trace.push("try"+i)}catch(error){}i=0;do{}while(++i<3);for(trace.push(i),i=0;i<3;i++);trace.push(i);function forever(){for(;;);}trace.push(typeof forever);function leave(){}trace.push(leave());function caught(){try{return}catch(error){var kept=1}return kept}trace.push(caught()),i=0;do{var late}while(++i<3&&!late);trace.push(i,late),console.log(trace.join());
```

## prints {"mode":"minify","compress":{"defaults":false},"mangle":false,"module":false}: code

```
for(var trace=[],i=0;++i<3;);trace.push(i);for(i=0;i<3;i++);trace.push(i);for(var key in{a:1,b:2});trace.push(key);i=0;for(;++i<3;)try{trace.push("try"+i)}catch(error){}i=0;do{}while(++i<3);trace.push(i);for(i=0;i<3;i++);trace.push(i);function forever(){for(;;);}trace.push(typeof forever);function leave(){}trace.push(leave());function caught(){try{return}catch(error){var kept=1}return kept}trace.push(caught());i=0;do{var late}while(++i<3&&!late);trace.push(i,late);console.log(trace.join());
```

## prints {"mode":"copy"}: code

```
var trace = [];
var i = 0;
while (++i < 3) continue;
trace.push(i);
outer: for (i = 0; i < 3; i++) continue outer;
trace.push(i);
for (var key in { a: 1, b: 2 }) continue;
trace.push(key);
i = 0;
while (++i < 3) {
	try {
		trace.push("try" + i);
		continue;
	} catch (error) {
		continue;
	}
}
i = 0;
do {
	try {
		continue;
	} catch (error) {
		continue;
	}
} while (++i < 3);
trace.push(i);
for (i = 0; i < 3; i++)
	try {
		continue;
	} catch (error) {}
trace.push(i);
function forever() {
	do {
		try {
			continue;
		} catch (error) {
			continue;
		}
	} while (true);
}
trace.push(typeof forever);
function leave() {
	try {
		return;
	} catch (error) {
		return;
	}
}
trace.push(leave());
function caught() {
	try {
		return;
	} catch (error) {
		var kept = 1;
	}
	return kept;
}
trace.push(caught());
i = 0;
do {
	try {
		while ("" == typeof i);
	} finally {
		continue;
	}
	var late = "defined";
} while (++i < 3 && !late);
trace.push(i, late);
console.log(trace.join());

```
