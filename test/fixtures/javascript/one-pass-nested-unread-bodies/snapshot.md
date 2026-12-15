## tokenizes: tokens

```
comment[0,84|2,84|0,2]// if[85,87] ([88,89] name[89,93] )[93,94] {[95,96] ([98,99] function[99,107] ([108,109] )[109,110] {[111,112] ([115,116] function[116,124] ([125,126] )[126,127] {[128,129] return[133,139] name[140,147] .[147,148] name[148,151] ([151,152] string[152,159|153,158]="inner" )[159,160] ;[160,161] }[164,165] )[165,166] ([166,167] )[167,168] ;[168,169] name[172,179] .[179,180] name[180,183] ([183,184] string[184,191|185,190]="outer" )[191,192] ;[192,193] }[195,196] )[196,197] ([197,198] )[198,199] ;[199,200] }[201,202] if[203,205] ([206,207] name[207,211] )[211,212] {[213,214] ([216,217] function[217,225] ([226,227] )[227,228] {[229,230] ([233,234] function[234,242] ([243,244] )[244,245] {[246,247] if[251,253] ([254,255] name[255,259] )[259,260] return[261,267] ;[267,268] name[272,279] .[279,280] name[280,283] ([283,284] string[284,293|285,292]="skipped" )[293,294] ;[294,295] }[298,299] )[299,300] ([300,301] )[301,302] ;[302,303] name[306,313] .[313,314] name[314,317] ([317,318] string[318,325|319,324]="after" )[325,326] ;[326,327] }[329,330] )[330,331] ([331,332] )[332,333] ;[333,334] }[335,336] if[337,339] ([340,341] name[341,345] )[345,346] {[347,348] ([350,351] function[351,359] ([360,361] )[361,362] {[363,364] name[367,374] .[374,375] name[375,378] ([378,379] string[379,386|380,385]="first" )[386,387] ;[387,388] ([391,392] function[392,400] ([401,402] )[402,403] {[404,405] name[409,416] .[416,417] name[417,420] ([420,421] string[421,429|422,428]="second" )[429,430] ;[430,431] }[434,435] )[435,436] ([436,437] )[437,438] ;[438,439] }[441,442] )[442,443] ([443,444] )[444,445] ;[445,446] }[447,448] else[449,453] name[454,461] .[461,462] name[462,465] ([465,466] string[466,472|467,471]="else" )[472,473] ;[473,474] if[475,477] ([478,479] name[479,483] )[483,484] {[485,486] ([488,489] function[489,497] ([498,499] )[499,500] {[501,502] ([505,506] function[506,514] ([515,516] )[516,517] {[518,519] string[523,535|524,534]="use strict" ;[535,536] name[540,547] .[547,548] name[548,551] ([551,552] string[552,560|553,559]="strict" )[560,561] ;[561,562] }[565,566] )[566,567] ([567,568] )[568,569] ;[569,570] name[573,580] .[580,581] name[581,584] ([584,585] string[585,591|586,590]="kept" )[591,592] ;[592,593] }[595,596] )[596,597] ([597,598] )[598,599] ;[599,600] }[601,602] if[603,605] ([606,607] name[607,611] )[611,612] {[613,614] ([616,617] function[617,625] ([626,627] )[627,628] {[629,630] ([633,634] function[634,642] ([643,644] )[644,645] {[646,647] name[651,658] .[658,659] name[659,662] ([662,663] typeof[663,669] name[670,679] )[679,680] ;[680,681] }[684,685] )[685,686] ([686,687] )[687,688] ;[688,689] name[692,699] .[699,700] name[700,703] ([703,704] string[704,715|705,714]="arguments" )[715,716] ;[716,717] }[719,720] )[720,721] ([721,722] )[722,723] ;[723,724] }[725,726] for[727,730] ([731,732] var[732,735] name[736,737] =[738,739] num[740,741] ;[741,742] name[743,744] </>/<=/>=[745,746] num[747,748] ;[748,749] name[750,751] ++/--[751,753] )[753,754] {[755,756] ([758,759] function[759,767] ([768,769] )[769,770] {[771,772] ([775,776] function[776,784] ([785,786] )[786,787] {[788,789] name[793,800] .[800,801] name[801,804] ([804,805] name[805,806] )[806,807] ;[807,808] }[811,812] )[812,813] ([813,814] )[814,815] ;[815,816] if[819,821] ([822,823] name[823,824] )[824,825] name[826,833] .[833,834] name[834,837] ([837,838] string[838,846|839,845]="looped" )[846,847] ;[847,848] }[850,851] )[851,852] ([852,853] )[853,854] ;[854,855] }[856,857] var[858,861] name[862,863] =[864,865] function[866,874] ([875,876] )[876,877] {[878,879] name[881,888] .[888,889] name[889,892] ([892,893] string[893,896|894,895]="a" )[896,897] ;[897,898] }[899,900] ;[900,901] var[902,905] name[906,907] =[908,909] function[910,918] ([919,920] )[920,921] {[922,923] name[925,926] ([926,927] )[927,928] ;[928,929] name[931,938] .[938,939] name[939,942] ([942,943] string[943,946|944,945]="b" )[946,947] ;[947,948] }[949,950] ;[950,951] if[952,954] ([955,956] name[956,960] )[960,961] name[962,963] ([963,964] )[964,965] ;[965,966] end=967
```

## parses: tree

```
Program[0,967] sourceType="module"
  body[0]: IfStatement[85,202]
    test: Identifier[89,93] name="Math"
    consequent: BlockStatement[95,202]
      body: ExpressionStatement[98,200]
        expression: CallExpression[98,199]
          callee: FunctionExpression[99,196]
            body: BlockStatement[111,196]
              body[0]: ExpressionStatement[115,169]
                expression: CallExpression[115,168]
                  callee: FunctionExpression[116,165]
                    body: BlockStatement[128,165]
                      body: ReturnStatement[133,161]
                        argument: CallExpression[140,160]
                          callee: MemberExpression[140,151]
                            object: Identifier[140,147] name="console"
                            property: Identifier[148,151] name="log"
                          arguments: Literal[152,159] value="inner" raw="\"inner\""
              body[1]: ExpressionStatement[172,193]
                expression: CallExpression[172,192]
                  callee: MemberExpression[172,183]
                    object: Identifier[172,179] name="console"
                    property: Identifier[180,183] name="log"
                  arguments: Literal[184,191] value="outer" raw="\"outer\""
  body[1]: IfStatement[203,336]
    test: Identifier[207,211] name="Math"
    consequent: BlockStatement[213,336]
      body: ExpressionStatement[216,334]
        expression: CallExpression[216,333]
          callee: FunctionExpression[217,330]
            body: BlockStatement[229,330]
              body[0]: ExpressionStatement[233,303]
                expression: CallExpression[233,302]
                  callee: FunctionExpression[234,299]
                    body: BlockStatement[246,299]
                      body[0]: IfStatement[251,268]
                        test: Identifier[255,259] name="Math"
                        consequent: ReturnStatement[261,268]
                      body[1]: ExpressionStatement[272,295]
                        expression: CallExpression[272,294]
                          callee: MemberExpression[272,283]
                            object: Identifier[272,279] name="console"
                            property: Identifier[280,283] name="log"
                          arguments: Literal[284,293] value="skipped" raw="\"skipped\""
              body[1]: ExpressionStatement[306,327]
                expression: CallExpression[306,326]
                  callee: MemberExpression[306,317]
                    object: Identifier[306,313] name="console"
                    property: Identifier[314,317] name="log"
                  arguments: Literal[318,325] value="after" raw="\"after\""
  body[2]: IfStatement[337,474]
    test: Identifier[341,345] name="Math"
    consequent: BlockStatement[347,448]
      body: ExpressionStatement[350,446]
        expression: CallExpression[350,445]
          callee: FunctionExpression[351,442]
            body: BlockStatement[363,442]
              body[0]: ExpressionStatement[367,388]
                expression: CallExpression[367,387]
                  callee: MemberExpression[367,378]
                    object: Identifier[367,374] name="console"
                    property: Identifier[375,378] name="log"
                  arguments: Literal[379,386] value="first" raw="\"first\""
              body[1]: ExpressionStatement[391,439]
                expression: CallExpression[391,438]
                  callee: FunctionExpression[392,435]
                    body: BlockStatement[404,435]
                      body: ExpressionStatement[409,431]
                        expression: CallExpression[409,430]
                          callee: MemberExpression[409,420]
                            object: Identifier[409,416] name="console"
                            property: Identifier[417,420] name="log"
                          arguments: Literal[421,429] value="second" raw="\"second\""
    alternate: ExpressionStatement[454,474]
      expression: CallExpression[454,473]
        callee: MemberExpression[454,465]
          object: Identifier[454,461] name="console"
          property: Identifier[462,465] name="log"
        arguments: Literal[466,472] value="else" raw="\"else\""
  body[3]: IfStatement[475,602]
    test: Identifier[479,483] name="Math"
    consequent: BlockStatement[485,602]
      body: ExpressionStatement[488,600]
        expression: CallExpression[488,599]
          callee: FunctionExpression[489,596]
            body: BlockStatement[501,596]
              body[0]: ExpressionStatement[505,570]
                expression: CallExpression[505,569]
                  callee: FunctionExpression[506,566]
                    body: BlockStatement[518,566]
                      body[0]: ExpressionStatement[523,536] directive="use strict"
                        expression: Literal[523,535] value="use strict" raw="\"use strict\""
                      body[1]: ExpressionStatement[540,562]
                        expression: CallExpression[540,561]
                          callee: MemberExpression[540,551]
                            object: Identifier[540,547] name="console"
                            property: Identifier[548,551] name="log"
                          arguments: Literal[552,560] value="strict" raw="\"strict\""
              body[1]: ExpressionStatement[573,593]
                expression: CallExpression[573,592]
                  callee: MemberExpression[573,584]
                    object: Identifier[573,580] name="console"
                    property: Identifier[581,584] name="log"
                  arguments: Literal[585,591] value="kept" raw="\"kept\""
  body[4]: IfStatement[603,726]
    test: Identifier[607,611] name="Math"
    consequent: BlockStatement[613,726]
      body: ExpressionStatement[616,724]
        expression: CallExpression[616,723]
          callee: FunctionExpression[617,720]
            body: BlockStatement[629,720]
              body[0]: ExpressionStatement[633,689]
                expression: CallExpression[633,688]
                  callee: FunctionExpression[634,685]
                    body: BlockStatement[646,685]
                      body: ExpressionStatement[651,681]
                        expression: CallExpression[651,680]
                          callee: MemberExpression[651,662]
                            object: Identifier[651,658] name="console"
                            property: Identifier[659,662] name="log"
                          arguments: UnaryExpression[663,679] prefix operator="typeof"
                            argument: Identifier[670,679] name="arguments"
              body[1]: ExpressionStatement[692,717]
                expression: CallExpression[692,716]
                  callee: MemberExpression[692,703]
                    object: Identifier[692,699] name="console"
                    property: Identifier[700,703] name="log"
                  arguments: Literal[704,715] value="arguments" raw="\"arguments\""
  body[5]: ForStatement[727,857]
    init: VariableDeclaration[732,741] kind="var"
      declarations: VariableDeclarator[736,741]
        id: Identifier[736,737] name="i"
        init: Literal[740,741] value=0 raw="0"
    test: BinaryExpression[743,748] operator="<"
      left: Identifier[743,744] name="i"
      right: Literal[747,748] value=2 raw="2"
    update: UpdateExpression[750,753] operator="++"
      argument: Identifier[750,751] name="i"
    body: BlockStatement[755,857]
      body: ExpressionStatement[758,855]
        expression: CallExpression[758,854]
          callee: FunctionExpression[759,851]
            body: BlockStatement[771,851]
              body[0]: ExpressionStatement[775,816]
                expression: CallExpression[775,815]
                  callee: FunctionExpression[776,812]
                    body: BlockStatement[788,812]
                      body: ExpressionStatement[793,808]
                        expression: CallExpression[793,807]
                          callee: MemberExpression[793,804]
                            object: Identifier[793,800] name="console"
                            property: Identifier[801,804] name="log"
                          arguments: Identifier[805,806] name="i"
              body[1]: IfStatement[819,848]
                test: Identifier[823,824] name="i"
                consequent: ExpressionStatement[826,848]
                  expression: CallExpression[826,847]
                    callee: MemberExpression[826,837]
                      object: Identifier[826,833] name="console"
                      property: Identifier[834,837] name="log"
                    arguments: Literal[838,846] value="looped" raw="\"looped\""
  body[6]: VariableDeclaration[858,901] kind="var"
    declarations: VariableDeclarator[862,900]
      id: Identifier[862,863] name="a"
      init: FunctionExpression[866,900]
        body: BlockStatement[878,900]
          body: ExpressionStatement[881,898]
            expression: CallExpression[881,897]
              callee: MemberExpression[881,892]
                object: Identifier[881,888] name="console"
                property: Identifier[889,892] name="log"
              arguments: Literal[893,896] value="a" raw="\"a\""
  body[7]: VariableDeclaration[902,951] kind="var"
    declarations: VariableDeclarator[906,950]
      id: Identifier[906,907] name="b"
      init: FunctionExpression[910,950]
        body: BlockStatement[922,950]
          body[0]: ExpressionStatement[925,929]
            expression: CallExpression[925,928]
              callee: Identifier[925,926] name="a"
          body[1]: ExpressionStatement[931,948]
            expression: CallExpression[931,947]
              callee: MemberExpression[931,942]
                object: Identifier[931,938] name="console"
                property: Identifier[939,942] name="log"
              arguments: Literal[943,946] value="b" raw="\"b\""
  body[8]: IfStatement[952,966]
    test: Identifier[956,960] name="Math"
    consequent: ExpressionStatement[962,966]
      expression: CallExpression[962,965]
        callee: Identifier[962,963] name="b"
```

## prints {"mode":"beautify"}: code

```
if (Math) {
  (
    function() {
      (
        function() {
          return console.log("inner");
        }
      )();
      console.log("outer");
    }
  )();
}
if (Math) {
  (
    function() {
      (
        function() {
          if (Math) return;
          console.log("skipped");
        }
      )();
      console.log("after");
    }
  )();
}
if (Math) {
  (
    function() {
      console.log("first");
      (
        function() {
          console.log("second");
        }
      )();
    }
  )();
} else console.log("else");
if (Math) {
  (
    function() {
      (
        function() {
          "use strict";
          console.log("strict");
        }
      )();
      console.log("kept");
    }
  )();
}
if (Math) {
  (
    function() {
      (
        function() {
          console.log(typeof arguments);
        }
      )();
      console.log("arguments");
    }
  )();
}
for (var i = 0; i < 2; i++) {
  (
    function() {
      (
        function() {
          console.log(i);
        }
      )();
      if (i) console.log("looped");
    }
  )();
}
var a =
  function() {
    console.log("a");
  };
var b =
  function() {
    a();
    console.log("b");
  };
if (Math) b();
```

## prints {"mode":"minify"}: code

```
if(Math){(function(){(function(){return console.log("inner")})();console.log("outer")})()}if(Math){(function(){(function(){if(Math)return;console.log("skipped")})();console.log("after")})()}if(Math){(function(){console.log("first");(function(){console.log("second")})()})()}else console.log("else");if(Math){(function(){(function(){"use strict";console.log("strict")})();console.log("kept")})()}if(Math){(function(){(function(){console.log(typeof arguments)})();console.log("arguments")})()}for(var i=0;i<2;i++){(function(){(function(){console.log(i)})();if(i)console.log("looped")})()}var a=function(){console.log("a")};var b=function(){a();console.log("b")};if(Math)b();
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
if(Math)console.log("inner"),console.log("outer");if(Math)Math||console.log("skipped"),console.log("after");Math?(console.log("first"),console.log("second")):console.log("else");if(Math){(function(){"use strict";console.log("strict")})();console.log("kept")}if(Math){(function(){console.log(typeof arguments)})();console.log("arguments")}for(var i=0;i<2;i++){console.log(i);if(i)console.log("looped")}if(Math)console.log("a"),console.log("b");
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
if(Math)console.log("inner"),console.log("outer");if(Math)Math||console.log("skipped"),console.log("after");Math?(console.log("first"),console.log("second")):console.log("else");if(Math){(function(){"use strict";console.log("strict")})();console.log("kept")}if(Math){(function(){console.log(typeof arguments)})();console.log("arguments")}for(var i=0;i<2;i++){console.log(i);if(i)console.log("looped")}var a=function(){console.log("a")},b=function(){a(),console.log("b")};if(Math)b();
```

## prints {"mode":"copy"}: code

```
// A call opening the body of a call printing its statements in place prints so too.
if (Math) {
	(function () {
		(function () {
			return console.log("inner");
		})();
		console.log("outer");
	})();
}
if (Math) {
	(function () {
		(function () {
			if (Math) return;
			console.log("skipped");
		})();
		console.log("after");
	})();
}
if (Math) {
	(function () {
		console.log("first");
		(function () {
			console.log("second");
		})();
	})();
} else console.log("else");
if (Math) {
	(function () {
		(function () {
			"use strict";
			console.log("strict");
		})();
		console.log("kept");
	})();
}
if (Math) {
	(function () {
		(function () {
			console.log(typeof arguments);
		})();
		console.log("arguments");
	})();
}
for (var i = 0; i < 2; i++) {
	(function () {
		(function () {
			console.log(i);
		})();
		if (i) console.log("looped");
	})();
}
var a = function () {
	console.log("a");
};
var b = function () {
	a();
	console.log("b");
};
if (Math) b();

```
