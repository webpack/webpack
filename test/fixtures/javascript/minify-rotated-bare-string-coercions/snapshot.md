## tokenizes: tokens

```
name[0,7] .[7,8] name[8,21] =[22,23] function[24,32] ([33,34] name[34,39] )[39,40] {[41,42] return[44,50] string[51,54|52,53]="a" +/-[55,56] ([57,58] string[58,61|59,60]="b" +/-[62,63] name[64,69] +/-[70,71] string[72,75|73,74]="c" )[75,76] ;[76,77] }[78,79] ;[79,80] function[81,89] name[90,94] ([94,95] name[95,100] )[100,101] {[102,103] try[105,108] {[109,110] name[113,120] .[120,121] name[121,124] ([124,125] name[125,132] .[132,133] name[133,146] ([146,147] name[147,152] )[152,153] )[153,154] ;[154,155] }[157,158] catch[159,164] ([165,166] name[166,171] )[171,172] {[173,174] name[177,184] .[184,185] name[185,188] ([188,189] name[189,194] .[194,195] name[195,199] )[199,200] ;[200,201] }[203,204] }[205,206] name[207,211] ([211,212] {[212,213] [[215,216] name[216,222] .[222,223] name[223,234] ][234,235] ([235,236] name[236,240] )[240,241] {[242,243] name[246,253] .[253,254] name[254,257] ([257,258] string[258,269|259,268]="primitive" ,[269,270] name[271,275] )[275,276] ;[276,277] return[280,286] string[287,290|288,289]="X" ;[290,291] }[293,294] }[295,296] )[296,297] ;[297,298] name[299,303] ([303,304] {[304,305] name[307,314] ([314,315] )[315,316] {[317,318] name[321,328] .[328,329] name[329,332] ([332,333] string[333,342|334,341]="valueOf" )[342,343] ;[343,344] return[347,353] {[354,355] }[355,356] ;[356,357] }[359,360] ,[360,361] name[363,371] ([371,372] )[372,373] {[374,375] name[378,385] .[385,386] name[386,389] ([389,390] string[390,400|391,399]="toString" )[400,401] ;[401,402] return[405,411] string[412,415|413,414]="Y" ;[415,416] }[418,419] }[420,421] )[421,422] ;[422,423] name[424,428] ([428,429] {[429,430] name[432,435] [[436,437] name[437,443] .[443,444] name[444,455] ][455,456] ([456,457] )[457,458] {[459,460] name[463,470] .[470,471] name[471,474] ([474,475] string[475,480|476,479]="get" )[480,481] ;[481,482] return[485,491] function[492,500] ([501,502] name[502,506] )[506,507] {[508,509] name[513,520] .[520,521] name[521,524] ([524,525] string[525,531|526,530]="hint" ,[531,532] name[533,537] )[537,538] ;[538,539] return[543,549] string[550,553|551,552]="Z" ;[553,554] }[557,558] ;[558,559] }[561,562] }[563,564] )[564,565] ;[565,566] name[567,571] ([571,572] {[572,573] name[575,582] ([582,583] )[583,584] {[585,586] name[589,596] .[596,597] name[597,600] ([600,601] string[601,608|602,607]="throw" )[608,609] ;[609,610] throw[613,618] name[619,624] ([624,625] string[625,631|626,630]="stop" )[631,632] ;[632,633] }[635,636] }[637,638] )[638,639] ;[639,640] name[641,645] ([645,646] name[646,652] ([652,653] string[653,660|654,659]="value" )[660,661] )[661,662] ;[662,663] name[664,668] ([668,669] num[669,671]=2n )[671,672] ;[672,673] name[674,678] ([678,679] null[679,683] )[683,684] ;[684,685] name[686,690] ([690,691] {[691,692] [[694,695] name[695,701] .[701,702] name[702,713] ][713,714] ([714,715] name[715,719] )[719,720] {[721,722] name[725,732] .[732,733] name[733,736] ([736,737] string[737,745|738,744]="symbol" ,[745,746] name[747,751] )[751,752] ;[752,753] return[756,762] name[763,769] ([769,770] string[770,778|771,777]="result" )[778,779] ;[779,780] }[782,783] }[784,785] )[785,786] ;[786,787] name[788,795] .[795,796] name[796,813] =[814,815] function[816,824] ([825,826] name[826,831] )[831,832] {[833,834] return[836,842] string[843,846|844,845]="a" +/-[847,848] ([849,850] string[850,853|851,852]="b" +/-[854,855] name[856,861] .[861,862] name[862,867] +/-[868,869] name[870,875] .[875,876] name[876,880] ([880,881] )[881,882] )[882,883] ;[883,884] }[885,886] ;[886,887] name[888,895] .[895,896] name[896,899] ([899,900] name[902,909] .[909,910] name[910,927] ([927,928] {[928,929] name[932,937] :[937,938] {[939,940] name[944,951] ([951,952] )[952,953] {[954,955] name[960,967] .[967,968] name[968,971] ([971,972] string[972,975|973,974]="x" )[975,976] ;[976,977] return[982,988] string[989,992|990,991]="X" ;[992,993] }[997,998] }[1001,1002] ,[1002,1003] name[1006,1010] ([1010,1011] )[1011,1012] {[1013,1014] name[1018,1025] .[1025,1026] name[1026,1029] ([1029,1030] string[1030,1036|1031,1035]="tail" )[1036,1037] ;[1037,1038] return[1042,1048] string[1049,1052|1050,1051]="c" ;[1052,1053] }[1056,1057] }[1059,1060] )[1060,1061] )[1062,1063] ;[1063,1064] end=1065
```

## parses: tree

```
Program[0,1065] sourceType="module"
  body[0]: ExpressionStatement[0,80]
    expression: AssignmentExpression[0,79] operator="="
      left: MemberExpression[0,21]
        object: Identifier[0,7] name="console"
        property: Identifier[8,21] name="checkRotation"
      right: FunctionExpression[24,79]
        params: Identifier[34,39] name="value"
        body: BlockStatement[41,79]
          body: ReturnStatement[44,77]
            argument: BinaryExpression[51,76] operator="+"
              left: Literal[51,54] value="a" raw="\"a\""
              right: BinaryExpression[58,75] operator="+"
                left: BinaryExpression[58,69] operator="+"
                  left: Literal[58,61] value="b" raw="\"b\""
                  right: Identifier[64,69] name="value"
                right: Literal[72,75] value="c" raw="\"c\""
  body[1]: FunctionDeclaration[81,206]
    id: Identifier[90,94] name="show"
    params: Identifier[95,100] name="value"
    body: BlockStatement[102,206]
      body: TryStatement[105,204]
        block: BlockStatement[109,158]
          body: ExpressionStatement[113,155]
            expression: CallExpression[113,154]
              callee: MemberExpression[113,124]
                object: Identifier[113,120] name="console"
                property: Identifier[121,124] name="log"
              arguments: CallExpression[125,153]
                callee: MemberExpression[125,146]
                  object: Identifier[125,132] name="console"
                  property: Identifier[133,146] name="checkRotation"
                arguments: Identifier[147,152] name="value"
        handler: CatchClause[159,204]
          param: Identifier[166,171] name="error"
          body: BlockStatement[173,204]
            body: ExpressionStatement[177,201]
              expression: CallExpression[177,200]
                callee: MemberExpression[177,188]
                  object: Identifier[177,184] name="console"
                  property: Identifier[185,188] name="log"
                arguments: MemberExpression[189,199]
                  object: Identifier[189,194] name="error"
                  property: Identifier[195,199] name="name"
  body[2]: ExpressionStatement[207,298]
    expression: CallExpression[207,297]
      callee: Identifier[207,211] name="show"
      arguments: ObjectExpression[212,296]
        properties: Property[215,294] computed method kind="init"
          key: MemberExpression[216,234]
            object: Identifier[216,222] name="Symbol"
            property: Identifier[223,234] name="toPrimitive"
          value: FunctionExpression[235,294]
            params: Identifier[236,240] name="hint"
            body: BlockStatement[242,294]
              body[0]: ExpressionStatement[246,277]
                expression: CallExpression[246,276]
                  callee: MemberExpression[246,257]
                    object: Identifier[246,253] name="console"
                    property: Identifier[254,257] name="log"
                  arguments[0]: Literal[258,269] value="primitive" raw="\"primitive\""
                  arguments[1]: Identifier[271,275] name="hint"
              body[1]: ReturnStatement[280,291]
                argument: Literal[287,290] value="X" raw="\"X\""
  body[3]: ExpressionStatement[299,423]
    expression: CallExpression[299,422]
      callee: Identifier[299,303] name="show"
      arguments: ObjectExpression[304,421]
        properties[0]: Property[307,360] method kind="init"
          key: Identifier[307,314] name="valueOf"
          value: FunctionExpression[314,360]
            body: BlockStatement[317,360]
              body[0]: ExpressionStatement[321,344]
                expression: CallExpression[321,343]
                  callee: MemberExpression[321,332]
                    object: Identifier[321,328] name="console"
                    property: Identifier[329,332] name="log"
                  arguments: Literal[333,342] value="valueOf" raw="\"valueOf\""
              body[1]: ReturnStatement[347,357]
                argument: ObjectExpression[354,356]
        properties[1]: Property[363,419] method kind="init"
          key: Identifier[363,371] name="toString"
          value: FunctionExpression[371,419]
            body: BlockStatement[374,419]
              body[0]: ExpressionStatement[378,402]
                expression: CallExpression[378,401]
                  callee: MemberExpression[378,389]
                    object: Identifier[378,385] name="console"
                    property: Identifier[386,389] name="log"
                  arguments: Literal[390,400] value="toString" raw="\"toString\""
              body[1]: ReturnStatement[405,416]
                argument: Literal[412,415] value="Y" raw="\"Y\""
  body[4]: ExpressionStatement[424,566]
    expression: CallExpression[424,565]
      callee: Identifier[424,428] name="show"
      arguments: ObjectExpression[429,564]
        properties: Property[432,562] computed kind="get"
          key: MemberExpression[437,455]
            object: Identifier[437,443] name="Symbol"
            property: Identifier[444,455] name="toPrimitive"
          value: FunctionExpression[456,562]
            body: BlockStatement[459,562]
              body[0]: ExpressionStatement[463,482]
                expression: CallExpression[463,481]
                  callee: MemberExpression[463,474]
                    object: Identifier[463,470] name="console"
                    property: Identifier[471,474] name="log"
                  arguments: Literal[475,480] value="get" raw="\"get\""
              body[1]: ReturnStatement[485,559]
                argument: FunctionExpression[492,558]
                  params: Identifier[502,506] name="hint"
                  body: BlockStatement[508,558]
                    body[0]: ExpressionStatement[513,539]
                      expression: CallExpression[513,538]
                        callee: MemberExpression[513,524]
                          object: Identifier[513,520] name="console"
                          property: Identifier[521,524] name="log"
                        arguments[0]: Literal[525,531] value="hint" raw="\"hint\""
                        arguments[1]: Identifier[533,537] name="hint"
                    body[1]: ReturnStatement[543,554]
                      argument: Literal[550,553] value="Z" raw="\"Z\""
  body[5]: ExpressionStatement[567,640]
    expression: CallExpression[567,639]
      callee: Identifier[567,571] name="show"
      arguments: ObjectExpression[572,638]
        properties: Property[575,636] method kind="init"
          key: Identifier[575,582] name="valueOf"
          value: FunctionExpression[582,636]
            body: BlockStatement[585,636]
              body[0]: ExpressionStatement[589,610]
                expression: CallExpression[589,609]
                  callee: MemberExpression[589,600]
                    object: Identifier[589,596] name="console"
                    property: Identifier[597,600] name="log"
                  arguments: Literal[601,608] value="throw" raw="\"throw\""
              body[1]: ThrowStatement[613,633]
                argument: CallExpression[619,632]
                  callee: Identifier[619,624] name="Error"
                  arguments: Literal[625,631] value="stop" raw="\"stop\""
  body[6]: ExpressionStatement[641,663]
    expression: CallExpression[641,662]
      callee: Identifier[641,645] name="show"
      arguments: CallExpression[646,661]
        callee: Identifier[646,652] name="Symbol"
        arguments: Literal[653,660] value="value" raw="\"value\""
  body[7]: ExpressionStatement[664,673]
    expression: CallExpression[664,672]
      callee: Identifier[664,668] name="show"
      arguments: Literal[669,671] value=2n raw="2n"
  body[8]: ExpressionStatement[674,685]
    expression: CallExpression[674,684]
      callee: Identifier[674,678] name="show"
      arguments: Literal[679,683] raw="null"
  body[9]: ExpressionStatement[686,787]
    expression: CallExpression[686,786]
      callee: Identifier[686,690] name="show"
      arguments: ObjectExpression[691,785]
        properties: Property[694,783] computed method kind="init"
          key: MemberExpression[695,713]
            object: Identifier[695,701] name="Symbol"
            property: Identifier[702,713] name="toPrimitive"
          value: FunctionExpression[714,783]
            params: Identifier[715,719] name="hint"
            body: BlockStatement[721,783]
              body[0]: ExpressionStatement[725,753]
                expression: CallExpression[725,752]
                  callee: MemberExpression[725,736]
                    object: Identifier[725,732] name="console"
                    property: Identifier[733,736] name="log"
                  arguments[0]: Literal[737,745] value="symbol" raw="\"symbol\""
                  arguments[1]: Identifier[747,751] name="hint"
              body[1]: ReturnStatement[756,780]
                argument: CallExpression[763,779]
                  callee: Identifier[763,769] name="Symbol"
                  arguments: Literal[770,778] value="result" raw="\"result\""
  body[10]: ExpressionStatement[788,887]
    expression: AssignmentExpression[788,886] operator="="
      left: MemberExpression[788,813]
        object: Identifier[788,795] name="console"
        property: Identifier[796,813] name="checkRotationTail"
      right: FunctionExpression[816,886]
        params: Identifier[826,831] name="input"
        body: BlockStatement[833,886]
          body: ReturnStatement[836,884]
            argument: BinaryExpression[843,883] operator="+"
              left: Literal[843,846] value="a" raw="\"a\""
              right: BinaryExpression[850,882] operator="+"
                left: BinaryExpression[850,867] operator="+"
                  left: Literal[850,853] value="b" raw="\"b\""
                  right: MemberExpression[856,867]
                    object: Identifier[856,861] name="input"
                    property: Identifier[862,867] name="value"
                right: CallExpression[870,882]
                  callee: MemberExpression[870,880]
                    object: Identifier[870,875] name="input"
                    property: Identifier[876,880] name="read"
  body[11]: ExpressionStatement[888,1064]
    expression: CallExpression[888,1063]
      callee: MemberExpression[888,899]
        object: Identifier[888,895] name="console"
        property: Identifier[896,899] name="log"
      arguments: CallExpression[902,1061]
        callee: MemberExpression[902,927]
          object: Identifier[902,909] name="console"
          property: Identifier[910,927] name="checkRotationTail"
        arguments: ObjectExpression[928,1060]
          properties[0]: Property[932,1002] kind="init"
            key: Identifier[932,937] name="value"
            value: ObjectExpression[939,1002]
              properties: Property[944,998] method kind="init"
                key: Identifier[944,951] name="valueOf"
                value: FunctionExpression[951,998]
                  body: BlockStatement[954,998]
                    body[0]: ExpressionStatement[960,977]
                      expression: CallExpression[960,976]
                        callee: MemberExpression[960,971]
                          object: Identifier[960,967] name="console"
                          property: Identifier[968,971] name="log"
                        arguments: Literal[972,975] value="x" raw="\"x\""
                    body[1]: ReturnStatement[982,993]
                      argument: Literal[989,992] value="X" raw="\"X\""
          properties[1]: Property[1006,1057] method kind="init"
            key: Identifier[1006,1010] name="read"
            value: FunctionExpression[1010,1057]
              body: BlockStatement[1013,1057]
                body[0]: ExpressionStatement[1018,1038]
                  expression: CallExpression[1018,1037]
                    callee: MemberExpression[1018,1029]
                      object: Identifier[1018,1025] name="console"
                      property: Identifier[1026,1029] name="log"
                    arguments: Literal[1030,1036] value="tail" raw="\"tail\""
                body[1]: ReturnStatement[1042,1053]
                  argument: Literal[1049,1052] value="c" raw="\"c\""
```

## prints {"mode":"beautify"}: code

```
console.checkRotation = function (value) {
  return "a" + ("b" + value + "c");
};
function show(value) {
  try {
    console.log(console.checkRotation(value));
  } catch (error) {
    console.log(error.name);
  }
}
show({
  [Symbol.toPrimitive](hint) {
    console.log("primitive", hint);
    return "X";
  },
});
show({
  valueOf() {
    console.log("valueOf");
    return {};
  },
  toString() {
    console.log("toString");
    return "Y";
  },
});
show({
  get [Symbol.toPrimitive]() {
    console.log("get");
    return function (hint) {
      console.log("hint", hint);
      return "Z";
    };
  },
});
show({
  valueOf() {
    console.log("throw");
    throw Error("stop");
  },
});
show(Symbol("value"));
show(2n);
show(null);
show({
  [Symbol.toPrimitive](hint) {
    console.log("symbol", hint);
    return Symbol("result");
  },
});
console.checkRotationTail = function (input) {
  return "a" + ("b" + input.value + input.read());
};
console.log(
  console.checkRotationTail({
    value: {
      valueOf() {
        console.log("x");
        return "X";
      },
    },
    read() {
      console.log("tail");
      return "c";
    },
  })
);
```

## prints {"mode":"minify"}: code

```
console.checkRotation=function(value){return"a"+("b"+value+"c")};function show(value){try{console.log(console.checkRotation(value))}catch(error){console.log(error.name)}}show({[Symbol.toPrimitive](hint){console.log("primitive",hint);return"X"}});show({valueOf(){console.log("valueOf");return{}},toString(){console.log("toString");return"Y"}});show({get[Symbol.toPrimitive](){console.log("get");return function(hint){console.log("hint",hint);return"Z"}}});show({valueOf(){console.log("throw");throw Error("stop")}});show(Symbol("value"));show(2n);show(null);show({[Symbol.toPrimitive](hint){console.log("symbol",hint);return Symbol("result")}});console.checkRotationTail=function(input){return"a"+("b"+input.value+input.read())};console.log(console.checkRotationTail({value:{valueOf(){console.log("x");return"X"}},read(){console.log("tail");return"c"}}));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"sourceType":"script","module":false}: code

```
console.checkRotation=function(value){return"ab"+value+"c"};function show(value){try{console.log(console.checkRotation(value))}catch(error){console.log(error.name)}}show({[Symbol.toPrimitive]:hint=>(console.log("primitive",hint),"X")}),show({valueOf(){return console.log("valueOf"),{}},toString(){return console.log("toString"),"Y"}}),show({get[Symbol.toPrimitive](){return console.log("get"),function(hint){return console.log("hint",hint),"Z"}}}),show({valueOf(){console.log("throw");throw Error("stop")}}),show(Symbol("value")),show(2n),show(null),show({[Symbol.toPrimitive]:hint=>(console.log("symbol",hint),Symbol("result"))}),console.checkRotationTail=function(input){return"ab"+input.value+input.read()},console.log(console.checkRotationTail({value:{valueOf:()=>(console.log("x"),"X")},read(){return console.log("tail"),"c"}}));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":true,"sourceType":"module","module":true}: code

```
console.checkRotation=function(o){return"ab"+o+"c"};function o(o){try{console.log(console.checkRotation(o))}catch(o){console.log(o.name)}}o({[Symbol.toPrimitive]:o=>(console.log("primitive",o),"X")}),o({valueOf(){return console.log("valueOf"),{}},toString(){return console.log("toString"),"Y"}}),o({get[Symbol.toPrimitive](){return console.log("get"),function(o){return console.log("hint",o),"Z"}}}),o({valueOf(){console.log("throw");throw Error("stop")}}),o(Symbol("value")),o(2n),o(null),o({[Symbol.toPrimitive]:o=>(console.log("symbol",o),Symbol("result"))}),console.checkRotationTail=function(o){return"ab"+o.value+o.read()},console.log(console.checkRotationTail({value:{valueOf:()=>(console.log("x"),"X")},read(){return console.log("tail"),"c"}}));
```

## prints {"mode":"minify","compress":{"toplevel":true},"sourceType":"script","module":false,"mangle":true}: code

```
console.checkRotation=function(o){return"ab"+o+"c"};function show(o){try{console.log(console.checkRotation(o))}catch(o){console.log(o.name)}}show({[Symbol.toPrimitive]:o=>(console.log("primitive",o),"X")}),show({valueOf(){return console.log("valueOf"),{}},toString(){return console.log("toString"),"Y"}}),show({get[Symbol.toPrimitive](){return console.log("get"),function(o){return console.log("hint",o),"Z"}}}),show({valueOf(){console.log("throw");throw Error("stop")}}),show(Symbol("value")),show(2n),show(null),show({[Symbol.toPrimitive]:o=>(console.log("symbol",o),Symbol("result"))}),console.checkRotationTail=function(o){return"ab"+o.value+o.read()},console.log(console.checkRotationTail({value:{valueOf:()=>(console.log("x"),"X")},read(){return console.log("tail"),"c"}}));
```

## prints {"mode":"minify","compress":false,"sourceType":"script","module":false,"mangle":true}: code

```
console.checkRotation=function(o){return"a"+("b"+o+"c")};function show(o){try{console.log(console.checkRotation(o))}catch(o){console.log(o.name)}}show({[Symbol.toPrimitive](o){console.log("primitive",o);return"X"}});show({valueOf(){console.log("valueOf");return{}},toString(){console.log("toString");return"Y"}});show({get[Symbol.toPrimitive](){console.log("get");return function(o){console.log("hint",o);return"Z"}}});show({valueOf(){console.log("throw");throw Error("stop")}});show(Symbol("value"));show(2n);show(null);show({[Symbol.toPrimitive](o){console.log("symbol",o);return Symbol("result")}});console.checkRotationTail=function(o){return"a"+("b"+o.value+o.read())};console.log(console.checkRotationTail({value:{valueOf(){console.log("x");return"X"}},read(){console.log("tail");return"c"}}));
```

## prints {"mode":"minify","compress":false,"sourceType":"module","module":true,"mangle":true}: code

```
console.checkRotation=function(o){return"a"+("b"+o+"c")};function o(o){try{console.log(console.checkRotation(o))}catch(o){console.log(o.name)}}o({[Symbol.toPrimitive](o){console.log("primitive",o);return"X"}});o({valueOf(){console.log("valueOf");return{}},toString(){console.log("toString");return"Y"}});o({get[Symbol.toPrimitive](){console.log("get");return function(o){console.log("hint",o);return"Z"}}});o({valueOf(){console.log("throw");throw Error("stop")}});o(Symbol("value"));o(2n);o(null);o({[Symbol.toPrimitive](o){console.log("symbol",o);return Symbol("result")}});console.checkRotationTail=function(o){return"a"+("b"+o.value+o.read())};console.log(console.checkRotationTail({value:{valueOf(){console.log("x");return"X"}},read(){console.log("tail");return"c"}}));
```

## prints {"mode":"copy"}: code

```
console.checkRotation = function (value) {
	return "a" + ("b" + value + "c");
};
function show(value) {
	try {
		console.log(console.checkRotation(value));
	} catch (error) {
		console.log(error.name);
	}
}
show({
	[Symbol.toPrimitive](hint) {
		console.log("primitive", hint);
		return "X";
	}
});
show({
	valueOf() {
		console.log("valueOf");
		return {};
	},
	toString() {
		console.log("toString");
		return "Y";
	}
});
show({
	get [Symbol.toPrimitive]() {
		console.log("get");
		return function (hint) {
			console.log("hint", hint);
			return "Z";
		};
	}
});
show({
	valueOf() {
		console.log("throw");
		throw Error("stop");
	}
});
show(Symbol("value"));
show(2n);
show(null);
show({
	[Symbol.toPrimitive](hint) {
		console.log("symbol", hint);
		return Symbol("result");
	}
});
console.checkRotationTail = function (input) {
	return "a" + ("b" + input.value + input.read());
};
console.log(
	console.checkRotationTail({
		value: {
			valueOf() {
				console.log("x");
				return "X";
			}
		},
		read() {
			console.log("tail");
			return "c";
		}
	})
);

```
