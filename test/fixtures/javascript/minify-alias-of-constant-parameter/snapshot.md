## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] var[14,17] name[18,25] =[26,27] name[28,31] .[31,32] name[32,38] ;[38,39] comment[41,97|43,97|41,43]// ([98,99] function[99,107] ([108,109] )[109,110] {[111,112] function[114,122] name[123,131] ([131,132] name[132,137] )[137,138] {[139,140] var[143,146] name[147,151] =[152,153] name[154,159] ;[159,160] name[163,166] .[166,167] name[167,171] ([171,172] name[172,176] )[176,177] ;[177,178] name[181,184] .[184,185] name[185,189] ([189,190] typeof[190,196] name[197,201] ,[201,202] name[203,207] +/-[208,209] num[210,211] )[211,212] ;[212,213] }[215,216] name[218,226] ([226,227] num[227,228] )[228,229] ;[229,230] var[232,235] name[236,244] =[245,246] function[247,255] ([256,257] name[257,262] )[262,263] {[264,265] var[268,271] name[272,276] =[277,278] name[279,284] ;[284,285] if[288,290] ([291,292] name[292,299] )[299,300] name[301,304] .[304,305] name[305,309] ([309,310] name[310,314] )[314,315] ;[315,316] name[319,322] .[322,323] name[323,327] ([327,328] name[328,332] ,[332,333] +/-[334,335] name[335,339] )[339,340] ;[340,341] }[343,344] ;[344,345] name[347,355] ([355,356] +/-[356,357] num[357,358] )[358,359] ;[359,360] }[361,362] )[362,363] ([363,364] )[364,365] ;[365,366] comment[368,440|370,440|368,370]// ([441,442] function[442,450] ([451,452] name[452,457] )[457,458] {[459,460] var[462,465] name[466,470] =[471,472] name[473,478] ;[478,479] name[481,484] .[484,485] name[485,489] ([489,490] ([490,491] name[491,495] )[495,496] )[496,497] ;[497,498] name[500,503] .[503,504] name[504,508] ([508,509] ([509,510] name[510,514] )[514,515] )[515,516] ;[516,517] }[518,519] )[519,520] ([520,521] num[521,522] )[522,523] ;[523,524] comment[526,587|528,587|526,528]// ([588,589] function[589,597] ([598,599] )[599,600] {[601,602] function[604,612] name[613,617] ([617,618] name[618,623] )[623,624] {[625,626] var[629,632] name[633,637] =[638,639] name[640,645] ;[645,646] name[649,652] .[652,653] name[653,657] ([657,658] name[658,662] )[662,663] ;[663,664] name[667,670] .[670,671] name[671,675] ([675,676] name[676,680] )[680,681] ;[681,682] }[684,685] name[687,691] ([691,692] string[692,707|693,706]="a longer text" )[707,708] ;[708,709] }[710,711] )[711,712] ([712,713] )[713,714] ;[714,715] comment[717,789|719,789|717,719]// ([790,791] function[791,799] ([800,801] )[801,802] {[803,804] var[806,809] name[810,815] =[816,817] num[818,819] ;[819,820] var[822,825] name[826,831] =[832,833] name[834,839] ;[839,840] name[842,845] .[845,846] name[846,850] ([850,851] name[851,856] ,[856,857] name[858,863] )[863,864] ;[864,865] function[867,875] name[876,882] ([882,883] name[883,888] ,[888,889] name[890,895] )[895,896] {[897,898] var[901,904] name[905,909] =[910,911] name[912,917] ,[917,918] name[919,923] =[924,925] name[926,931] ;[931,932] name[935,938] .[938,939] name[939,943] ([943,944] name[944,948] ,[948,949] name[950,954] )[954,955] ;[955,956] name[959,962] .[962,963] name[963,967] ([967,968] name[968,972] ,[972,973] name[974,978] )[978,979] ;[979,980] }[982,983] name[985,991] ([991,992] num[992,993] ,[993,994] name[995,998] .[998,999] name[999,1005] )[1005,1006] ;[1006,1007] }[1008,1009] )[1009,1010] ([1010,1011] )[1011,1012] ;[1012,1013] name[1015,1022] .[1022,1023] name[1023,1026] ([1026,1027] name[1027,1030] .[1030,1031] name[1031,1035] ([1035,1036] )[1036,1037] )[1037,1038] ;[1038,1039] end=1040
```

## parses: tree

```
Program[0,1040] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: VariableDeclaration[14,39] kind="var"
    declarations: VariableDeclarator[18,38]
      id: Identifier[18,25] name="unknown"
      init: MemberExpression[28,38]
        object: Identifier[28,31] name="log"
        property: Identifier[32,38] name="length"
  body[2]: ExpressionStatement[98,366]
    expression: CallExpression[98,365]
      callee: FunctionExpression[99,362]
        body: BlockStatement[111,362]
          body[0]: FunctionDeclaration[114,216]
            id: Identifier[123,131] name="declared"
            params: Identifier[132,137] name="value"
            body: BlockStatement[139,216]
              body[0]: VariableDeclaration[143,160] kind="var"
                declarations: VariableDeclarator[147,159]
                  id: Identifier[147,151] name="self"
                  init: Identifier[154,159] name="value"
              body[1]: ExpressionStatement[163,178]
                expression: CallExpression[163,177]
                  callee: MemberExpression[163,171]
                    object: Identifier[163,166] name="log"
                    property: Identifier[167,171] name="push"
                  arguments: Identifier[172,176] name="self"
              body[2]: ExpressionStatement[181,213]
                expression: CallExpression[181,212]
                  callee: MemberExpression[181,189]
                    object: Identifier[181,184] name="log"
                    property: Identifier[185,189] name="push"
                  arguments[0]: UnaryExpression[190,201] prefix operator="typeof"
                    argument: Identifier[197,201] name="self"
                  arguments[1]: BinaryExpression[203,211] operator="+"
                    left: Identifier[203,207] name="self"
                    right: Literal[210,211] value=1 raw="1"
          body[1]: ExpressionStatement[218,230]
            expression: CallExpression[218,229]
              callee: Identifier[218,226] name="declared"
              arguments: Literal[227,228] value=5 raw="5"
          body[2]: VariableDeclaration[232,345] kind="var"
            declarations: VariableDeclarator[236,344]
              id: Identifier[236,244] name="assigned"
              init: FunctionExpression[247,344]
                params: Identifier[257,262] name="value"
                body: BlockStatement[264,344]
                  body[0]: VariableDeclaration[268,285] kind="var"
                    declarations: VariableDeclarator[272,284]
                      id: Identifier[272,276] name="self"
                      init: Identifier[279,284] name="value"
                  body[1]: IfStatement[288,316]
                    test: Identifier[292,299] name="unknown"
                    consequent: ExpressionStatement[301,316]
                      expression: CallExpression[301,315]
                        callee: MemberExpression[301,309]
                          object: Identifier[301,304] name="log"
                          property: Identifier[305,309] name="push"
                        arguments: Identifier[310,314] name="self"
                  body[2]: ExpressionStatement[319,341]
                    expression: CallExpression[319,340]
                      callee: MemberExpression[319,327]
                        object: Identifier[319,322] name="log"
                        property: Identifier[323,327] name="push"
                      arguments[0]: Identifier[328,332] name="self"
                      arguments[1]: UnaryExpression[334,339] prefix operator="-"
                        argument: Identifier[335,339] name="self"
          body[3]: ExpressionStatement[347,360]
            expression: CallExpression[347,359]
              callee: Identifier[347,355] name="assigned"
              arguments: UnaryExpression[356,358] prefix operator="-"
                argument: Literal[357,358] value=3 raw="3"
  body[3]: ExpressionStatement[441,524]
    expression: CallExpression[441,523]
      callee: FunctionExpression[442,519]
        params: Identifier[452,457] name="value"
        body: BlockStatement[459,519]
          body[0]: VariableDeclaration[462,479] kind="var"
            declarations: VariableDeclarator[466,478]
              id: Identifier[466,470] name="self"
              init: Identifier[473,478] name="value"
          body[1]: ExpressionStatement[481,498]
            expression: CallExpression[481,497]
              callee: MemberExpression[481,489]
                object: Identifier[481,484] name="log"
                property: Identifier[485,489] name="push"
              arguments: Identifier[491,495] name="self"
          body[2]: ExpressionStatement[500,517]
            expression: CallExpression[500,516]
              callee: MemberExpression[500,508]
                object: Identifier[500,503] name="log"
                property: Identifier[504,508] name="push"
              arguments: Identifier[510,514] name="self"
      arguments: Literal[521,522] value=7 raw="7"
  body[4]: ExpressionStatement[588,715]
    expression: CallExpression[588,714]
      callee: FunctionExpression[589,711]
        body: BlockStatement[601,711]
          body[0]: FunctionDeclaration[604,685]
            id: Identifier[613,617] name="long"
            params: Identifier[618,623] name="value"
            body: BlockStatement[625,685]
              body[0]: VariableDeclaration[629,646] kind="var"
                declarations: VariableDeclarator[633,645]
                  id: Identifier[633,637] name="self"
                  init: Identifier[640,645] name="value"
              body[1]: ExpressionStatement[649,664]
                expression: CallExpression[649,663]
                  callee: MemberExpression[649,657]
                    object: Identifier[649,652] name="log"
                    property: Identifier[653,657] name="push"
                  arguments: Identifier[658,662] name="self"
              body[2]: ExpressionStatement[667,682]
                expression: CallExpression[667,681]
                  callee: MemberExpression[667,675]
                    object: Identifier[667,670] name="log"
                    property: Identifier[671,675] name="push"
                  arguments: Identifier[676,680] name="self"
          body[1]: ExpressionStatement[687,709]
            expression: CallExpression[687,708]
              callee: Identifier[687,691] name="long"
              arguments: Literal[692,707] value="a longer text" raw="\"a longer text\""
  body[5]: ExpressionStatement[790,1013]
    expression: CallExpression[790,1012]
      callee: FunctionExpression[791,1009]
        body: BlockStatement[803,1009]
          body[0]: VariableDeclaration[806,820] kind="var"
            declarations: VariableDeclarator[810,819]
              id: Identifier[810,815] name="known"
              init: Literal[818,819] value=2 raw="2"
          body[1]: VariableDeclaration[822,840] kind="var"
            declarations: VariableDeclarator[826,839]
              id: Identifier[826,831] name="first"
              init: Identifier[834,839] name="known"
          body[2]: ExpressionStatement[842,865]
            expression: CallExpression[842,864]
              callee: MemberExpression[842,850]
                object: Identifier[842,845] name="log"
                property: Identifier[846,850] name="push"
              arguments[0]: Identifier[851,856] name="first"
              arguments[1]: Identifier[858,863] name="known"
          body[3]: FunctionDeclaration[867,983]
            id: Identifier[876,882] name="passed"
            params[0]: Identifier[883,888] name="value"
            params[1]: Identifier[890,895] name="other"
            body: BlockStatement[897,983]
              body[0]: VariableDeclaration[901,932] kind="var"
                declarations[0]: VariableDeclarator[905,917]
                  id: Identifier[905,909] name="self"
                  init: Identifier[912,917] name="value"
                declarations[1]: VariableDeclarator[919,931]
                  id: Identifier[919,923] name="kept"
                  init: Identifier[926,931] name="other"
              body[1]: ExpressionStatement[935,956]
                expression: CallExpression[935,955]
                  callee: MemberExpression[935,943]
                    object: Identifier[935,938] name="log"
                    property: Identifier[939,943] name="push"
                  arguments[0]: Identifier[944,948] name="self"
                  arguments[1]: Identifier[950,954] name="kept"
              body[2]: ExpressionStatement[959,980]
                expression: CallExpression[959,979]
                  callee: MemberExpression[959,967]
                    object: Identifier[959,962] name="log"
                    property: Identifier[963,967] name="push"
                  arguments[0]: Identifier[968,972] name="self"
                  arguments[1]: Identifier[974,978] name="kept"
          body[4]: ExpressionStatement[985,1007]
            expression: CallExpression[985,1006]
              callee: Identifier[985,991] name="passed"
              arguments[0]: Literal[992,993] value=1 raw="1"
              arguments[1]: MemberExpression[995,1005]
                object: Identifier[995,998] name="log"
                property: Identifier[999,1005] name="length"
  body[6]: ExpressionStatement[1015,1039]
    expression: CallExpression[1015,1038]
      callee: MemberExpression[1015,1026]
        object: Identifier[1015,1022] name="console"
        property: Identifier[1023,1026] name="log"
      arguments: CallExpression[1027,1037]
        callee: MemberExpression[1027,1035]
          object: Identifier[1027,1030] name="log"
          property: Identifier[1031,1035] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
var unknown = log.length;
(
  function () {
    function declared(value) {
      var self = value;
      log.push(self);
      log.push(typeof self, self + 1);
    }
    declared(5);
    var assigned = function (value) {
      var self = value;
      if (unknown) log.push(self);
      log.push(self, -self);
    };
    assigned(-3);
  }
)();
(
  function (value) {
    var self = value;
    log.push(self);
    log.push(self);
  }
)(7);
(
  function () {
    function long(value) {
      var self = value;
      log.push(self);
      log.push(self);
    }
    long("a longer text");
  }
)();
(
  function () {
    var known = 2;
    var first = known;
    log.push(first, known);
    function passed(value, other) {
      var self = value, kept = other;
      log.push(self, kept);
      log.push(self, kept);
    }
    passed(1, log.length);
  }
)();

console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];var unknown=log.length;(function(){function declared(value){var self=value;log.push(self);log.push(typeof self,self+1)}declared(5);var assigned=function(value){var self=value;if(unknown)log.push(self);log.push(self,-self)};assigned(-3)})();(function(value){var self=value;log.push(self);log.push(self)})(7);(function(){function long(value){var self=value;log.push(self);log.push(self)}long("a longer text")})();(function(){var known=2;var first=known;log.push(first,known);function passed(value,other){var self=value,kept=other;log.push(self,kept);log.push(self,kept)}passed(1,log.length)})();console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[],unknown=log.length;log.push(5),log.push("number",6);var value=-3;unknown&&log.push(value),log.push(value,-value),function(value){log.push(value),log.push(value)}(7),function(value){log.push(value),log.push(value)}("a longer text"),function(){var other;log.push(2,2),other=log.length,log.push(1,other),log.push(1,other)}(),console.log(log.join());
```

## prints {"mode":"minify","compress":{}}: code

```
var log=[],unknown=log.length;log.push(5),log.push("number",6),function(l){unknown&&log.push(l),log.push(l,-l)}(-3),function(l){log.push(l),log.push(l)}(7),function(l){log.push(l),log.push(l)}("a longer text"),log.push(2,2),function(e){log.push(1,e),log.push(1,e)}(log.length),console.log(log.join());
```

## prints {"mode":"minify","compress":{"toplevel":true},"module":true,"mangle":false}: code

```
var log=[],unknown=log.length;log.push(5),log.push("number",6);var value=-3;unknown&&log.push(value),log.push(value,-value),function(value){log.push(value),log.push(value)}(7),function(value){log.push(value),log.push(value)}("a longer text"),function(){var other;log.push(2,2),other=log.length,log.push(1,other),log.push(1,other)}(),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
var unknown = log.length;

// called after its body, with a number each read prints
(function () {
	function declared(value) {
		var self = value;
		log.push(self);
		log.push(typeof self, self + 1);
	}
	declared(5);
	var assigned = function (value) {
		var self = value;
		if (unknown) log.push(self);
		log.push(self, -self);
	};
	assigned(-3);
})();

// read in parentheses, which keeps the name from taking its value early
(function (value) {
	var self = value;
	log.push((self));
	log.push((self));
})(7);

// a longer value keeps the parameter, which the alias prints
(function () {
	function long(value) {
		var self = value;
		log.push(self);
		log.push(self);
	}
	long("a longer text");
})();

// one alias already holds the constant, one is set to a name that stays
(function () {
	var known = 2;
	var first = known;
	log.push(first, known);
	function passed(value, other) {
		var self = value, kept = other;
		log.push(self, kept);
		log.push(self, kept);
	}
	passed(1, log.length);
})();

console.log(log.join());

```
