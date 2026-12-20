## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] function[16,24] name[25,32] ([32,33] name[33,40] )[40,41] {[42,43] var[46,49] name[50,57] =[58,59] name[60,67] .[67,68] name[68,74] ,[74,75] name[79,85] =[86,87] name[88,95] ==/!=/===/!==[96,99] void[100,104] num[105,106] ?[107,108] false[109,114] :[115,116] name[117,124] ,[124,125] name[129,133] =[134,135] [[136,137] name[137,144] .[144,145] name[145,149] ][149,150] ;[150,151] if[154,156] ([157,158] name[158,164] )[164,165] return[166,172] {[173,174] name[175,182] :[182,183] name[184,188] }[189,190] ;[190,191] return[194,200] {[201,202] name[203,212] :[212,213] name[214,218] }[219,220] ;[220,221] }[223,224] function[226,234] name[235,239] ([239,240] name[240,246] ,[246,247] name[248,256] )[256,257] {[258,259] var[262,265] name[266,272] =[273,274] ([275,276] function[276,284] ([285,286] )[286,287] {[288,289] if[293,295] ([296,297] name[297,303] .[303,304] name[304,307] )[307,308] return[309,315] name[316,322] .[322,323] name[323,328] ;[328,329] return[333,339] name[340,348] ;[348,349] }[352,353] )[353,354] ([354,355] )[355,356] ;[356,357] var[360,363] name[364,371] ;[371,372] name[375,382] =[383,384] ([385,386] function[386,394] ([395,396] )[396,397] {[398,399] if[403,405] ([406,407] name[407,413] .[413,414] name[414,417] )[417,418] return[419,425] name[426,432] .[432,433] name[433,438] ;[438,439] return[443,449] name[450,458] ;[458,459] }[462,463] )[463,464] ([464,465] )[465,466] ;[466,467] name[470,477] .[477,478] name[478,481] ([481,482] name[482,489] *[490,491] num[492,493] )[493,494] ;[494,495] return[498,504] name[505,511] +/-[512,513] num[514,515] ;[515,516] }[518,519] function[521,529] name[530,536] ([536,537] name[537,543] ,[543,544] name[545,553] )[553,554] {[555,556] return[559,565] ([566,567] function[567,575] ([576,577] )[577,578] {[579,580] if[584,586] ([587,588] name[588,594] .[594,595] name[595,598] )[598,599] return[600,606] name[607,613] .[613,614] name[614,619] ;[619,620] return[624,630] name[631,639] ;[639,640] }[643,644] )[644,645] ([645,646] )[646,647] ;[647,648] }[650,651] name[653,660] .[660,661] name[661,664] ([664,665] name[668,675] ([675,676] {[676,677] name[678,682] :[682,683] string[684,687|685,686]="a" }[688,689] )[689,690] ,[690,691] name[694,701] ([701,702] {[702,703] name[704,708] :[708,709] string[710,713|711,712]="b" ,[713,714] name[715,721] :[721,722] true[723,727] }[728,729] )[729,730] ,[730,731] name[734,738] ([738,739] {[739,740] name[741,744] :[744,745] num[746,747] ,[747,748] name[749,754] :[754,755] num[756,757] }[758,759] ,[759,760] num[761,762] )[762,763] ,[763,764] name[767,771] ([771,772] {[772,773] }[773,774] ,[774,775] num[776,777] )[777,778] ,[778,779] name[782,788] ([788,789] {[789,790] }[790,791] ,[791,792] num[793,794] )[794,795] )[797,798] ;[798,799] }[800,801] )[801,802] ([802,803] )[803,804] ;[804,805] end=806
```

## parses: tree

```
Program[0,806] sourceType="module"
  body: ExpressionStatement[0,805]
    expression: CallExpression[0,804]
      callee: FunctionExpression[1,801]
        body: BlockStatement[13,801]
          body[0]: FunctionDeclaration[16,224]
            id: Identifier[25,32] name="plugins"
            params: Identifier[33,40] name="options"
            body: BlockStatement[42,224]
              body[0]: VariableDeclaration[46,151] kind="var"
                declarations[0]: VariableDeclarator[50,74]
                  id: Identifier[50,57] name="ignored"
                  init: MemberExpression[60,74]
                    object: Identifier[60,67] name="options"
                    property: Identifier[68,74] name="ignore"
                declarations[1]: VariableDeclarator[79,124]
                  id: Identifier[79,85] name="ignore"
                  init: ConditionalExpression[88,124]
                    test: BinaryExpression[88,106] operator="==="
                      left: Identifier[88,95] name="ignored"
                      right: UnaryExpression[100,106] prefix operator="void"
                        argument: Literal[105,106] value=0 raw="0"
                    consequent: Literal[109,114] value=false raw="false"
                    alternate: Identifier[117,124] name="ignored"
                declarations[2]: VariableDeclarator[129,150]
                  id: Identifier[129,133] name="list"
                  init: ArrayExpression[136,150]
                    elements: MemberExpression[137,149]
                      object: Identifier[137,144] name="options"
                      property: Identifier[145,149] name="name"
              body[1]: IfStatement[154,191]
                test: Identifier[158,164] name="ignore"
                consequent: ReturnStatement[166,191]
                  argument: ObjectExpression[173,190]
                    properties: Property[175,188] kind="init"
                      key: Identifier[175,182] name="plugins"
                      value: Identifier[184,188] name="list"
              body[2]: ReturnStatement[194,221]
                argument: ObjectExpression[201,220]
                  properties: Property[203,218] kind="init"
                    key: Identifier[203,212] name="overrides"
                    value: Identifier[214,218] name="list"
          body[1]: FunctionDeclaration[226,519]
            id: Identifier[235,239] name="pick"
            params[0]: Identifier[240,246] name="target"
            params[1]: Identifier[248,256] name="fallback"
            body: BlockStatement[258,519]
              body[0]: VariableDeclaration[262,357] kind="var"
                declarations: VariableDeclarator[266,356]
                  id: Identifier[266,272] name="picked"
                  init: CallExpression[275,356]
                    callee: FunctionExpression[276,353]
                      body: BlockStatement[288,353]
                        body[0]: IfStatement[293,329]
                          test: MemberExpression[297,307]
                            object: Identifier[297,303] name="target"
                            property: Identifier[304,307] name="key"
                          consequent: ReturnStatement[309,329]
                            argument: MemberExpression[316,328]
                              object: Identifier[316,322] name="target"
                              property: Identifier[323,328] name="value"
                        body[1]: ReturnStatement[333,349]
                          argument: Identifier[340,348] name="fallback"
              body[1]: VariableDeclaration[360,372] kind="var"
                declarations: VariableDeclarator[364,371]
                  id: Identifier[364,371] name="doubled"
              body[2]: ExpressionStatement[375,467]
                expression: AssignmentExpression[375,466] operator="="
                  left: Identifier[375,382] name="doubled"
                  right: CallExpression[385,466]
                    callee: FunctionExpression[386,463]
                      body: BlockStatement[398,463]
                        body[0]: IfStatement[403,439]
                          test: MemberExpression[407,417]
                            object: Identifier[407,413] name="target"
                            property: Identifier[414,417] name="key"
                          consequent: ReturnStatement[419,439]
                            argument: MemberExpression[426,438]
                              object: Identifier[426,432] name="target"
                              property: Identifier[433,438] name="value"
                        body[1]: ReturnStatement[443,459]
                          argument: Identifier[450,458] name="fallback"
              body[3]: ExpressionStatement[470,495]
                expression: CallExpression[470,494]
                  callee: MemberExpression[470,481]
                    object: Identifier[470,477] name="console"
                    property: Identifier[478,481] name="log"
                  arguments: BinaryExpression[482,493] operator="*"
                    left: Identifier[482,489] name="doubled"
                    right: Literal[492,493] value=2 raw="2"
              body[4]: ReturnStatement[498,516]
                argument: BinaryExpression[505,515] operator="+"
                  left: Identifier[505,511] name="picked"
                  right: Literal[514,515] value=1 raw="1"
          body[2]: FunctionDeclaration[521,651]
            id: Identifier[530,536] name="either"
            params[0]: Identifier[537,543] name="target"
            params[1]: Identifier[545,553] name="fallback"
            body: BlockStatement[555,651]
              body: ReturnStatement[559,648]
                argument: CallExpression[566,647]
                  callee: FunctionExpression[567,644]
                    body: BlockStatement[579,644]
                      body[0]: IfStatement[584,620]
                        test: MemberExpression[588,598]
                          object: Identifier[588,594] name="target"
                          property: Identifier[595,598] name="key"
                        consequent: ReturnStatement[600,620]
                          argument: MemberExpression[607,619]
                            object: Identifier[607,613] name="target"
                            property: Identifier[614,619] name="value"
                      body[1]: ReturnStatement[624,640]
                        argument: Identifier[631,639] name="fallback"
          body[3]: ExpressionStatement[653,799]
            expression: CallExpression[653,798]
              callee: MemberExpression[653,664]
                object: Identifier[653,660] name="console"
                property: Identifier[661,664] name="log"
              arguments[0]: CallExpression[668,690]
                callee: Identifier[668,675] name="plugins"
                arguments: ObjectExpression[676,689]
                  properties: Property[678,687] kind="init"
                    key: Identifier[678,682] name="name"
                    value: Literal[684,687] value="a" raw="\"a\""
              arguments[1]: CallExpression[694,730]
                callee: Identifier[694,701] name="plugins"
                arguments: ObjectExpression[702,729]
                  properties[0]: Property[704,713] kind="init"
                    key: Identifier[704,708] name="name"
                    value: Literal[710,713] value="b" raw="\"b\""
                  properties[1]: Property[715,727] kind="init"
                    key: Identifier[715,721] name="ignore"
                    value: Literal[723,727] value=true raw="true"
              arguments[2]: CallExpression[734,763]
                callee: Identifier[734,738] name="pick"
                arguments[0]: ObjectExpression[739,759]
                  properties[0]: Property[741,747] kind="init"
                    key: Identifier[741,744] name="key"
                    value: Literal[746,747] value=1 raw="1"
                  properties[1]: Property[749,757] kind="init"
                    key: Identifier[749,754] name="value"
                    value: Literal[756,757] value=2 raw="2"
                arguments[1]: Literal[761,762] value=3 raw="3"
              arguments[3]: CallExpression[767,778]
                callee: Identifier[767,771] name="pick"
                arguments[0]: ObjectExpression[772,774]
                arguments[1]: Literal[776,777] value=4 raw="4"
              arguments[4]: CallExpression[782,795]
                callee: Identifier[782,788] name="either"
                arguments[0]: ObjectExpression[789,791]
                arguments[1]: Literal[793,794] value=5 raw="5"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    function plugins(options) {
      var ignored = options.ignore,
      ignore = ignored === void 0 ? false : ignored,
      list = [options.name];
      if (ignore) return { plugins: list };
      return { overrides: list };
    }
    function pick(target, fallback) {
      var picked =
        function () {
          if (target.key) return target.value;
          return fallback;
        }();
      var doubled;
      doubled =
        function () {
          if (target.key) return target.value;
          return fallback;
        }();
      console.log(doubled * 2);
      return picked + 1;
    }
    function either(target, fallback) {
      return function () {
        if (target.key) return target.value;
        return fallback;
      }();
    }
    console.log(
      plugins({ name: "a" }),
      plugins({ name: "b", ignore: true }),
      pick({ key: 1, value: 2 }, 3),
      pick({}, 4),
      either({}, 5)
    );
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){function plugins(options){var ignored=options.ignore,ignore=ignored===void 0?false:ignored,list=[options.name];if(ignore)return{plugins:list};return{overrides:list}}function pick(target,fallback){var picked=function(){if(target.key)return target.value;return fallback}();var doubled;doubled=function(){if(target.key)return target.value;return fallback}();console.log(doubled*2);return picked+1}function either(target,fallback){return function(){if(target.key)return target.value;return fallback}()}console.log(plugins({name:"a"}),plugins({name:"b",ignore:true}),pick({key:1,value:2},3),pick({},4),either({},5))})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
!function(){function plugins(options){var ignored=options.ignore,list=[options.name];return ignored!==void 0&&ignored?{plugins:list}:{overrides:list}}function pick(target,fallback){var picked=target.key?target.value:fallback,doubled=target.key?target.value:fallback;return console.log(doubled*2),picked+1}console.log(plugins({name:"a"}),plugins({name:"b",ignore:!0}),pick({key:1,value:2},3),pick({},4),function(target){return target.key?target.value:5}({}))}();
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
!function(){function plugins(options){var ignored=options.ignore,list=[options.name];return ignored!==void 0&&ignored?{plugins:list}:{overrides:list}}function pick(target,fallback){var picked=target.key?target.value:fallback,doubled=target.key?target.value:fallback;return console.log(doubled*2),picked+1}console.log(plugins({name:`a`}),plugins({name:`b`,ignore:!0}),pick({key:1,value:2},3),pick({},4),function(target){return target.key?target.value:5}({}))}();
```

## prints {"mode":"copy"}: code

```
(function () {
	function plugins(options) {
		var ignored = options.ignore,
			ignore = ignored === void 0 ? false : ignored,
			list = [options.name];
		if (ignore) return { plugins: list };
		return { overrides: list };
	}
	function pick(target, fallback) {
		var picked = (function () {
			if (target.key) return target.value;
			return fallback;
		})();
		var doubled;
		doubled = (function () {
			if (target.key) return target.value;
			return fallback;
		})();
		console.log(doubled * 2);
		return picked + 1;
	}
	function either(target, fallback) {
		return (function () {
			if (target.key) return target.value;
			return fallback;
		})();
	}
	console.log(
		plugins({ name: "a" }),
		plugins({ name: "b", ignore: true }),
		pick({ key: 1, value: 2 }, 3),
		pick({}, 4),
		either({}, 5)
	);
})();

```
