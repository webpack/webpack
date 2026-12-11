## tokenizes: tokens

```
function[0,8] name[9,16] ([16,17] name[17,25] )[25,26] {[27,28] try[30,33] {[34,35] return[38,44] name[45,53] ([53,54] )[54,55] ;[55,56] }[58,59] catch[60,65] ([66,67] name[67,72] )[72,73] {[74,75] return[78,84] name[85,90] .[90,91] name[91,95] ;[95,96] }[98,99] }[100,101] function[102,110] name[111,117] ([117,118] name[118,119] )[119,120] {[121,122] switch[124,130] ([131,132] name[132,133] )[133,134] {[135,136] case[139,143] num[144,145] :[145,146] name[150,153] name[154,159] =[160,161] {[162,163] }[163,164] ;[164,165] break[169,174] ;[174,175] case[178,182] num[183,184] :[184,185] return[189,195] typeof[196,202] name[203,208] ;[208,209] }[211,212] }[213,214] function[215,223] name[224,235] ([235,236] name[236,237] )[237,238] {[239,240] switch[242,248] ([249,250] name[250,251] )[251,252] {[253,254] case[257,261] num[262,263] :[263,264] name[268,271] name[272,277] =[278,279] {[280,281] }[281,282] ;[282,283] case[286,290] num[291,292] :[292,293] return[297,303] typeof[304,310] name[311,316] ;[316,317] }[319,320] }[321,322] function[323,331] name[332,339] ([339,340] name[340,341] )[341,342] {[343,344] switch[346,352] ([353,354] name[354,355] )[355,356] {[357,358] case[361,365] num[366,367] :[367,368] name[372,375] name[376,381] =[382,383] {[384,385] }[385,386] ;[386,387] return[391,397] function[398,406] ([407,408] )[408,409] {[410,411] return[416,422] typeof[423,429] name[430,435] ;[435,436] }[440,441] ;[441,442] case[445,449] num[450,451] :[451,452] return[456,462] function[463,471] ([472,473] )[473,474] {[475,476] return[481,487] typeof[488,494] name[495,500] ;[500,501] }[505,506] ;[506,507] }[509,510] }[511,512] function[513,521] name[522,530] ([530,531] name[531,532] )[532,533] {[534,535] switch[537,543] ([544,545] name[545,546] )[546,547] {[548,549] case[552,556] num[557,558] :[558,559] name[563,566] name[567,572] =[573,574] [[575,576] ][576,577] ;[577,578] return[582,588] typeof[589,595] name[596,601] ;[601,602] case[605,609] num[610,611] :[611,612] return[616,622] num[623,624] ;[624,625] }[627,628] }[629,630] name[631,638] .[638,639] name[639,642] ([642,643] name[645,652] ([652,653] function[653,661] ([662,663] )[663,664] {[665,666] return[669,675] name[676,682] ([682,683] num[683,684] )[684,685] ;[685,686] }[688,689] )[689,690] ,[690,691] name[693,699] ([699,700] num[700,701] )[701,702] ,[702,703] name[705,716] ([716,717] num[717,718] )[718,719] ,[719,720] name[722,729] ([729,730] function[730,738] ([739,740] )[740,741] {[742,743] return[746,752] name[753,764] ([764,765] num[765,766] )[766,767] ;[767,768] }[770,771] )[771,772] ,[772,773] name[775,782] ([782,783] num[783,784] )[784,785] ([785,786] )[786,787] ,[787,788] name[790,797] ([797,798] function[798,806] ([807,808] )[808,809] {[810,811] return[814,820] name[821,828] ([828,829] num[829,830] )[830,831] ([831,832] )[832,833] ;[833,834] }[836,837] )[837,838] ,[838,839] name[841,849] ([849,850] num[850,851] )[851,852] ,[852,853] name[855,863] ([863,864] num[864,865] )[865,866] )[867,868] ;[868,869] end=870
```

## parses: tree

```
Program[0,870] sourceType="module"
  body[0]: FunctionDeclaration[0,101]
    id: Identifier[9,16] name="attempt"
    params: Identifier[17,25] name="callback"
    body: BlockStatement[27,101]
      body: TryStatement[30,99]
        block: BlockStatement[34,59]
          body: ReturnStatement[38,56]
            argument: CallExpression[45,55]
              callee: Identifier[45,53] name="callback"
        handler: CatchClause[60,99]
          param: Identifier[67,72] name="error"
          body: BlockStatement[74,99]
            body: ReturnStatement[78,96]
              argument: MemberExpression[85,95]
                object: Identifier[85,90] name="error"
                property: Identifier[91,95] name="name"
  body[1]: FunctionDeclaration[102,214]
    id: Identifier[111,117] name="broken"
    params: Identifier[118,119] name="n"
    body: BlockStatement[121,214]
      body: SwitchStatement[124,212]
        discriminant: Identifier[132,133] name="n"
        cases[0]: SwitchCase[139,175]
          test: Literal[144,145] value=0 raw="0"
          consequent[0]: VariableDeclaration[150,165] kind="let"
            declarations: VariableDeclarator[154,164]
              id: Identifier[154,159] name="value"
              init: ObjectExpression[162,164]
          consequent[1]: BreakStatement[169,175]
        cases[1]: SwitchCase[178,209]
          test: Literal[183,184] value=1 raw="1"
          consequent: ReturnStatement[189,209]
            argument: UnaryExpression[196,208] prefix operator="typeof"
              argument: Identifier[203,208] name="value"
  body[2]: FunctionDeclaration[215,322]
    id: Identifier[224,235] name="fallthrough"
    params: Identifier[236,237] name="n"
    body: BlockStatement[239,322]
      body: SwitchStatement[242,320]
        discriminant: Identifier[250,251] name="n"
        cases[0]: SwitchCase[257,283]
          test: Literal[262,263] value=0 raw="0"
          consequent: VariableDeclaration[268,283] kind="let"
            declarations: VariableDeclarator[272,282]
              id: Identifier[272,277] name="value"
              init: ObjectExpression[280,282]
        cases[1]: SwitchCase[286,317]
          test: Literal[291,292] value=1 raw="1"
          consequent: ReturnStatement[297,317]
            argument: UnaryExpression[304,316] prefix operator="typeof"
              argument: Identifier[311,316] name="value"
  body[3]: FunctionDeclaration[323,512]
    id: Identifier[332,339] name="closure"
    params: Identifier[340,341] name="n"
    body: BlockStatement[343,512]
      body: SwitchStatement[346,510]
        discriminant: Identifier[354,355] name="n"
        cases[0]: SwitchCase[361,442]
          test: Literal[366,367] value=0 raw="0"
          consequent[0]: VariableDeclaration[372,387] kind="let"
            declarations: VariableDeclarator[376,386]
              id: Identifier[376,381] name="value"
              init: ObjectExpression[384,386]
          consequent[1]: ReturnStatement[391,442]
            argument: FunctionExpression[398,441]
              body: BlockStatement[410,441]
                body: ReturnStatement[416,436]
                  argument: UnaryExpression[423,435] prefix operator="typeof"
                    argument: Identifier[430,435] name="value"
        cases[1]: SwitchCase[445,507]
          test: Literal[450,451] value=1 raw="1"
          consequent: ReturnStatement[456,507]
            argument: FunctionExpression[463,506]
              body: BlockStatement[475,506]
                body: ReturnStatement[481,501]
                  argument: UnaryExpression[488,500] prefix operator="typeof"
                    argument: Identifier[495,500] name="value"
  body[4]: FunctionDeclaration[513,630]
    id: Identifier[522,530] name="sameCase"
    params: Identifier[531,532] name="n"
    body: BlockStatement[534,630]
      body: SwitchStatement[537,628]
        discriminant: Identifier[545,546] name="n"
        cases[0]: SwitchCase[552,602]
          test: Literal[557,558] value=0 raw="0"
          consequent[0]: VariableDeclaration[563,578] kind="let"
            declarations: VariableDeclarator[567,577]
              id: Identifier[567,572] name="value"
              init: ArrayExpression[575,577]
          consequent[1]: ReturnStatement[582,602]
            argument: UnaryExpression[589,601] prefix operator="typeof"
              argument: Identifier[596,601] name="value"
        cases[1]: SwitchCase[605,625]
          test: Literal[610,611] value=1 raw="1"
          consequent: ReturnStatement[616,625]
            argument: Literal[623,624] value=1 raw="1"
  body[5]: ExpressionStatement[631,869]
    expression: CallExpression[631,868]
      callee: MemberExpression[631,642]
        object: Identifier[631,638] name="console"
        property: Identifier[639,642] name="log"
      arguments[0]: CallExpression[645,690]
        callee: Identifier[645,652] name="attempt"
        arguments: FunctionExpression[653,689]
          body: BlockStatement[665,689]
            body: ReturnStatement[669,686]
              argument: CallExpression[676,685]
                callee: Identifier[676,682] name="broken"
                arguments: Literal[683,684] value=1 raw="1"
      arguments[1]: CallExpression[693,702]
        callee: Identifier[693,699] name="broken"
        arguments: Literal[700,701] value=0 raw="0"
      arguments[2]: CallExpression[705,719]
        callee: Identifier[705,716] name="fallthrough"
        arguments: Literal[717,718] value=0 raw="0"
      arguments[3]: CallExpression[722,772]
        callee: Identifier[722,729] name="attempt"
        arguments: FunctionExpression[730,771]
          body: BlockStatement[742,771]
            body: ReturnStatement[746,768]
              argument: CallExpression[753,767]
                callee: Identifier[753,764] name="fallthrough"
                arguments: Literal[765,766] value=1 raw="1"
      arguments[4]: CallExpression[775,787]
        callee: CallExpression[775,785]
          callee: Identifier[775,782] name="closure"
          arguments: Literal[783,784] value=0 raw="0"
      arguments[5]: CallExpression[790,838]
        callee: Identifier[790,797] name="attempt"
        arguments: FunctionExpression[798,837]
          body: BlockStatement[810,837]
            body: ReturnStatement[814,834]
              argument: CallExpression[821,833]
                callee: CallExpression[821,831]
                  callee: Identifier[821,828] name="closure"
                  arguments: Literal[829,830] value=1 raw="1"
      arguments[6]: CallExpression[841,852]
        callee: Identifier[841,849] name="sameCase"
        arguments: Literal[850,851] value=0 raw="0"
      arguments[7]: CallExpression[855,866]
        callee: Identifier[855,863] name="sameCase"
        arguments: Literal[864,865] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function attempt(callback) {
  try {
    return callback();
  } catch (error) {
    return error.name;
  }
}
function broken(n) {
  switch (n) {
    case 0:
    let value = {};
    break;
    case 1:
    return typeof value;
  }
}
function fallthrough(n) {
  switch (n) {
    case 0:
    let value = {};
    case 1:
    return typeof value;
  }
}
function closure(n) {
  switch (n) {
    case 0:
    let value = {};
    return function() {
      return typeof value;
    };
    case 1:
    return function() {
      return typeof value;
    };
  }
}
function sameCase(n) {
  switch (n) {
    case 0:
    let value = [];
    return typeof value;
    case 1:
    return 1;
  }
}
console.log(
  attempt(
    function() {
      return broken(1);
    }
  ),
  broken(0),
  fallthrough(0),
  attempt(
    function() {
      return fallthrough(1);
    }
  ),
  closure(0)(),
  attempt(
    function() {
      return closure(1)();
    }
  ),
  sameCase(0),
  sameCase(1)
);
```

## prints {"mode":"minify"}: code

```
function attempt(callback){try{return callback()}catch(error){return error.name}}function broken(n){switch(n){case 0:let value={};break;case 1:return typeof value}}function fallthrough(n){switch(n){case 0:let value={};case 1:return typeof value}}function closure(n){switch(n){case 0:let value={};return function(){return typeof value};case 1:return function(){return typeof value}}}function sameCase(n){switch(n){case 0:let value=[];return typeof value;case 1:return 1}}console.log(attempt(function(){return broken(1)}),broken(0),fallthrough(0),attempt(function(){return fallthrough(1)}),closure(0)(),attempt(function(){return closure(1)()}),sameCase(0),sameCase(1));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function attempt(callback){try{return callback()}catch(error){return error.name}}function broken(n){switch(n){case 0:let value={};break;case 1:return typeof value}}function fallthrough(n){switch(n){case 0:let value={};case 1:return typeof value}}function closure(n){switch(n){case 0:let value={};return function(){return"object"};case 1:return function(){return typeof value}}}function sameCase(n){switch(n){case 0:let value=[];return"object";case 1:return 1}}console.log(attempt(function(){return broken(1)}),broken(0),fallthrough(0),attempt(function(){return fallthrough(1)}),closure(0)(),attempt(function(){return closure(1)()}),sameCase(0),sameCase(1));
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function attempt(e){try{return e()}catch(e){return e.name}}function broken(e){switch(e){case 0:let e={};break;case 1:return typeof e}}function fallthrough(e){switch(e){case 0:let e={};case 1:return typeof e}}function closure(e){switch(e){case 0:let e={};return function(){return"object"};case 1:return function(){return typeof e}}}function sameCase(e){switch(e){case 0:let e=[];return"object";case 1:return 1}}console.log(attempt(function(){return broken(1)}),broken(0),fallthrough(0),attempt(function(){return fallthrough(1)}),closure(0)(),attempt(function(){return closure(1)()}),sameCase(0),sameCase(1));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":{"toplevel":true}}: code

```
function e(e){try{return e()}catch(e){return e.name}}function t(e){switch(e){case 0:let e={};break;case 1:return typeof e}}function n(e){switch(e){case 0:let e={};case 1:return typeof e}}function r(e){switch(e){case 0:let e={};return function(){return"object"};case 1:return function(){return typeof e}}}function u(e){switch(e){case 0:let e=[];return"object";case 1:return 1}}console.log(e(function(){return t(1)}),t(0),n(0),e(function(){return n(1)}),r(0)(),e(function(){return r(1)()}),u(0),u(1));
```

## prints {"mode":"copy"}: code

```
function attempt(callback) {
	try {
		return callback();
	} catch (error) {
		return error.name;
	}
}
function broken(n) {
	switch (n) {
		case 0:
			let value = {};
			break;
		case 1:
			return typeof value;
	}
}
function fallthrough(n) {
	switch (n) {
		case 0:
			let value = {};
		case 1:
			return typeof value;
	}
}
function closure(n) {
	switch (n) {
		case 0:
			let value = {};
			return function () {
				return typeof value;
			};
		case 1:
			return function () {
				return typeof value;
			};
	}
}
function sameCase(n) {
	switch (n) {
		case 0:
			let value = [];
			return typeof value;
		case 1:
			return 1;
	}
}
console.log(
	attempt(function () {
		return broken(1);
	}),
	broken(0),
	fallthrough(0),
	attempt(function () {
		return fallthrough(1);
	}),
	closure(0)(),
	attempt(function () {
		return closure(1)();
	}),
	sameCase(0),
	sameCase(1)
);

```
