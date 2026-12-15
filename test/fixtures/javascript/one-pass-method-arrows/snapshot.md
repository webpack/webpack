## tokenizes: tokens

```
comment[0,77|2,77|0,2]// var[78,81] name[82,83] =[84,85] num[86,87] ;[87,88] var[89,92] name[93,94] =[95,96] {[97,98] name[100,104] ([104,105] name[105,106] )[106,107] {[108,109] return[112,118] name[119,120] +/-[121,122] name[123,124] ;[124,125] }[127,128] ,[128,129] [[131,132] [[132,133] string[133,136|134,135]="k" ][136,137] ][137,138] ([138,139] name[139,140] )[140,141] {[142,143] return[146,152] [[153,154] name[154,155] ,[155,156] name[157,158] ][158,159] ;[159,160] }[162,163] ,[163,164] name[166,171] name[172,177] ([177,178] name[178,179] )[179,180] {[181,182] return[185,191] name[192,197] name[198,199] ;[199,200] }[202,203] ,[203,204] name[206,212] ([212,213] )[213,214] {[215,216] return[219,225] {[226,227] name[228,229] :[229,230] name[231,232] }[233,234] ;[234,235] }[237,238] ,[238,239] name[241,247] ([247,248] name[248,249] )[249,250] {[251,252] name[255,262] .[262,263] name[263,266] ([266,267] name[267,268] )[268,269] ;[269,270] return[273,279] name[280,281] ;[281,282] }[284,285] }[286,287] ;[287,288] name[289,296] .[296,297] name[297,300] ([300,301] name[301,302] .[302,303] name[303,307] ([307,308] num[308,309] )[309,310] ,[310,311] name[312,313] .[313,314] name[314,315] ([315,316] num[316,317] )[317,318] .[318,319] name[319,323] ([323,324] )[324,325] ,[325,326] name[327,328] .[328,329] name[329,335] ([335,336] )[336,337] .[337,338] name[338,339] ,[339,340] name[341,342] .[342,343] name[343,349] ([349,350] num[350,351] )[351,352] ,[352,353] name[354,360] .[360,361] name[361,365] ([365,366] name[366,367] )[367,368] .[368,369] name[369,373] ([373,374] )[374,375] )[375,376] ;[376,377] name[378,385] .[385,386] name[386,389] ([389,390] name[390,391] .[391,392] name[392,396] .[396,397] name[397,401] ,[401,402] name[403,404] .[404,405] name[405,409] .[409,410] name[410,416] ,[416,417] typeof[418,424] name[425,426] .[426,427] name[427,431] .[431,432] name[432,441] )[441,442] ;[442,443] name[444,445] .[445,446] name[446,451] ([451,452] num[452,453] )[453,454] .[454,455] name[455,459] ([459,460] function[460,468] ([469,470] name[470,471] )[471,472] {[473,474] name[476,483] .[483,484] name[484,487] ([487,488] name[488,489] )[489,490] ;[490,491] }[492,493] )[493,494] ;[494,495] comment[496,569|498,569|496,498]// comment[570,588|572,588|570,572]// var[589,592] name[593,594] =[595,596] {[597,598] name[600,604] ([604,605] )[605,606] {[607,608] return[611,617] this[618,622] ==/!=/===/!==[623,626] name[627,628] ;[628,629] }[631,632] ,[632,633] name[635,640] ([640,641] )[641,642] {[643,644] return[647,653] name[654,663] .[663,664] name[664,670] ;[670,671] }[673,674] ,[674,675] name[677,681] ([681,682] )[682,683] {[684,685] return[688,694] typeof[695,701] super[702,707] .[707,708] name[708,716] ;[716,717] }[719,720] ,[720,721] name[723,732] ([732,733] )[733,734] {[735,736] return[739,745] num[746,747] ;[747,748] }[750,751] ,[751,752] name[754,760] ([760,761] )[761,762] {[763,764] string[767,779|768,778]="use strict" ;[779,780] return[783,789] typeof[790,796] this[797,801] ;[801,802] }[804,805] ,[805,806] name[808,814] ([814,815] )[815,816] {[817,818] return[821,827] function[828,836] ([837,838] )[838,839] {[840,841] return[845,851] this[852,856] ;[856,857] }[860,861] ;[861,862] }[864,865] }[866,867] ;[867,868] name[869,876] .[876,877] name[877,880] ([880,881] name[881,882] .[882,883] name[883,887] ([887,888] )[888,889] ,[889,890] name[891,892] .[892,893] name[893,898] ([898,899] num[899,900] ,[900,901] num[902,903] )[903,904] ,[904,905] name[906,907] .[907,908] name[908,912] ([912,913] )[913,914] ,[914,915] name[916,917] .[917,918] name[918,924] ([924,925] )[925,926] ,[926,927] name[928,934] .[934,935] name[935,939] ([939,940] name[940,941] )[941,942] .[942,943] name[943,947] ([947,948] )[948,949] )[949,950] ;[950,951] try[952,955] {[956,957] new[959,962] name[963,964] .[964,965] name[965,969] ([969,970] )[970,971] ;[971,972] }[973,974] catch[975,980] ([981,982] name[982,987] )[987,988] {[989,990] name[992,999] .[999,1000] name[1000,1003] ([1003,1004] name[1004,1009] .[1009,1010] name[1010,1014] )[1014,1015] ;[1015,1016] }[1017,1018] end=1019
```

## parses: tree

```
Program[0,1019] sourceType="module"
  body[0]: VariableDeclaration[78,88] kind="var"
    declarations: VariableDeclarator[82,87]
      id: Identifier[82,83] name="b"
      init: Literal[86,87] value=5 raw="5"
  body[1]: VariableDeclaration[89,288] kind="var"
    declarations: VariableDeclarator[93,287]
      id: Identifier[93,94] name="o"
      init: ObjectExpression[97,287]
        properties[0]: Property[100,128] method kind="init"
          key: Identifier[100,104] name="plus"
          value: FunctionExpression[104,128]
            params: Identifier[105,106] name="a"
            body: BlockStatement[108,128]
              body: ReturnStatement[112,125]
                argument: BinaryExpression[119,124] operator="+"
                  left: Identifier[119,120] name="a"
                  right: Identifier[123,124] name="b"
        properties[1]: Property[131,163] computed method kind="init"
          key: ArrayExpression[132,137]
            elements: Literal[133,136] value="k" raw="\"k\""
          value: FunctionExpression[138,163]
            params: Identifier[139,140] name="v"
            body: BlockStatement[142,163]
              body: ReturnStatement[146,160]
                argument: ArrayExpression[153,159]
                  elements[0]: Identifier[154,155] name="v"
                  elements[1]: Identifier[157,158] name="b"
        properties[2]: Property[166,203] method kind="init"
          key: Identifier[172,177] name="later"
          value: FunctionExpression[177,203] async
            params: Identifier[178,179] name="v"
            body: BlockStatement[181,203]
              body: ReturnStatement[185,200]
                argument: AwaitExpression[192,199]
                  argument: Identifier[198,199] name="v"
        properties[3]: Property[206,238] method kind="init"
          key: Identifier[206,212] name="shaped"
          value: FunctionExpression[212,238]
            body: BlockStatement[215,238]
              body: ReturnStatement[219,235]
                argument: ObjectExpression[226,234]
                  properties: Property[228,232] kind="init"
                    key: Identifier[228,229] name="b"
                    value: Identifier[231,232] name="b"
        properties[4]: Property[241,285] method kind="init"
          key: Identifier[241,247] name="logged"
          value: FunctionExpression[247,285]
            params: Identifier[248,249] name="v"
            body: BlockStatement[251,285]
              body[0]: ExpressionStatement[255,270]
                expression: CallExpression[255,269]
                  callee: MemberExpression[255,266]
                    object: Identifier[255,262] name="console"
                    property: Identifier[263,266] name="log"
                  arguments: Identifier[267,268] name="v"
              body[1]: ReturnStatement[273,282]
                argument: Identifier[280,281] name="v"
  body[2]: ExpressionStatement[289,377]
    expression: CallExpression[289,376]
      callee: MemberExpression[289,300]
        object: Identifier[289,296] name="console"
        property: Identifier[297,300] name="log"
      arguments[0]: CallExpression[301,310]
        callee: MemberExpression[301,307]
          object: Identifier[301,302] name="o"
          property: Identifier[303,307] name="plus"
        arguments: Literal[308,309] value=1 raw="1"
      arguments[1]: CallExpression[312,325]
        callee: MemberExpression[312,323]
          object: CallExpression[312,318]
            callee: MemberExpression[312,315]
              object: Identifier[312,313] name="o"
              property: Identifier[314,315] name="k"
            arguments: Literal[316,317] value=2 raw="2"
          property: Identifier[319,323] name="join"
      arguments[2]: MemberExpression[327,339]
        object: CallExpression[327,337]
          callee: MemberExpression[327,335]
            object: Identifier[327,328] name="o"
            property: Identifier[329,335] name="shaped"
        property: Identifier[338,339] name="b"
      arguments[3]: CallExpression[341,352]
        callee: MemberExpression[341,349]
          object: Identifier[341,342] name="o"
          property: Identifier[343,349] name="logged"
        arguments: Literal[350,351] value=4 raw="4"
      arguments[4]: CallExpression[354,375]
        callee: MemberExpression[354,373]
          object: CallExpression[354,368]
            callee: MemberExpression[354,365]
              object: Identifier[354,360] name="Object"
              property: Identifier[361,365] name="keys"
            arguments: Identifier[366,367] name="o"
          property: Identifier[369,373] name="join"
  body[3]: ExpressionStatement[378,443]
    expression: CallExpression[378,442]
      callee: MemberExpression[378,389]
        object: Identifier[378,385] name="console"
        property: Identifier[386,389] name="log"
      arguments[0]: MemberExpression[390,401]
        object: MemberExpression[390,396]
          object: Identifier[390,391] name="o"
          property: Identifier[392,396] name="plus"
        property: Identifier[397,401] name="name"
      arguments[1]: MemberExpression[403,416]
        object: MemberExpression[403,409]
          object: Identifier[403,404] name="o"
          property: Identifier[405,409] name="plus"
        property: Identifier[410,416] name="length"
      arguments[2]: UnaryExpression[418,441] prefix operator="typeof"
        argument: MemberExpression[425,441]
          object: MemberExpression[425,431]
            object: Identifier[425,426] name="o"
            property: Identifier[427,431] name="plus"
          property: Identifier[432,441] name="prototype"
  body[4]: ExpressionStatement[444,495]
    expression: CallExpression[444,494]
      callee: MemberExpression[444,459]
        object: CallExpression[444,454]
          callee: MemberExpression[444,451]
            object: Identifier[444,445] name="o"
            property: Identifier[446,451] name="later"
          arguments: Literal[452,453] value=3 raw="3"
        property: Identifier[455,459] name="then"
      arguments: FunctionExpression[460,493]
        params: Identifier[470,471] name="v"
        body: BlockStatement[473,493]
          body: ExpressionStatement[476,491]
            expression: CallExpression[476,490]
              callee: MemberExpression[476,487]
                object: Identifier[476,483] name="console"
                property: Identifier[484,487] name="log"
              arguments: Identifier[488,489] name="v"
  body[5]: VariableDeclaration[589,868] kind="var"
    declarations: VariableDeclarator[593,867]
      id: Identifier[593,594] name="p"
      init: ObjectExpression[597,867]
        properties[0]: Property[600,632] method kind="init"
          key: Identifier[600,604] name="self"
          value: FunctionExpression[604,632]
            body: BlockStatement[607,632]
              body: ReturnStatement[611,629]
                argument: BinaryExpression[618,628] operator="==="
                  left: ThisExpression[618,622]
                  right: Identifier[627,628] name="p"
        properties[1]: Property[635,674] method kind="init"
          key: Identifier[635,640] name="count"
          value: FunctionExpression[640,674]
            body: BlockStatement[643,674]
              body: ReturnStatement[647,671]
                argument: MemberExpression[654,670]
                  object: Identifier[654,663] name="arguments"
                  property: Identifier[664,670] name="length"
        properties[2]: Property[677,720] method kind="init"
          key: Identifier[677,681] name="text"
          value: FunctionExpression[681,720]
            body: BlockStatement[684,720]
              body: ReturnStatement[688,717]
                argument: UnaryExpression[695,716] prefix operator="typeof"
                  argument: MemberExpression[702,716]
                    object: Super[702,707]
                    property: Identifier[708,716] name="toString"
        properties[3]: Property[723,751] method kind="init"
          key: Identifier[723,732] name="__proto__"
          value: FunctionExpression[732,751]
            body: BlockStatement[735,751]
              body: ReturnStatement[739,748]
                argument: Literal[746,747] value=1 raw="1"
        properties[4]: Property[754,805] method kind="init"
          key: Identifier[754,760] name="strict"
          value: FunctionExpression[760,805]
            body: BlockStatement[763,805]
              body[0]: ExpressionStatement[767,780] directive="use strict"
                expression: Literal[767,779] value="use strict" raw="\"use strict\""
              body[1]: ReturnStatement[783,802]
                argument: UnaryExpression[790,801] prefix operator="typeof"
                  argument: ThisExpression[797,801]
        properties[5]: Property[808,865] method kind="init"
          key: Identifier[808,814] name="nested"
          value: FunctionExpression[814,865]
            body: BlockStatement[817,865]
              body: ReturnStatement[821,862]
                argument: FunctionExpression[828,861]
                  body: BlockStatement[840,861]
                    body: ReturnStatement[845,857]
                      argument: ThisExpression[852,856]
  body[6]: ExpressionStatement[869,951]
    expression: CallExpression[869,950]
      callee: MemberExpression[869,880]
        object: Identifier[869,876] name="console"
        property: Identifier[877,880] name="log"
      arguments[0]: CallExpression[881,889]
        callee: MemberExpression[881,887]
          object: Identifier[881,882] name="p"
          property: Identifier[883,887] name="self"
      arguments[1]: CallExpression[891,904]
        callee: MemberExpression[891,898]
          object: Identifier[891,892] name="p"
          property: Identifier[893,898] name="count"
        arguments[0]: Literal[899,900] value=1 raw="1"
        arguments[1]: Literal[902,903] value=2 raw="2"
      arguments[2]: CallExpression[906,914]
        callee: MemberExpression[906,912]
          object: Identifier[906,907] name="p"
          property: Identifier[908,912] name="text"
      arguments[3]: CallExpression[916,926]
        callee: MemberExpression[916,924]
          object: Identifier[916,917] name="p"
          property: Identifier[918,924] name="strict"
      arguments[4]: CallExpression[928,949]
        callee: MemberExpression[928,947]
          object: CallExpression[928,942]
            callee: MemberExpression[928,939]
              object: Identifier[928,934] name="Object"
              property: Identifier[935,939] name="keys"
            arguments: Identifier[940,941] name="p"
          property: Identifier[943,947] name="join"
  body[7]: TryStatement[952,1018]
    block: BlockStatement[956,974]
      body: ExpressionStatement[959,972]
        expression: NewExpression[959,971]
          callee: MemberExpression[963,969]
            object: Identifier[963,964] name="o"
            property: Identifier[965,969] name="plus"
    handler: CatchClause[975,1018]
      param: Identifier[982,987] name="error"
      body: BlockStatement[989,1018]
        body: ExpressionStatement[992,1016]
          expression: CallExpression[992,1015]
            callee: MemberExpression[992,1003]
              object: Identifier[992,999] name="console"
              property: Identifier[1000,1003] name="log"
            arguments: MemberExpression[1004,1014]
              object: Identifier[1004,1009] name="error"
              property: Identifier[1010,1014] name="name"
```

## prints {"mode":"beautify"}: code

```
var b = 5;
var o =
  {
    plus(a) {
      return a + b;
    },
    [["k"]](v) {
      return [v, b];
    },
    async later(v) {
      return await v;
    },
    shaped() {
      return { b: b };
    },
    logged(v) {
      console.log(v);
      return v;
    }
  };
console.log(
  o.plus(1),
  o.k(2).join(),
  o.shaped().b,
  o.logged(4),
  Object.keys(o).join()
);
console.log(o.plus.name, o.plus.length, typeof o.plus.prototype);
o.later(3).then(
  function(v) {
    console.log(v);
  }
);
var p =
  {
    self() {
      return this === p;
    },
    count() {
      return arguments.length;
    },
    text() {
      return typeof super.toString;
    },
    __proto__() {
      return 1;
    },
    strict() {
      "use strict";
      return typeof this;
    },
    nested() {
      return function() {
        return this;
      };
    }
  };
console.log(
  p.self(),
  p.count(1, 2),
  p.text(),
  p.strict(),
  Object.keys(p).join()
);
try {
  new o.plus;
} catch (error) {
  console.log(error.name);
}
```

## prints {"mode":"minify"}: code

```
var b=5;var o={plus(a){return a+b},[["k"]](v){return[v,b]},async later(v){return await v},shaped(){return{b:b}},logged(v){console.log(v);return v}};console.log(o.plus(1),o.k(2).join(),o.shaped().b,o.logged(4),Object.keys(o).join());console.log(o.plus.name,o.plus.length,typeof o.plus.prototype);o.later(3).then(function(v){console.log(v)});var p={self(){return this===p},count(){return arguments.length},text(){return typeof super.toString},__proto__(){return 1},strict(){"use strict";return typeof this},nested(){return function(){return this}}};console.log(p.self(),p.count(1,2),p.text(),p.strict(),Object.keys(p).join());try{new o.plus}catch(error){console.log(error.name)}
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var o={plus(a){return a+5},[["k"]](v){return[v,5]},async later(v){return await v},shaped(){return{b:5}},logged(v){return console.log(v),v}};console.log(o.plus(1),o.k(2).join(),o.shaped().b,o.logged(4),Object.keys(o).join()),console.log(o.plus.name,o.plus.length,typeof o.plus.prototype),o.later(3).then(function(v){console.log(v)});var p={self(){return this===p},count(){return arguments.length},text(){return typeof super.toString},__proto__(){return 1},strict(){"use strict";return typeof this},nested(){return function(){return this}}};console.log(p.self(),p.count(1,2),p.text(),p.strict(),Object.keys(p).join());try{new o.plus}catch(error){console.log(error.name)}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var b=5,o={plus(a){return a+b},[["k"]](v){return[v,b]},async later(v){return await v},shaped(){return{b:b}},logged(v){return console.log(v),v}};console.log(o.plus(1),o.k(2).join(),o.shaped().b,o.logged(4),Object.keys(o).join()),console.log(o.plus.name,o.plus.length,typeof o.plus.prototype),o.later(3).then(function(v){console.log(v)});var p={self(){return this===p},count(){return arguments.length},text(){return typeof super.toString},__proto__(){return 1},strict(){"use strict";return typeof this},nested(){return function(){return this}}};console.log(p.self(),p.count(1,2),p.text(),p.strict(),Object.keys(p).join());try{new o.plus}catch(error){console.log(error.name)}
```

## prints {"mode":"copy"}: code

```
// An object's method returning a value after expressions prints as an arrow.
var b = 5;
var o = {
	plus(a) {
		return a + b;
	},
	[["k"]](v) {
		return [v, b];
	},
	async later(v) {
		return await v;
	},
	shaped() {
		return { b: b };
	},
	logged(v) {
		console.log(v);
		return v;
	}
};
console.log(o.plus(1), o.k(2).join(), o.shaped().b, o.logged(4), Object.keys(o).join());
console.log(o.plus.name, o.plus.length, typeof o.plus.prototype);
o.later(3).then(function (v) {
	console.log(v);
});
// Its own `this`, `arguments`, `super`, a directive or a `__proto__` key
// keeps a method.
var p = {
	self() {
		return this === p;
	},
	count() {
		return arguments.length;
	},
	text() {
		return typeof super.toString;
	},
	__proto__() {
		return 1;
	},
	strict() {
		"use strict";
		return typeof this;
	},
	nested() {
		return function () {
			return this;
		};
	}
};
console.log(p.self(), p.count(1, 2), p.text(), p.strict(), Object.keys(p).join());
try {
	new o.plus();
} catch (error) {
	console.log(error.name);
}

```
