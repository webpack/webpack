## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] name[15,26] ,[26,27] name[28,35] )[35,36] {[37,38] delete[40,46] name[47,54] .[54,55] name[55,62] ;[62,63] delete[65,71] name[72,79] .[79,80] name[80,87] ;[87,88] if[90,92] ([93,94] !/~[94,95] false[95,100] )[100,101] {[102,103] return[106,112] name[113,124] ([124,125] name[125,132] )[132,133] ;[133,134] }[136,137] var[139,142] name[143,150] =[151,152] name[153,160] .[160,161] name[161,168] ;[168,169] return[171,177] function[178,186] ([187,188] )[188,189] {[190,191] return[194,200] name[201,208] ;[208,209] }[211,212] ;[212,213] }[214,215] function[216,224] name[225,228] ([228,229] name[229,234] )[234,235] {[236,237] name[239,246] .[246,247] name[247,250] ([250,251] name[251,257] .[257,258] name[258,262] ([262,263] name[263,268] )[268,269] .[269,270] name[270,274] ([274,275] )[275,276] )[276,277] ;[277,278] return[280,286] name[287,292] ;[292,293] }[294,295] name[296,303] .[303,304] name[304,307] ([307,308] name[308,313] ([313,314] name[314,317] ,[317,318] {[319,320] name[321,328] :[328,329] num[330,331] ,[331,332] name[333,340] :[340,341] num[342,343] ,[343,344] name[345,352] :[352,353] num[354,355] }[356,357] )[357,358] .[358,359] name[359,366] )[366,367] ;[367,368] function[369,377] name[378,386] ([386,387] name[387,394] )[394,395] {[396,397] name[399,402] ([402,403] name[403,410] )[410,411] ;[411,412] if[414,416] ([417,418] num[418,419] )[419,420] return[421,427] num[428,429] ;[429,430] else[432,436] return[437,443] name[444,451] .[451,452] name[452,459] ;[459,460] }[461,462] name[463,470] .[470,471] name[471,474] ([474,475] name[475,483] ([483,484] {[484,485] name[486,493] :[493,494] num[495,496] }[497,498] )[498,499] )[499,500] ;[500,501] function[502,510] name[511,518] ([518,519] name[519,526] )[526,527] {[528,529] name[531,534] ([534,535] name[535,542] )[542,543] ;[543,544] if[546,548] ([549,550] num[550,551] )[551,552] {[553,554] name[557,560] ([560,561] name[561,568] )[568,569] ;[569,570] return[573,579] name[580,587] .[587,588] name[588,595] ;[595,596] }[598,599] }[600,601] name[602,609] .[609,610] name[610,613] ([613,614] name[614,621] ([621,622] {[622,623] name[624,631] :[631,632] num[633,634] }[635,636] )[636,637] )[637,638] ;[638,639] function[640,648] name[649,656] ([656,657] name[657,664] )[664,665] {[666,667] name[669,672] ([672,673] name[673,680] )[680,681] ;[681,682] if[684,686] ([687,688] num[688,689] )[689,690] return[691,697] ;[697,698] return[700,706] name[707,714] .[714,715] name[715,722] ;[722,723] }[724,725] name[726,733] .[733,734] name[734,737] ([737,738] name[738,745] ([745,746] {[746,747] name[748,755] :[755,756] num[757,758] }[759,760] )[760,761] )[761,762] ;[762,763] function[764,772] name[773,780] ([780,781] name[781,788] )[788,789] {[790,791] name[793,796] ([796,797] name[797,804] )[804,805] ;[805,806] if[808,810] ([811,812] num[812,813] )[813,814] {[815,816] var[819,822] name[823,827] =[828,829] num[830,831] ;[831,832] }[834,835] return[837,843] name[844,848] ;[848,849] }[850,851] name[852,859] .[859,860] name[860,863] ([863,864] name[864,871] ([871,872] {[872,873] name[874,881] :[881,882] num[883,884] }[885,886] )[886,887] )[887,888] ;[888,889] function[890,898] name[899,909] ([909,910] name[910,917] )[917,918] {[919,920] name[922,925] ([925,926] name[926,933] )[933,934] ;[934,935] if[937,939] ([940,941] num[941,942] )[942,943] return[944,950] num[951,952] ;[952,953] return[955,961] name[962,969] .[969,970] name[970,977] ;[977,978] }[979,980] name[981,988] .[988,989] name[989,992] ([992,993] name[993,1003] ([1003,1004] {[1004,1005] name[1006,1013] :[1013,1014] num[1015,1016] }[1017,1018] )[1018,1019] )[1019,1020] ;[1020,1021] end=1022
```

## parses: tree

```
Program[0,1022] sourceType="module"
  body[0]: FunctionDeclaration[0,215]
    id: Identifier[9,14] name="noSSR"
    params[0]: Identifier[15,26] name="initializer"
    params[1]: Identifier[28,35] name="options"
    body: BlockStatement[37,215]
      body[0]: ExpressionStatement[40,63]
        expression: UnaryExpression[40,62] prefix operator="delete"
          argument: MemberExpression[47,62]
            object: Identifier[47,54] name="options"
            property: Identifier[55,62] name="webpack"
      body[1]: ExpressionStatement[65,88]
        expression: UnaryExpression[65,87] prefix operator="delete"
          argument: MemberExpression[72,87]
            object: Identifier[72,79] name="options"
            property: Identifier[80,87] name="modules"
      body[2]: IfStatement[90,137]
        test: UnaryExpression[94,100] prefix operator="!"
          argument: Literal[95,100] value=false raw="false"
        consequent: BlockStatement[102,137]
          body: ReturnStatement[106,134]
            argument: CallExpression[113,133]
              callee: Identifier[113,124] name="initializer"
              arguments: Identifier[125,132] name="options"
      body[3]: VariableDeclaration[139,169] kind="var"
        declarations: VariableDeclarator[143,168]
          id: Identifier[143,150] name="loading"
          init: MemberExpression[153,168]
            object: Identifier[153,160] name="options"
            property: Identifier[161,168] name="loading"
      body[4]: ReturnStatement[171,213]
        argument: FunctionExpression[178,212]
          body: BlockStatement[190,212]
            body: ReturnStatement[194,209]
              argument: Identifier[201,208] name="loading"
  body[1]: FunctionDeclaration[216,295]
    id: Identifier[225,228] name="log"
    params: Identifier[229,234] name="value"
    body: BlockStatement[236,295]
      body[0]: ExpressionStatement[239,278]
        expression: CallExpression[239,277]
          callee: MemberExpression[239,250]
            object: Identifier[239,246] name="console"
            property: Identifier[247,250] name="log"
          arguments: CallExpression[251,276]
            callee: MemberExpression[251,274]
              object: CallExpression[251,269]
                callee: MemberExpression[251,262]
                  object: Identifier[251,257] name="Object"
                  property: Identifier[258,262] name="keys"
                arguments: Identifier[263,268] name="value"
              property: Identifier[270,274] name="join"
      body[1]: ReturnStatement[280,293]
        argument: Identifier[287,292] name="value"
  body[2]: ExpressionStatement[296,368]
    expression: CallExpression[296,367]
      callee: MemberExpression[296,307]
        object: Identifier[296,303] name="console"
        property: Identifier[304,307] name="log"
      arguments: MemberExpression[308,366]
        object: CallExpression[308,358]
          callee: Identifier[308,313] name="noSSR"
          arguments[0]: Identifier[314,317] name="log"
          arguments[1]: ObjectExpression[319,357]
            properties[0]: Property[321,331] kind="init"
              key: Identifier[321,328] name="webpack"
              value: Literal[330,331] value=1 raw="1"
            properties[1]: Property[333,343] kind="init"
              key: Identifier[333,340] name="modules"
              value: Literal[342,343] value=2 raw="2"
            properties[2]: Property[345,355] kind="init"
              key: Identifier[345,352] name="loading"
              value: Literal[354,355] value=3 raw="3"
        property: Identifier[359,366] name="loading"
  body[3]: FunctionDeclaration[369,462]
    id: Identifier[378,386] name="elseKept"
    params: Identifier[387,394] name="options"
    body: BlockStatement[396,462]
      body[0]: ExpressionStatement[399,412]
        expression: CallExpression[399,411]
          callee: Identifier[399,402] name="log"
          arguments: Identifier[403,410] name="options"
      body[1]: IfStatement[414,460]
        test: Literal[418,419] value=0 raw="0"
        consequent: ReturnStatement[421,430]
          argument: Literal[428,429] value=1 raw="1"
        alternate: ReturnStatement[437,460]
          argument: MemberExpression[444,459]
            object: Identifier[444,451] name="options"
            property: Identifier[452,459] name="loading"
  body[4]: ExpressionStatement[463,501]
    expression: CallExpression[463,500]
      callee: MemberExpression[463,474]
        object: Identifier[463,470] name="console"
        property: Identifier[471,474] name="log"
      arguments: CallExpression[475,499]
        callee: Identifier[475,483] name="elseKept"
        arguments: ObjectExpression[484,498]
          properties: Property[486,496] kind="init"
            key: Identifier[486,493] name="loading"
            value: Literal[495,496] value=4 raw="4"
  body[5]: FunctionDeclaration[502,601]
    id: Identifier[511,518] name="several"
    params: Identifier[519,526] name="options"
    body: BlockStatement[528,601]
      body[0]: ExpressionStatement[531,544]
        expression: CallExpression[531,543]
          callee: Identifier[531,534] name="log"
          arguments: Identifier[535,542] name="options"
      body[1]: IfStatement[546,599]
        test: Literal[550,551] value=1 raw="1"
        consequent: BlockStatement[553,599]
          body[0]: ExpressionStatement[557,570]
            expression: CallExpression[557,569]
              callee: Identifier[557,560] name="log"
              arguments: Identifier[561,568] name="options"
          body[1]: ReturnStatement[573,596]
            argument: MemberExpression[580,595]
              object: Identifier[580,587] name="options"
              property: Identifier[588,595] name="loading"
  body[6]: ExpressionStatement[602,639]
    expression: CallExpression[602,638]
      callee: MemberExpression[602,613]
        object: Identifier[602,609] name="console"
        property: Identifier[610,613] name="log"
      arguments: CallExpression[614,637]
        callee: Identifier[614,621] name="several"
        arguments: ObjectExpression[622,636]
          properties: Property[624,634] kind="init"
            key: Identifier[624,631] name="loading"
            value: Literal[633,634] value=5 raw="5"
  body[7]: FunctionDeclaration[640,725]
    id: Identifier[649,656] name="nothing"
    params: Identifier[657,664] name="options"
    body: BlockStatement[666,725]
      body[0]: ExpressionStatement[669,682]
        expression: CallExpression[669,681]
          callee: Identifier[669,672] name="log"
          arguments: Identifier[673,680] name="options"
      body[1]: IfStatement[684,698]
        test: Literal[688,689] value=1 raw="1"
        consequent: ReturnStatement[691,698]
      body[2]: ReturnStatement[700,723]
        argument: MemberExpression[707,722]
          object: Identifier[707,714] name="options"
          property: Identifier[715,722] name="loading"
  body[8]: ExpressionStatement[726,763]
    expression: CallExpression[726,762]
      callee: MemberExpression[726,737]
        object: Identifier[726,733] name="console"
        property: Identifier[734,737] name="log"
      arguments: CallExpression[738,761]
        callee: Identifier[738,745] name="nothing"
        arguments: ObjectExpression[746,760]
          properties: Property[748,758] kind="init"
            key: Identifier[748,755] name="loading"
            value: Literal[757,758] value=6 raw="6"
  body[9]: FunctionDeclaration[764,851]
    id: Identifier[773,780] name="hoisted"
    params: Identifier[781,788] name="options"
    body: BlockStatement[790,851]
      body[0]: ExpressionStatement[793,806]
        expression: CallExpression[793,805]
          callee: Identifier[793,796] name="log"
          arguments: Identifier[797,804] name="options"
      body[1]: IfStatement[808,835]
        test: Literal[812,813] value=0 raw="0"
        consequent: BlockStatement[815,835]
          body: VariableDeclaration[819,832] kind="var"
            declarations: VariableDeclarator[823,831]
              id: Identifier[823,827] name="kept"
              init: Literal[830,831] value=1 raw="1"
      body[2]: ReturnStatement[837,849]
        argument: Identifier[844,848] name="kept"
  body[10]: ExpressionStatement[852,889]
    expression: CallExpression[852,888]
      callee: MemberExpression[852,863]
        object: Identifier[852,859] name="console"
        property: Identifier[860,863] name="log"
      arguments: CallExpression[864,887]
        callee: Identifier[864,871] name="hoisted"
        arguments: ObjectExpression[872,886]
          properties: Property[874,884] kind="init"
            key: Identifier[874,881] name="loading"
            value: Literal[883,884] value=7 raw="7"
  body[11]: FunctionDeclaration[890,980]
    id: Identifier[899,909] name="branchless"
    params: Identifier[910,917] name="options"
    body: BlockStatement[919,980]
      body[0]: ExpressionStatement[922,935]
        expression: CallExpression[922,934]
          callee: Identifier[922,925] name="log"
          arguments: Identifier[926,933] name="options"
      body[1]: IfStatement[937,953]
        test: Literal[941,942] value=0 raw="0"
        consequent: ReturnStatement[944,953]
          argument: Literal[951,952] value=1 raw="1"
      body[2]: ReturnStatement[955,978]
        argument: MemberExpression[962,977]
          object: Identifier[962,969] name="options"
          property: Identifier[970,977] name="loading"
  body[12]: ExpressionStatement[981,1021]
    expression: CallExpression[981,1020]
      callee: MemberExpression[981,992]
        object: Identifier[981,988] name="console"
        property: Identifier[989,992] name="log"
      arguments: CallExpression[993,1019]
        callee: Identifier[993,1003] name="branchless"
        arguments: ObjectExpression[1004,1018]
          properties: Property[1006,1016] kind="init"
            key: Identifier[1006,1013] name="loading"
            value: Literal[1015,1016] value=8 raw="8"
```

## prints {"mode":"beautify"}: code

```
function noSSR(initializer, options) {
  delete options.webpack;
  delete options.modules;
  if (!false) {
    return initializer(options);
  }
  var loading = options.loading;
  return function () {
    return loading;
  };
}
function log(value) {
  console.log(Object.keys(value).join());
  return value;
}
console.log(noSSR(log, { webpack: 1, modules: 2, loading: 3 }).loading);
function elseKept(options) {
  log(options);
  if (0) return 1; else return options.loading;
}
console.log(elseKept({ loading: 4 }));
function several(options) {
  log(options);
  if (1) {
    log(options);
    return options.loading;
  }
}
console.log(several({ loading: 5 }));
function nothing(options) {
  log(options);
  if (1) return;
  return options.loading;
}
console.log(nothing({ loading: 6 }));
function hoisted(options) {
  log(options);
  if (0) {
    var kept = 1;
  }
  return kept;
}
console.log(hoisted({ loading: 7 }));
function branchless(options) {
  log(options);
  if (0) return 1;
  return options.loading;
}
console.log(branchless({ loading: 8 }));
```

## prints {"mode":"minify"}: code

```
function noSSR(initializer,options){delete options.webpack;delete options.modules;if(!false){return initializer(options)}var loading=options.loading;return function(){return loading}}function log(value){console.log(Object.keys(value).join());return value}console.log(noSSR(log,{webpack:1,modules:2,loading:3}).loading);function elseKept(options){log(options);if(0)return 1;else return options.loading}console.log(elseKept({loading:4}));function several(options){log(options);if(1){log(options);return options.loading}}console.log(several({loading:5}));function nothing(options){log(options);if(1)return;return options.loading}console.log(nothing({loading:6}));function hoisted(options){log(options);if(0){var kept=1}return kept}console.log(hoisted({loading:7}));function branchless(options){log(options);if(0)return 1;return options.loading}console.log(branchless({loading:8}));
```

## prints {"mode":"copy"}: code

```
function noSSR(initializer, options) {
	delete options.webpack;
	delete options.modules;
	if (!false) {
		return initializer(options);
	}
	var loading = options.loading;
	return function () {
		return loading;
	};
}
function log(value) {
	console.log(Object.keys(value).join());
	return value;
}
console.log(noSSR(log, { webpack: 1, modules: 2, loading: 3 }).loading);
function elseKept(options) {
	log(options);
	if (0) return 1;
	else return options.loading;
}
console.log(elseKept({ loading: 4 }));
function several(options) {
	log(options);
	if (1) {
		log(options);
		return options.loading;
	}
}
console.log(several({ loading: 5 }));
function nothing(options) {
	log(options);
	if (1) return;
	return options.loading;
}
console.log(nothing({ loading: 6 }));
function hoisted(options) {
	log(options);
	if (0) {
		var kept = 1;
	}
	return kept;
}
console.log(hoisted({ loading: 7 }));
function branchless(options) {
	log(options);
	if (0) return 1;
	return options.loading;
}
console.log(branchless({ loading: 8 }));

```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function noSSR(initializer,options){return delete options.webpack,delete options.modules,initializer(options)}function log(value){return console.log(Object.keys(value).join()),value}console.log(noSSR(log,{webpack:1,modules:2,loading:3}).loading);function elseKept(options){return log(options),options.loading}console.log(elseKept({loading:4}));function several(options){return log(options),log(options),options.loading}console.log(several({loading:5}));function nothing(options){log(options)}console.log(nothing({loading:6}));function hoisted(options){log(options)}console.log(hoisted({loading:7}));function branchless(options){return log(options),options.loading}console.log(branchless({loading:8}));
```
