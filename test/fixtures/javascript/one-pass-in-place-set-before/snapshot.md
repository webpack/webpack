## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] var[16,19] name[20,21] =[22,23] num[24,25] ;[25,26] ([28,29] function[29,37] ([38,39] )[39,40] {[41,42] var[45,48] name[49,50] =[51,52] name[53,54] ;[54,55] name[58,65] .[65,66] name[66,69] ([69,70] name[70,71] ,[71,72] name[73,74] )[74,75] ;[75,76] }[78,79] )[79,80] ([80,81] )[81,82] ;[82,83] }[84,85] )[85,86] ([86,87] )[87,88] ;[88,89] ([90,91] function[91,99] ([100,101] )[101,102] {[103,104] ([106,107] function[107,115] ([116,117] )[117,118] {[119,120] var[123,126] name[127,128] =[129,130] name[131,132] ;[132,133] name[136,143] .[143,144] name[144,147] ([147,148] name[148,149] ,[149,150] name[151,152] )[152,153] ;[153,154] }[156,157] )[157,158] ([158,159] )[159,160] ;[160,161] var[163,166] name[167,168] =[169,170] num[171,172] ;[172,173] ([175,176] function[176,184] ([185,186] )[186,187] {[188,189] var[192,195] name[196,197] =[198,199] name[200,201] ;[201,202] name[205,212] .[212,213] name[213,216] ([216,217] name[217,218] ,[218,219] name[220,221] )[221,222] ;[222,223] }[225,226] )[226,227] ([227,228] )[228,229] ;[229,230] }[231,232] )[232,233] ([233,234] )[234,235] ;[235,236] ([237,238] function[238,246] ([247,248] )[248,249] {[250,251] var[253,256] name[257,258] =[259,260] string[261,264|262,263]="s" ;[264,265] function[267,275] name[276,280] ([280,281] )[281,282] {[283,284] ([287,288] function[288,296] ([297,298] )[298,299] {[300,301] var[305,308] name[309,310] =[311,312] name[313,314] ;[314,315] name[319,326] .[326,327] name[327,330] ([330,331] name[331,332] ,[332,333] name[334,335] )[335,336] ;[336,337] }[340,341] )[341,342] ([342,343] )[343,344] ;[344,345] }[347,348] name[350,354] ([354,355] )[355,356] ;[356,357] }[358,359] )[359,360] ([360,361] )[361,362] ;[362,363] ([364,365] function[365,373] ([374,375] )[375,376] {[377,378] var[380,383] name[384,385] =[386,387] num[388,389] ;[389,390] ([392,393] function[393,401] ([402,403] )[403,404] {[405,406] name[409,413] ([413,414] string[414,425|415,424]="var e = 4" )[425,426] ;[426,427] var[430,433] name[434,435] =[436,437] name[438,439] ;[439,440] name[443,450] .[450,451] name[451,454] ([454,455] name[455,456] ,[456,457] name[458,459] )[459,460] ;[460,461] }[463,464] )[464,465] ([465,466] )[466,467] ;[467,468] }[469,470] )[470,471] ([471,472] )[472,473] ;[473,474] ([475,476] function[476,484] ([485,486] )[486,487] {[488,489] var[491,494] name[495,496] =[497,498] num[499,500] ;[500,501] var[503,506] name[507,509] =[510,511] ([512,513] function[513,521] *[521,522] ([523,524] )[524,525] {[526,527] var[530,533] name[534,535] =[536,537] name[538,539] ;[539,540] name[543,548] name[549,550] ;[550,551] name[554,559] name[560,561] ;[561,562] }[564,565] )[565,566] ([566,567] )[567,568] ;[568,569] name[571,578] .[578,579] name[579,582] ([582,583] name[583,585] .[585,586] name[586,590] ([590,591] )[591,592] .[592,593] name[593,598] ,[598,599] name[600,602] .[602,603] name[603,607] ([607,608] )[608,609] .[609,610] name[610,615] )[615,616] ;[616,617] }[618,619] )[619,620] ([620,621] )[621,622] ;[622,623] end=624
```

## parses: tree

```
Program[0,624] sourceType="module"
  body[0]: ExpressionStatement[0,89]
    expression: CallExpression[0,88]
      callee: FunctionExpression[1,85]
        body: BlockStatement[13,85]
          body[0]: VariableDeclaration[16,26] kind="var"
            declarations: VariableDeclarator[20,25]
              id: Identifier[20,21] name="a"
              init: Literal[24,25] value=1 raw="1"
          body[1]: ExpressionStatement[28,83]
            expression: CallExpression[28,82]
              callee: FunctionExpression[29,79]
                body: BlockStatement[41,79]
                  body[0]: VariableDeclaration[45,55] kind="var"
                    declarations: VariableDeclarator[49,54]
                      id: Identifier[49,50] name="b"
                      init: Identifier[53,54] name="a"
                  body[1]: ExpressionStatement[58,76]
                    expression: CallExpression[58,75]
                      callee: MemberExpression[58,69]
                        object: Identifier[58,65] name="console"
                        property: Identifier[66,69] name="log"
                      arguments[0]: Identifier[70,71] name="b"
                      arguments[1]: Identifier[73,74] name="b"
  body[1]: ExpressionStatement[90,236]
    expression: CallExpression[90,235]
      callee: FunctionExpression[91,232]
        body: BlockStatement[103,232]
          body[0]: ExpressionStatement[106,161]
            expression: CallExpression[106,160]
              callee: FunctionExpression[107,157]
                body: BlockStatement[119,157]
                  body[0]: VariableDeclaration[123,133] kind="var"
                    declarations: VariableDeclarator[127,132]
                      id: Identifier[127,128] name="b"
                      init: Identifier[131,132] name="c"
                  body[1]: ExpressionStatement[136,154]
                    expression: CallExpression[136,153]
                      callee: MemberExpression[136,147]
                        object: Identifier[136,143] name="console"
                        property: Identifier[144,147] name="log"
                      arguments[0]: Identifier[148,149] name="b"
                      arguments[1]: Identifier[151,152] name="b"
          body[1]: VariableDeclaration[163,173] kind="var"
            declarations: VariableDeclarator[167,172]
              id: Identifier[167,168] name="c"
              init: Literal[171,172] value=2 raw="2"
          body[2]: ExpressionStatement[175,230]
            expression: CallExpression[175,229]
              callee: FunctionExpression[176,226]
                body: BlockStatement[188,226]
                  body[0]: VariableDeclaration[192,202] kind="var"
                    declarations: VariableDeclarator[196,201]
                      id: Identifier[196,197] name="b"
                      init: Identifier[200,201] name="c"
                  body[1]: ExpressionStatement[205,223]
                    expression: CallExpression[205,222]
                      callee: MemberExpression[205,216]
                        object: Identifier[205,212] name="console"
                        property: Identifier[213,216] name="log"
                      arguments[0]: Identifier[217,218] name="b"
                      arguments[1]: Identifier[220,221] name="b"
  body[2]: ExpressionStatement[237,363]
    expression: CallExpression[237,362]
      callee: FunctionExpression[238,359]
        body: BlockStatement[250,359]
          body[0]: VariableDeclaration[253,265] kind="var"
            declarations: VariableDeclarator[257,264]
              id: Identifier[257,258] name="d"
              init: Literal[261,264] value="s" raw="\"s\""
          body[1]: FunctionDeclaration[267,348]
            id: Identifier[276,280] name="late"
            body: BlockStatement[283,348]
              body: ExpressionStatement[287,345]
                expression: CallExpression[287,344]
                  callee: FunctionExpression[288,341]
                    body: BlockStatement[300,341]
                      body[0]: VariableDeclaration[305,315] kind="var"
                        declarations: VariableDeclarator[309,314]
                          id: Identifier[309,310] name="b"
                          init: Identifier[313,314] name="d"
                      body[1]: ExpressionStatement[319,337]
                        expression: CallExpression[319,336]
                          callee: MemberExpression[319,330]
                            object: Identifier[319,326] name="console"
                            property: Identifier[327,330] name="log"
                          arguments[0]: Identifier[331,332] name="b"
                          arguments[1]: Identifier[334,335] name="b"
          body[2]: ExpressionStatement[350,357]
            expression: CallExpression[350,356]
              callee: Identifier[350,354] name="late"
  body[3]: ExpressionStatement[364,474]
    expression: CallExpression[364,473]
      callee: FunctionExpression[365,470]
        body: BlockStatement[377,470]
          body[0]: VariableDeclaration[380,390] kind="var"
            declarations: VariableDeclarator[384,389]
              id: Identifier[384,385] name="e"
              init: Literal[388,389] value=3 raw="3"
          body[1]: ExpressionStatement[392,468]
            expression: CallExpression[392,467]
              callee: FunctionExpression[393,464]
                body: BlockStatement[405,464]
                  body[0]: ExpressionStatement[409,427]
                    expression: CallExpression[409,426]
                      callee: Identifier[409,413] name="eval"
                      arguments: Literal[414,425] value="var e = 4" raw="\"var e = 4\""
                  body[1]: VariableDeclaration[430,440] kind="var"
                    declarations: VariableDeclarator[434,439]
                      id: Identifier[434,435] name="b"
                      init: Identifier[438,439] name="e"
                  body[2]: ExpressionStatement[443,461]
                    expression: CallExpression[443,460]
                      callee: MemberExpression[443,454]
                        object: Identifier[443,450] name="console"
                        property: Identifier[451,454] name="log"
                      arguments[0]: Identifier[455,456] name="b"
                      arguments[1]: Identifier[458,459] name="b"
  body[4]: ExpressionStatement[475,623]
    expression: CallExpression[475,622]
      callee: FunctionExpression[476,619]
        body: BlockStatement[488,619]
          body[0]: VariableDeclaration[491,501] kind="var"
            declarations: VariableDeclarator[495,500]
              id: Identifier[495,496] name="f"
              init: Literal[499,500] value=5 raw="5"
          body[1]: VariableDeclaration[503,569] kind="var"
            declarations: VariableDeclarator[507,568]
              id: Identifier[507,509] name="it"
              init: CallExpression[512,568]
                callee: FunctionExpression[513,565] generator
                  body: BlockStatement[526,565]
                    body[0]: VariableDeclaration[530,540] kind="var"
                      declarations: VariableDeclarator[534,539]
                        id: Identifier[534,535] name="b"
                        init: Identifier[538,539] name="f"
                    body[1]: ExpressionStatement[543,551]
                      expression: YieldExpression[543,550]
                        argument: Identifier[549,550] name="b"
                    body[2]: ExpressionStatement[554,562]
                      expression: YieldExpression[554,561]
                        argument: Identifier[560,561] name="b"
          body[2]: ExpressionStatement[571,617]
            expression: CallExpression[571,616]
              callee: MemberExpression[571,582]
                object: Identifier[571,578] name="console"
                property: Identifier[579,582] name="log"
              arguments[0]: MemberExpression[583,598]
                object: CallExpression[583,592]
                  callee: MemberExpression[583,590]
                    object: Identifier[583,585] name="it"
                    property: Identifier[586,590] name="next"
                property: Identifier[593,598] name="value"
              arguments[1]: MemberExpression[600,615]
                object: CallExpression[600,609]
                  callee: MemberExpression[600,607]
                    object: Identifier[600,602] name="it"
                    property: Identifier[603,607] name="next"
                property: Identifier[610,615] name="value"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    var a = 1;
    (
      function () {
        var b = a;
        console.log(b, b);
      }
    )();
  }
)();
(
  function () {
    (
      function () {
        var b = c;
        console.log(b, b);
      }
    )();
    var c = 2;
    (
      function () {
        var b = c;
        console.log(b, b);
      }
    )();
  }
)();
(
  function () {
    var d = "s";
    function late() {
      (
        function () {
          var b = d;
          console.log(b, b);
        }
      )();
    }
    late();
  }
)();
(
  function () {
    var e = 3;
    (
      function () {
        eval("var e = 4");
        var b = e;
        console.log(b, b);
      }
    )();
  }
)();
(
  function () {
    var f = 5;
    var it =
      function* () {
        var b = f;
        yield b;
        yield b;
      }();
    console.log(it.next().value, it.next().value);
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){var a=1;(function(){var b=a;console.log(b,b)})()})();(function(){(function(){var b=c;console.log(b,b)})();var c=2;(function(){var b=c;console.log(b,b)})()})();(function(){var d="s";function late(){(function(){var b=d;console.log(b,b)})()}late()})();(function(){var e=3;(function(){eval("var e = 4");var b=e;console.log(b,b)})()})();(function(){var f=5;var it=function*(){var b=f;yield b;yield b}();console.log(it.next().value,it.next().value)})();
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log(1,1),function(){var b=c;console.log(b,b);var c=2;console.log(2,2)}();var b="s";console.log(b,b),function(){var e=3;!function(){eval("var e = 4");var b=e;console.log(b,b)}()}(),function(){var it=function*(){yield 5,yield 5}();console.log(it.next().value,it.next().value)}();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
console.log(1,1),function(){var b=c;console.log(b,b);var c=2;console.log(2,2)}();var b="s";console.log(b,b),function(){var e=3;!function(){eval("var e = 4");var b=e;console.log(b,b)}()}(),function(){var it=function*(){yield 5,yield 5}();console.log(it.next().value,it.next().value)}();
```

## prints {"mode":"copy"}: code

```
(function () {
	var a = 1;
	(function () {
		var b = a;
		console.log(b, b);
	})();
})();
(function () {
	(function () {
		var b = c;
		console.log(b, b);
	})();
	var c = 2;
	(function () {
		var b = c;
		console.log(b, b);
	})();
})();
(function () {
	var d = "s";
	function late() {
		(function () {
			var b = d;
			console.log(b, b);
		})();
	}
	late();
})();
(function () {
	var e = 3;
	(function () {
		eval("var e = 4");
		var b = e;
		console.log(b, b);
	})();
})();
(function () {
	var f = 5;
	var it = (function* () {
		var b = f;
		yield b;
		yield b;
	})();
	console.log(it.next().value, it.next().value);
})();

```
