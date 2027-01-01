## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,18] )[18,19] {[20,21] return[23,29] function[30,38] ([39,40] name[40,45] )[45,46] {[47,48] name[51,58] .[58,59] name[59,62] ([62,63] name[63,67] ,[67,68] name[69,74] )[74,75] ;[75,76] return[79,85] function[86,94] ([95,96] name[96,100] )[100,101] {[102,103] name[107,114] .[114,115] name[115,118] ([118,119] name[119,123] ,[123,124] name[125,130] ,[130,131] name[132,136] )[136,137] ;[137,138] return[142,148] name[149,153] ;[153,154] }[157,158] ;[158,159] }[161,162] ;[162,163] }[164,165] function[166,174] name[175,180] ([180,181] name[181,188] )[188,189] {[190,191] var[193,196] name[197,202] =[203,204] name[205,212] ([212,213] num[213,214] )[214,215] ;[215,216] comment[218,279|220,277|218,220]/* var[281,284] name[285,291] =[292,293] name[294,299] ([299,300] num[300,301] )[301,302] ,[302,303] name[304,310] =[311,312] name[313,318] ([318,319] num[319,320] )[320,321] ;[321,322] var[324,327] name[328,333] =[334,335] name[336,341] ([341,342] num[342,343] )[343,344] ;[344,345] return[347,353] [[354,355] name[355,361] ,[361,362] name[363,369] ,[369,370] name[371,376] ,[376,377] name[378,383] ][383,384] ;[384,385] }[386,387] name[388,395] .[395,396] name[396,399] ([399,400] name[400,405] ([405,406] name[406,410] ([410,411] string[411,418|412,417]="joins" )[418,419] )[419,420] )[420,421] ;[421,422] function[423,431] name[432,442] ([442,443] name[443,450] )[450,451] {[452,453] var[455,458] name[459,464] =[465,466] name[467,474] ([474,475] num[475,476] )[476,477] ;[477,478] comment[480,541|482,539|480,482]/* var[543,546] name[547,553] =[554,555] name[556,561] ([561,562] num[562,563] )[563,564] ,[564,565] name[566,572] =[573,574] name[575,580] ([580,581] num[581,582] )[582,583] ;[583,584] return[586,592] [[593,594] name[594,600] ,[600,601] name[602,608] ][608,609] ;[609,610] }[611,612] name[613,620] .[620,621] name[621,624] ([624,625] name[625,635] ([635,636] name[636,640] ([640,641] string[641,653|642,652]="opensApart" )[653,654] )[654,655] )[655,656] ;[656,657] function[658,666] name[667,675] ([675,676] name[676,683] )[683,684] {[685,686] var[688,691] name[692,697] =[698,699] name[700,707] ([707,708] num[708,709] )[709,710] ;[710,711] comment[713,774|715,772|713,715]/* var[776,779] name[780,786] =[787,788] new[789,792] name[793,798] ([798,799] num[799,800] )[800,801] ,[801,802] [[803,804] name[804,810] ][810,811] =[812,813] [[814,815] name[815,820] ([820,821] num[821,822] )[822,823] ][823,824] ;[824,825] return[827,833] [[834,835] name[835,841] ,[841,842] name[843,849] ][849,850] ;[850,851] }[852,853] name[854,861] .[861,862] name[862,865] ([865,866] name[866,874] ([874,875] name[875,879] ([879,880] string[880,890|881,889]="opensNew" )[890,891] )[891,892] )[892,893] ;[893,894] function[895,903] name[904,908] ([908,909] name[909,916] )[916,917] {[918,919] name[921,924] name[925,930] =[931,932] name[933,940] ([940,941] num[941,942] )[942,943] ;[943,944] comment[946,1007|948,1005|946,948]/* name[1009,1012] name[1013,1019] =[1020,1021] name[1022,1027] ([1027,1028] num[1028,1029] )[1029,1030] ,[1030,1031] name[1032,1038] =[1039,1040] name[1041,1046] ([1046,1047] num[1047,1048] )[1048,1049] ;[1049,1050] return[1052,1058] [[1059,1060] name[1060,1066] ,[1066,1067] name[1068,1074] ][1074,1075] ;[1075,1076] }[1077,1078] name[1079,1086] .[1086,1087] name[1087,1090] ([1090,1091] name[1091,1095] ([1095,1096] name[1096,1100] ([1100,1101] string[1101,1107|1102,1106]="lets" )[1107,1108] )[1108,1109] )[1109,1110] ;[1110,1111] end=1112
```

## parses: tree

```
Program[0,1112] sourceType="module"
  body[0]: FunctionDeclaration[0,165]
    id: Identifier[9,13] name="make"
    params: Identifier[14,18] name="name"
    body: BlockStatement[20,165]
      body: ReturnStatement[23,163]
        argument: FunctionExpression[30,162]
          params: Identifier[40,45] name="value"
          body: BlockStatement[47,162]
            body[0]: ExpressionStatement[51,76]
              expression: CallExpression[51,75]
                callee: MemberExpression[51,62]
                  object: Identifier[51,58] name="console"
                  property: Identifier[59,62] name="log"
                arguments[0]: Identifier[63,67] name="name"
                arguments[1]: Identifier[69,74] name="value"
            body[1]: ReturnStatement[79,159]
              argument: FunctionExpression[86,158]
                params: Identifier[96,100] name="next"
                body: BlockStatement[102,158]
                  body[0]: ExpressionStatement[107,138]
                    expression: CallExpression[107,137]
                      callee: MemberExpression[107,118]
                        object: Identifier[107,114] name="console"
                        property: Identifier[115,118] name="log"
                      arguments[0]: Identifier[119,123] name="name"
                      arguments[1]: Identifier[125,130] name="value"
                      arguments[2]: Identifier[132,136] name="next"
                  body[1]: ReturnStatement[142,154]
                    argument: Identifier[149,153] name="next"
  body[1]: FunctionDeclaration[166,387]
    id: Identifier[175,180] name="joins"
    params: Identifier[181,188] name="require"
    body: BlockStatement[190,387]
      body[0]: VariableDeclaration[193,216] kind="var"
        declarations: VariableDeclarator[197,215]
          id: Identifier[197,202] name="first"
          init: CallExpression[205,215]
            callee: Identifier[205,212] name="require"
            arguments: Literal[213,214] value=1 raw="1"
      body[1]: VariableDeclaration[281,322] kind="var"
        declarations[0]: VariableDeclarator[285,302]
          id: Identifier[285,291] name="second"
          init: CallExpression[294,302]
            callee: Identifier[294,299] name="first"
            arguments: Literal[300,301] value=2 raw="2"
        declarations[1]: VariableDeclarator[304,321]
          id: Identifier[304,310] name="unread"
          init: CallExpression[313,321]
            callee: Identifier[313,318] name="first"
            arguments: Literal[319,320] value=3 raw="3"
      body[2]: VariableDeclaration[324,345] kind="var"
        declarations: VariableDeclarator[328,344]
          id: Identifier[328,333] name="third"
          init: CallExpression[336,344]
            callee: Identifier[336,341] name="first"
            arguments: Literal[342,343] value=4 raw="4"
      body[3]: ReturnStatement[347,385]
        argument: ArrayExpression[354,384]
          elements[0]: Identifier[355,361] name="second"
          elements[1]: Identifier[363,369] name="second"
          elements[2]: Identifier[371,376] name="third"
          elements[3]: Identifier[378,383] name="third"
  body[2]: ExpressionStatement[388,422]
    expression: CallExpression[388,421]
      callee: MemberExpression[388,399]
        object: Identifier[388,395] name="console"
        property: Identifier[396,399] name="log"
      arguments: CallExpression[400,420]
        callee: Identifier[400,405] name="joins"
        arguments: CallExpression[406,419]
          callee: Identifier[406,410] name="make"
          arguments: Literal[411,418] value="joins" raw="\"joins\""
  body[3]: FunctionDeclaration[423,612]
    id: Identifier[432,442] name="opensApart"
    params: Identifier[443,450] name="require"
    body: BlockStatement[452,612]
      body[0]: VariableDeclaration[455,478] kind="var"
        declarations: VariableDeclarator[459,477]
          id: Identifier[459,464] name="first"
          init: CallExpression[467,477]
            callee: Identifier[467,474] name="require"
            arguments: Literal[475,476] value=1 raw="1"
      body[1]: VariableDeclaration[543,584] kind="var"
        declarations[0]: VariableDeclarator[547,564]
          id: Identifier[547,553] name="unread"
          init: CallExpression[556,564]
            callee: Identifier[556,561] name="first"
            arguments: Literal[562,563] value=2 raw="2"
        declarations[1]: VariableDeclarator[566,583]
          id: Identifier[566,572] name="second"
          init: CallExpression[575,583]
            callee: Identifier[575,580] name="first"
            arguments: Literal[581,582] value=3 raw="3"
      body[2]: ReturnStatement[586,610]
        argument: ArrayExpression[593,609]
          elements[0]: Identifier[594,600] name="second"
          elements[1]: Identifier[602,608] name="second"
  body[4]: ExpressionStatement[613,657]
    expression: CallExpression[613,656]
      callee: MemberExpression[613,624]
        object: Identifier[613,620] name="console"
        property: Identifier[621,624] name="log"
      arguments: CallExpression[625,655]
        callee: Identifier[625,635] name="opensApart"
        arguments: CallExpression[636,654]
          callee: Identifier[636,640] name="make"
          arguments: Literal[641,653] value="opensApart" raw="\"opensApart\""
  body[5]: FunctionDeclaration[658,853]
    id: Identifier[667,675] name="opensNew"
    params: Identifier[676,683] name="require"
    body: BlockStatement[685,853]
      body[0]: VariableDeclaration[688,711] kind="var"
        declarations: VariableDeclarator[692,710]
          id: Identifier[692,697] name="first"
          init: CallExpression[700,710]
            callee: Identifier[700,707] name="require"
            arguments: Literal[708,709] value=1 raw="1"
      body[1]: VariableDeclaration[776,825] kind="var"
        declarations[0]: VariableDeclarator[780,801]
          id: Identifier[780,786] name="unread"
          init: NewExpression[789,801]
            callee: Identifier[793,798] name="first"
            arguments: Literal[799,800] value=2 raw="2"
        declarations[1]: VariableDeclarator[803,824]
          id: ArrayPattern[803,811]
            elements: Identifier[804,810] name="second"
          init: ArrayExpression[814,824]
            elements: CallExpression[815,823]
              callee: Identifier[815,820] name="first"
              arguments: Literal[821,822] value=3 raw="3"
      body[2]: ReturnStatement[827,851]
        argument: ArrayExpression[834,850]
          elements[0]: Identifier[835,841] name="second"
          elements[1]: Identifier[843,849] name="second"
  body[6]: ExpressionStatement[854,894]
    expression: CallExpression[854,893]
      callee: MemberExpression[854,865]
        object: Identifier[854,861] name="console"
        property: Identifier[862,865] name="log"
      arguments: CallExpression[866,892]
        callee: Identifier[866,874] name="opensNew"
        arguments: CallExpression[875,891]
          callee: Identifier[875,879] name="make"
          arguments: Literal[880,890] value="opensNew" raw="\"opensNew\""
  body[7]: FunctionDeclaration[895,1078]
    id: Identifier[904,908] name="lets"
    params: Identifier[909,916] name="require"
    body: BlockStatement[918,1078]
      body[0]: VariableDeclaration[921,944] kind="let"
        declarations: VariableDeclarator[925,943]
          id: Identifier[925,930] name="first"
          init: CallExpression[933,943]
            callee: Identifier[933,940] name="require"
            arguments: Literal[941,942] value=1 raw="1"
      body[1]: VariableDeclaration[1009,1050] kind="let"
        declarations[0]: VariableDeclarator[1013,1030]
          id: Identifier[1013,1019] name="second"
          init: CallExpression[1022,1030]
            callee: Identifier[1022,1027] name="first"
            arguments: Literal[1028,1029] value=2 raw="2"
        declarations[1]: VariableDeclarator[1032,1049]
          id: Identifier[1032,1038] name="unread"
          init: CallExpression[1041,1049]
            callee: Identifier[1041,1046] name="first"
            arguments: Literal[1047,1048] value=3 raw="3"
      body[2]: ReturnStatement[1052,1076]
        argument: ArrayExpression[1059,1075]
          elements[0]: Identifier[1060,1066] name="second"
          elements[1]: Identifier[1068,1074] name="second"
  body[8]: ExpressionStatement[1079,1111]
    expression: CallExpression[1079,1110]
      callee: MemberExpression[1079,1090]
        object: Identifier[1079,1086] name="console"
        property: Identifier[1087,1090] name="log"
      arguments: CallExpression[1091,1109]
        callee: Identifier[1091,1095] name="lets"
        arguments: CallExpression[1096,1108]
          callee: Identifier[1096,1100] name="make"
          arguments: Literal[1101,1107] value="lets" raw="\"lets\""
```

## prints {"mode":"beautify"}: code

```
function make(name) {
  return function (value) {
    console.log(name, value);
    return function (next) {
      console.log(name, value, next);
      return next;
    };
  };
}
function joins(require) {
  var first = require(1);
  var second = first(2), unread = first(3);
  var third = first(4);
  return [second, second, third, third];
}
console.log(joins(make("joins")));
function opensApart(require) {
  var first = require(1);
  var unread = first(2), second = first(3);
  return [second, second];
}
console.log(opensApart(make("opensApart")));
function opensNew(require) {
  var first = require(1);
  var unread = new first(2), [second] = [first(3)];
  return [second, second];
}
console.log(opensNew(make("opensNew")));
function lets(require) {
  let first = require(1);
  let second = first(2), unread = first(3);
  return [second, second];
}
console.log(lets(make("lets")));
```

## prints {"mode":"minify"}: code

```
function make(name){return function(value){console.log(name,value);return function(next){console.log(name,value,next);return next}}}function joins(require){var first=require(1);var second=first(2),unread=first(3);var third=first(4);return[second,second,third,third]}console.log(joins(make("joins")));function opensApart(require){var first=require(1);var unread=first(2),second=first(3);return[second,second]}console.log(opensApart(make("opensApart")));function opensNew(require){var first=require(1);var unread=new first(2),[second]=[first(3)];return[second,second]}console.log(opensNew(make("opensNew")));function lets(require){let first=require(1);let second=first(2),unread=first(3);return[second,second]}console.log(lets(make("lets")));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function make(name){return function(value){return console.log(name,value),function(next){return console.log(name,value,next),next}}}function joins(require){var first=require(1),second=first(2),third=(first(3),first(4));return[second,second,third,third]}function opensApart(require){var first=require(1);first(2);var second=first(3);return[second,second]}function opensNew(require){var first=require(1);new first(2);var[second]=[first(3)];return[second,second]}function lets(require){let first=require(1),second=first(2);return first(3),[second,second]}console.log(joins(make("joins")));console.log(opensApart(make("opensApart")));console.log(opensNew(make("opensNew")));console.log(lets(make("lets")));
```

## prints {"mode":"copy"}: code

```
function make(name) {
	return function (value) {
		console.log(name, value);
		return function (next) {
			console.log(name, value, next);
			return next;
		};
	};
}
function joins(require) {
	var first = require(1);
	/* a comment keeps the declarations apart until they print */
	var second = first(2), unread = first(3);
	var third = first(4);
	return [second, second, third, third];
}
console.log(joins(make("joins")));
function opensApart(require) {
	var first = require(1);
	/* a comment keeps the declarations apart until they print */
	var unread = first(2), second = first(3);
	return [second, second];
}
console.log(opensApart(make("opensApart")));
function opensNew(require) {
	var first = require(1);
	/* a comment keeps the declarations apart until they print */
	var unread = new first(2), [second] = [first(3)];
	return [second, second];
}
console.log(opensNew(make("opensNew")));
function lets(require) {
	let first = require(1);
	/* a comment keeps the declarations apart until they print */
	let second = first(2), unread = first(3);
	return [second, second];
}
console.log(lets(make("lets")));

```
