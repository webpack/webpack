## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] ([14,15] function[15,23] ([24,25] )[25,26] {[27,28] function[30,38] name[39,48] ([48,49] name[49,54] ,[54,55] name[56,60] )[60,61] {[62,63] return[66,72] name[73,78] ;[78,79] }[81,82] function[84,92] name[93,97] ([97,98] name[98,104] )[104,105] {[106,107] name[110,113] name[114,118] =[119,120] name[121,130] ([130,131] name[131,137] )[137,138] ;[138,139] return[142,148] name[149,153] .[153,154] name[154,155] +/-[156,157] name[158,162] .[162,163] name[163,164] ;[164,165] }[167,168] function[170,178] name[179,185] ([185,186] name[186,192] )[192,193] {[194,195] return[198,204] name[205,214] ([214,215] name[215,221] )[221,222] .[222,223] name[223,224] +/-[225,226] name[227,236] ([236,237] name[237,243] .[243,244] name[244,249] )[249,250] .[250,251] name[251,252] ;[252,253] }[255,256] function[258,266] name[267,270] ([270,271] name[271,272] ,[272,273] name[274,275] )[275,276] {[277,278] return[281,287] name[288,297] ([297,298] name[298,299] +/-[300,301] name[302,303] )[303,304] ;[304,305] }[307,308] function[310,318] name[319,327] ([327,328] name[328,334] )[334,335] {[336,337] var[340,343] name[344,348] ;[348,349] name[352,356] =[357,358] name[359,368] ([368,369] name[369,375] ,[375,376] num[377,378] )[378,379] ;[379,380] return[383,389] name[390,394] .[394,395] name[395,396] ;[396,397] }[399,400] var[402,405] name[406,411] =[412,413] name[414,423] ([423,424] function[424,432] ([433,434] )[434,435] {[436,437] }[437,438] )[438,439] ;[439,440] var[442,445] name[446,454] =[455,456] {[457,458] name[461,466] :[466,467] num[468,469] ,[469,470] name[473,476] :[476,477] function[478,486] ([487,488] )[488,489] {[490,491] return[495,501] name[502,511] ([511,512] this[512,516] )[516,517] .[517,518] name[518,523] ;[523,524] }[527,528] }[530,531] ;[531,532] name[534,537] .[537,538] name[538,542] ([542,543] name[546,550] ([550,551] {[551,552] name[553,554] :[554,555] num[556,557] ,[557,558] name[559,560] :[560,561] num[562,563] }[564,565] )[565,566] ,[566,567] name[570,576] ([576,577] {[577,578] name[579,580] :[580,581] num[582,583] ,[583,584] name[585,590] :[590,591] {[592,593] name[594,595] :[595,596] num[597,598] }[599,600] }[601,602] )[602,603] ,[603,604] name[607,610] ([610,611] num[611,612] ,[612,613] num[614,615] )[615,616] ,[616,617] name[620,628] ([628,629] {[629,630] name[631,632] :[632,633] num[634,635] }[636,637] )[637,638] ,[638,639] name[642,647] .[647,648] name[648,652] ,[652,653] name[656,664] .[664,665] name[665,668] ([668,669] )[669,670] )[672,673] ;[673,674] }[675,676] )[676,677] ([677,678] )[678,679] ;[679,680] name[681,688] .[688,689] name[689,692] ([692,693] name[693,696] .[696,697] name[697,701] ([701,702] string[702,705|703,704]="," )[705,706] )[706,707] ;[707,708] end=709
```

## parses: tree

```
Program[0,709] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: ExpressionStatement[14,680]
    expression: CallExpression[14,679]
      callee: FunctionExpression[15,676]
        body: BlockStatement[27,676]
          body[0]: FunctionDeclaration[30,82]
            id: Identifier[39,48] name="debugCast"
            params[0]: Identifier[49,54] name="value"
            params[1]: Identifier[56,60] name="type"
            body: BlockStatement[62,82]
              body: ReturnStatement[66,79]
                argument: Identifier[73,78] name="value"
          body[1]: FunctionDeclaration[84,168]
            id: Identifier[93,97] name="read"
            params: Identifier[98,104] name="target"
            body: BlockStatement[106,168]
              body[0]: VariableDeclaration[110,139] kind="let"
                declarations: VariableDeclarator[114,138]
                  id: Identifier[114,118] name="cast"
                  init: CallExpression[121,138]
                    callee: Identifier[121,130] name="debugCast"
                    arguments: Identifier[131,137] name="target"
              body[1]: ReturnStatement[142,165]
                argument: BinaryExpression[149,164] operator="+"
                  left: MemberExpression[149,155]
                    object: Identifier[149,153] name="cast"
                    property: Identifier[154,155] name="a"
                  right: MemberExpression[158,164]
                    object: Identifier[158,162] name="cast"
                    property: Identifier[163,164] name="b"
          body[2]: FunctionDeclaration[170,256]
            id: Identifier[179,185] name="member"
            params: Identifier[186,192] name="target"
            body: BlockStatement[194,256]
              body: ReturnStatement[198,253]
                argument: BinaryExpression[205,252] operator="+"
                  left: MemberExpression[205,224]
                    object: CallExpression[205,222]
                      callee: Identifier[205,214] name="debugCast"
                      arguments: Identifier[215,221] name="target"
                    property: Identifier[223,224] name="c"
                  right: MemberExpression[227,252]
                    object: CallExpression[227,250]
                      callee: Identifier[227,236] name="debugCast"
                      arguments: MemberExpression[237,249]
                        object: Identifier[237,243] name="target"
                        property: Identifier[244,249] name="inner"
                    property: Identifier[251,252] name="d"
          body[3]: FunctionDeclaration[258,308]
            id: Identifier[267,270] name="sum"
            params[0]: Identifier[271,272] name="a"
            params[1]: Identifier[274,275] name="b"
            body: BlockStatement[277,308]
              body: ReturnStatement[281,305]
                argument: CallExpression[288,304]
                  callee: Identifier[288,297] name="debugCast"
                  arguments: BinaryExpression[298,303] operator="+"
                    left: Identifier[298,299] name="a"
                    right: Identifier[302,303] name="b"
          body[4]: FunctionDeclaration[310,400]
            id: Identifier[319,327] name="assigned"
            params: Identifier[328,334] name="target"
            body: BlockStatement[336,400]
              body[0]: VariableDeclaration[340,349] kind="var"
                declarations: VariableDeclarator[344,348]
                  id: Identifier[344,348] name="cast"
              body[1]: ExpressionStatement[352,380]
                expression: AssignmentExpression[352,379] operator="="
                  left: Identifier[352,356] name="cast"
                  right: CallExpression[359,379]
                    callee: Identifier[359,368] name="debugCast"
                    arguments[0]: Identifier[369,375] name="target"
                    arguments[1]: Literal[377,378] value=1 raw="1"
              body[2]: ReturnStatement[383,397]
                argument: MemberExpression[390,396]
                  object: Identifier[390,394] name="cast"
                  property: Identifier[395,396] name="a"
          body[5]: VariableDeclaration[402,440] kind="var"
            declarations: VariableDeclarator[406,439]
              id: Identifier[406,411] name="named"
              init: CallExpression[414,439]
                callee: Identifier[414,423] name="debugCast"
                arguments: FunctionExpression[424,438]
                  body: BlockStatement[436,438]
          body[6]: VariableDeclaration[442,532] kind="var"
            declarations: VariableDeclarator[446,531]
              id: Identifier[446,454] name="fromThis"
              init: ObjectExpression[457,531]
                properties[0]: Property[461,469] kind="init"
                  key: Identifier[461,466] name="value"
                  value: Literal[468,469] value=7 raw="7"
                properties[1]: Property[473,528] kind="init"
                  key: Identifier[473,476] name="get"
                  value: FunctionExpression[478,528]
                    body: BlockStatement[490,528]
                      body: ReturnStatement[495,524]
                        argument: MemberExpression[502,523]
                          object: CallExpression[502,517]
                            callee: Identifier[502,511] name="debugCast"
                            arguments: ThisExpression[512,516]
                          property: Identifier[518,523] name="value"
          body[7]: ExpressionStatement[534,674]
            expression: CallExpression[534,673]
              callee: MemberExpression[534,542]
                object: Identifier[534,537] name="log"
                property: Identifier[538,542] name="push"
              arguments[0]: CallExpression[546,566]
                callee: Identifier[546,550] name="read"
                arguments: ObjectExpression[551,565]
                  properties[0]: Property[553,557] kind="init"
                    key: Identifier[553,554] name="a"
                    value: Literal[556,557] value=1 raw="1"
                  properties[1]: Property[559,563] kind="init"
                    key: Identifier[559,560] name="b"
                    value: Literal[562,563] value=2 raw="2"
              arguments[1]: CallExpression[570,603]
                callee: Identifier[570,576] name="member"
                arguments: ObjectExpression[577,602]
                  properties[0]: Property[579,583] kind="init"
                    key: Identifier[579,580] name="c"
                    value: Literal[582,583] value=3 raw="3"
                  properties[1]: Property[585,600] kind="init"
                    key: Identifier[585,590] name="inner"
                    value: ObjectExpression[592,600]
                      properties: Property[594,598] kind="init"
                        key: Identifier[594,595] name="d"
                        value: Literal[597,598] value=4 raw="4"
              arguments[2]: CallExpression[607,616]
                callee: Identifier[607,610] name="sum"
                arguments[0]: Literal[611,612] value=5 raw="5"
                arguments[1]: Literal[614,615] value=6 raw="6"
              arguments[3]: CallExpression[620,638]
                callee: Identifier[620,628] name="assigned"
                arguments: ObjectExpression[629,637]
                  properties: Property[631,635] kind="init"
                    key: Identifier[631,632] name="a"
                    value: Literal[634,635] value=8 raw="8"
              arguments[4]: MemberExpression[642,652]
                object: Identifier[642,647] name="named"
                property: Identifier[648,652] name="name"
              arguments[5]: CallExpression[656,670]
                callee: MemberExpression[656,668]
                  object: Identifier[656,664] name="fromThis"
                  property: Identifier[665,668] name="get"
  body[2]: ExpressionStatement[681,708]
    expression: CallExpression[681,707]
      callee: MemberExpression[681,692]
        object: Identifier[681,688] name="console"
        property: Identifier[689,692] name="log"
      arguments: CallExpression[693,706]
        callee: MemberExpression[693,701]
          object: Identifier[693,696] name="log"
          property: Identifier[697,701] name="join"
        arguments: Literal[702,705] value="," raw="\",\""
```

## prints {"mode":"beautify"}: code

```
var log = [];
(
  function() {
    function debugCast(value, type) {
      return value;
    }
    function read(target) {
      let cast = debugCast(target);
      return cast.a + cast.b;
    }
    function member(target) {
      return debugCast(target).c + debugCast(target.inner).d;
    }
    function sum(a, b) {
      return debugCast(a + b);
    }
    function assigned(target) {
      var cast;
      cast = debugCast(target, 1);
      return cast.a;
    }
    var named = debugCast(function() {});
    var fromThis =
      {
        value: 7,
        get: function() {
          return debugCast(this).value;
        }
      };
    log.push(
      read({ a: 1, b: 2 }),
      member({ c: 3, inner: { d: 4 } }),
      sum(5, 6),
      assigned({ a: 8 }),
      named.name,
      fromThis.get()
    );
  }
)();
console.log(log.join(","));
```

## prints {"mode":"minify"}: code

```
var log=[];(function(){function debugCast(value,type){return value}function read(target){let cast=debugCast(target);return cast.a+cast.b}function member(target){return debugCast(target).c+debugCast(target.inner).d}function sum(a,b){return debugCast(a+b)}function assigned(target){var cast;cast=debugCast(target,1);return cast.a}var named=debugCast(function(){});var fromThis={value:7,get:function(){return debugCast(this).value}};log.push(read({a:1,b:2}),member({c:3,inner:{d:4}}),sum(5,6),assigned({a:8}),named.name,fromThis.get())})();console.log(log.join(","));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];(function(){function debugCast(value,type){return value}var named=debugCast(function(){});log.push(function(){let cast={a:1,b:2};return cast.a+cast.b}(),function(target){return target.c+target.inner.d}({c:3,inner:{d:4}}),11,{a:8}.a,named.name,{value:7,get:function(){return this.value}}.get())})();console.log(log.join(","));
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var log=[];(function(){function debugCast(value,type){return value}var named=debugCast(function(){});log.push(function(){let cast={a:1,b:2};return cast.a+cast.b}(),function(target){return target.c+target.inner.d}({c:3,inner:{d:4}}),11,{a:8}.a,named.name,{value:7,get:function(){return this.value}}.get())})();console.log(log.join(`,`));
```

## prints {"mode":"copy"}: code

```
var log = [];
(function () {
	function debugCast(value, type) {
		return value;
	}
	function read(target) {
		let cast = debugCast(target);
		return cast.a + cast.b;
	}
	function member(target) {
		return debugCast(target).c + debugCast(target.inner).d;
	}
	function sum(a, b) {
		return debugCast(a + b);
	}
	function assigned(target) {
		var cast;
		cast = debugCast(target, 1);
		return cast.a;
	}
	var named = debugCast(function () {});
	var fromThis = {
		value: 7,
		get: function () {
			return debugCast(this).value;
		}
	};
	log.push(
		read({ a: 1, b: 2 }),
		member({ c: 3, inner: { d: 4 } }),
		sum(5, 6),
		assigned({ a: 8 }),
		named.name,
		fromThis.get()
	);
})();
console.log(log.join(","));

```
