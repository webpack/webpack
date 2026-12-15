## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] comment[16,92|18,92|16,18]// var[94,97] name[98,102] =[103,104] function[105,113] ([114,115] name[115,120] )[120,121] {[122,123] var[126,129] name[130,137] =[138,139] function[140,148] ([149,150] name[150,158] )[158,159] {[160,161] return[165,171] name[172,177] </>/<=/>=[178,180] name[181,189] ;[189,190] }[193,194] ;[194,195] if[198,200] ([201,202] name[202,209] ([209,210] num[210,211] )[211,212] )[212,213] return[214,220] num[221,223] ;[223,224] if[227,229] ([230,231] name[231,238] ([238,239] num[239,241] )[241,242] )[242,243] return[244,250] num[251,253] ;[253,254] if[257,259] ([260,261] name[261,268] ([268,269] num[269,272] )[272,273] )[273,274] return[275,281] num[282,284] ;[284,285] return[288,294] num[295,297] ;[297,298] }[300,301] ;[301,302] comment[304,352|306,352|304,306]// var[354,357] name[358,363] =[364,365] function[366,374] ([375,376] name[376,381] )[381,382] {[383,384] var[387,390] name[391,398] =[399,400] function[401,409] ([410,411] name[411,419] )[419,420] {[421,422] return[426,432] name[433,438] </>/<=/>=[439,441] name[442,450] ;[450,451] }[454,455] ;[455,456] return[459,465] name[466,473] ([473,474] num[474,475] )[475,476] ?[477,478] num[479,480] :[481,482] name[483,490] ([490,491] num[491,493] )[493,494] ?[495,496] num[497,498] :[499,500] num[501,502] ;[502,503] }[505,506] ;[506,507] name[509,516] .[516,517] name[517,520] ([520,521] name[521,525] ([525,526] num[526,528] )[528,529] ,[529,530] name[531,536] ([536,537] num[537,539] )[539,540] ,[540,541] name[542,547] ([547,548] +/-[548,549] num[549,550] )[550,551] )[551,552] ;[552,553] }[554,555] )[555,556] ([556,557] )[557,558] ;[558,559] end=560
```

## parses: tree

```
Program[0,560] sourceType="module"
  body: ExpressionStatement[0,559]
    expression: CallExpression[0,558]
      callee: FunctionExpression[1,555]
        body: BlockStatement[13,555]
          body[0]: VariableDeclaration[94,302] kind="var"
            declarations: VariableDeclarator[98,301]
              id: Identifier[98,102] name="zoom"
              init: FunctionExpression[105,301]
                params: Identifier[115,120] name="range"
                body: BlockStatement[122,301]
                  body[0]: VariableDeclaration[126,195] kind="var"
                    declarations: VariableDeclarator[130,194]
                      id: Identifier[130,137] name="isUnder"
                      init: FunctionExpression[140,194]
                        params: Identifier[150,158] name="accuracy"
                        body: BlockStatement[160,194]
                          body: ReturnStatement[165,190]
                            argument: BinaryExpression[172,189] operator="<="
                              left: Identifier[172,177] name="range"
                              right: Identifier[181,189] name="accuracy"
                  body[1]: IfStatement[198,224]
                    test: CallExpression[202,212]
                      callee: Identifier[202,209] name="isUnder"
                      arguments: Literal[210,211] value=0 raw="0"
                    consequent: ReturnStatement[214,224]
                      argument: Literal[221,223] value=15 raw="15"
                  body[2]: IfStatement[227,254]
                    test: CallExpression[231,242]
                      callee: Identifier[231,238] name="isUnder"
                      arguments: Literal[239,241] value=50 raw="50"
                    consequent: ReturnStatement[244,254]
                      argument: Literal[251,253] value=14 raw="14"
                  body[3]: IfStatement[257,285]
                    test: CallExpression[261,273]
                      callee: Identifier[261,268] name="isUnder"
                      arguments: Literal[269,272] value=100 raw="100"
                    consequent: ReturnStatement[275,285]
                      argument: Literal[282,284] value=13 raw="13"
                  body[4]: ReturnStatement[288,298]
                    argument: Literal[295,297] value=11 raw="11"
          body[1]: VariableDeclaration[354,507] kind="var"
            declarations: VariableDeclarator[358,506]
              id: Identifier[358,363] name="twice"
              init: FunctionExpression[366,506]
                params: Identifier[376,381] name="range"
                body: BlockStatement[383,506]
                  body[0]: VariableDeclaration[387,456] kind="var"
                    declarations: VariableDeclarator[391,455]
                      id: Identifier[391,398] name="isUnder"
                      init: FunctionExpression[401,455]
                        params: Identifier[411,419] name="accuracy"
                        body: BlockStatement[421,455]
                          body: ReturnStatement[426,451]
                            argument: BinaryExpression[433,450] operator="<="
                              left: Identifier[433,438] name="range"
                              right: Identifier[442,450] name="accuracy"
                  body[1]: ReturnStatement[459,503]
                    argument: ConditionalExpression[466,502]
                      test: CallExpression[466,476]
                        callee: Identifier[466,473] name="isUnder"
                        arguments: Literal[474,475] value=0 raw="0"
                      consequent: Literal[479,480] value=1 raw="1"
                      alternate: ConditionalExpression[483,502]
                        test: CallExpression[483,494]
                          callee: Identifier[483,490] name="isUnder"
                          arguments: Literal[491,493] value=50 raw="50"
                        consequent: Literal[497,498] value=2 raw="2"
                        alternate: Literal[501,502] value=3 raw="3"
          body[2]: ExpressionStatement[509,553]
            expression: CallExpression[509,552]
              callee: MemberExpression[509,520]
                object: Identifier[509,516] name="console"
                property: Identifier[517,520] name="log"
              arguments[0]: CallExpression[521,529]
                callee: Identifier[521,525] name="zoom"
                arguments: Literal[526,528] value=75 raw="75"
              arguments[1]: CallExpression[531,540]
                callee: Identifier[531,536] name="twice"
                arguments: Literal[537,539] value=75 raw="75"
              arguments[2]: CallExpression[542,551]
                callee: Identifier[542,547] name="twice"
                arguments: UnaryExpression[548,550] prefix operator="-"
                  argument: Literal[549,550] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
(
  function() {
    var zoom =
      function(range) {
        var isUnder =
          function(accuracy) {
            return range <= accuracy;
          };
        if (isUnder(0)) return 15;
        if (isUnder(50)) return 14;
        if (isUnder(100)) return 13;
        return 11;
      };
    var twice =
      function(range) {
        var isUnder =
          function(accuracy) {
            return range <= accuracy;
          };
        return isUnder(0) ? 1 : isUnder(50) ? 2 : 3;
      };
    console.log(zoom(75), twice(75), twice(-1));
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){var zoom=function(range){var isUnder=function(accuracy){return range<=accuracy};if(isUnder(0))return 15;if(isUnder(50))return 14;if(isUnder(100))return 13;return 11};var twice=function(range){var isUnder=function(accuracy){return range<=accuracy};return isUnder(0)?1:isUnder(50)?2:3};console.log(zoom(75),twice(75),twice(-1))})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
(function(){var twice=function(range){var isUnder=function(accuracy){return range<=accuracy};return isUnder(0)?1:isUnder(50)?2:3};console.log(13,twice(75),twice(-1))})();
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
(function(){var twice=function(range){var isUnder=function(accuracy){return range<=accuracy};return isUnder(0)?1:isUnder(50)?2:3};console.log(13,twice(75),twice(-1))})();
```

## prints {"mode":"copy"}: code

```
(function () {
	// A parameter passed a constant by the one call folds the calls reading it.
	var zoom = function (range) {
		var isUnder = function (accuracy) {
			return range <= accuracy;
		};
		if (isUnder(0)) return 15;
		if (isUnder(50)) return 14;
		if (isUnder(100)) return 13;
		return 11;
	};
	// Called twice with different values, it stays.
	var twice = function (range) {
		var isUnder = function (accuracy) {
			return range <= accuracy;
		};
		return isUnder(0) ? 1 : isUnder(50) ? 2 : 3;
	};
	console.log(zoom(75), twice(75), twice(-1));
})();

```
