## tokenizes: tokens

```
comment[0,71|2,71|0,2]// var[72,75] name[76,77] =[78,79] {[80,81] name[82,83] :[83,84] string[85,91|86,90]="PASS" }[92,93] ;[93,94] ([95,96] function[96,104] ([105,106] )[106,107] {[108,109] function[111,119] name[120,121] ([121,122] )[122,123] {[124,125] var[128,131] name[132,133] =[134,135] name[136,137] ;[137,138] name[141,148] .[148,149] name[149,152] ([152,153] name[153,154] .[154,155] name[155,156] )[156,157] ;[157,158] }[160,161] name[163,164] ([164,165] )[165,166] ;[166,167] }[168,169] )[169,170] ([170,171] )[171,172] ;[172,173] ([174,175] function[175,183] ([184,185] )[185,186] {[187,188] function[190,198] name[199,200] ([200,201] )[201,202] {[203,204] var[207,210] {[211,212] name[213,214] :[214,215] name[216,217] }[218,219] =[220,221] name[222,223] ;[223,224] name[227,234] .[234,235] name[235,238] ([238,239] name[239,240] )[240,241] ;[241,242] }[244,245] name[247,248] ([248,249] )[249,250] ,[250,251] name[252,259] .[259,260] name[260,263] ([263,264] string[264,271|265,270]="after" )[271,272] ;[272,273] }[274,275] )[275,276] ([276,277] )[277,278] ;[278,279] ([280,281] function[281,289] ([290,291] )[291,292] {[293,294] function[296,304] name[305,306] ([306,307] )[307,308] {[309,310] var[313,316] name[317,318] =[319,320] name[321,322] ;[322,323] return[326,332] name[333,334] .[334,335] name[335,336] ;[336,337] }[339,340] name[342,343] ([343,344] )[344,345] ?[346,347] name[348,355] .[355,356] name[356,359] ([359,360] string[360,368|361,367]="truthy" )[368,369] :[370,371] name[372,379] .[379,380] name[380,383] ([383,384] string[384,391|385,390]="falsy" )[391,392] ;[392,393] }[394,395] )[395,396] ([396,397] )[397,398] ;[398,399] ([400,401] function[401,409] ([410,411] )[411,412] {[413,414] function[416,424] name[425,430] ([430,431] )[431,432] {[433,434] var[437,440] name[441,442] =[443,444] name[445,450] .[450,451] name[451,455] ;[455,456] name[459,466] .[466,467] name[467,470] ([470,471] name[471,472] )[472,473] ;[473,474] }[476,477] name[479,484] ([484,485] )[485,486] ;[486,487] }[488,489] )[489,490] ([490,491] )[491,492] ;[492,493] comment[494,574|496,574|494,496]// ([575,576] function[576,584] ([585,586] name[586,587] )[587,588] {[589,590] ([592,593] function[593,601] ([602,603] )[603,604] {[605,606] name[609,616] ([616,617] )[617,618] ;[618,619] }[621,622] )[622,623] ([623,624] )[624,625] ;[625,626] function[628,636] name[637,644] ([644,645] )[645,646] {[647,648] name[651,656] ([656,657] name[657,658] )[658,659] ;[659,660] }[662,663] }[664,665] )[665,666] ([666,667] string[667,681|668,680]="Hello World!" )[681,682] ;[682,683] function[684,692] name[693,698] ([698,699] name[699,700] )[700,701] {[702,703] if[705,707] ([708,709] !/~[709,710] name[710,711] .[711,712] name[712,713] )[713,714] {[715,716] name[719,726] .[726,727] name[727,730] ([730,731] name[731,732] )[732,733] ;[733,734] }[736,737] }[738,739] end=740
```

## parses: tree

```
Program[0,740] sourceType="module"
  body[0]: VariableDeclaration[72,94] kind="var"
    declarations: VariableDeclarator[76,93]
      id: Identifier[76,77] name="o"
      init: ObjectExpression[80,93]
        properties: Property[82,91] kind="init"
          key: Identifier[82,83] name="a"
          value: Literal[85,91] value="PASS" raw="\"PASS\""
  body[1]: ExpressionStatement[95,173]
    expression: CallExpression[95,172]
      callee: FunctionExpression[96,169]
        body: BlockStatement[108,169]
          body[0]: FunctionDeclaration[111,161]
            id: Identifier[120,121] name="f"
            body: BlockStatement[124,161]
              body[0]: VariableDeclaration[128,138] kind="var"
                declarations: VariableDeclarator[132,137]
                  id: Identifier[132,133] name="x"
                  init: Identifier[136,137] name="o"
              body[1]: ExpressionStatement[141,158]
                expression: CallExpression[141,157]
                  callee: MemberExpression[141,152]
                    object: Identifier[141,148] name="console"
                    property: Identifier[149,152] name="log"
                  arguments: MemberExpression[153,156]
                    object: Identifier[153,154] name="x"
                    property: Identifier[155,156] name="a"
          body[1]: ExpressionStatement[163,167]
            expression: CallExpression[163,166]
              callee: Identifier[163,164] name="f"
  body[2]: ExpressionStatement[174,279]
    expression: CallExpression[174,278]
      callee: FunctionExpression[175,275]
        body: BlockStatement[187,275]
          body[0]: FunctionDeclaration[190,245]
            id: Identifier[199,200] name="f"
            body: BlockStatement[203,245]
              body[0]: VariableDeclaration[207,224] kind="var"
                declarations: VariableDeclarator[211,223]
                  id: ObjectPattern[211,219]
                    properties: Property[213,217] kind="init"
                      key: Identifier[213,214] name="a"
                      value: Identifier[216,217] name="x"
                  init: Identifier[222,223] name="o"
              body[1]: ExpressionStatement[227,242]
                expression: CallExpression[227,241]
                  callee: MemberExpression[227,238]
                    object: Identifier[227,234] name="console"
                    property: Identifier[235,238] name="log"
                  arguments: Identifier[239,240] name="x"
          body[1]: ExpressionStatement[247,273]
            expression: SequenceExpression[247,272]
              expressions[0]: CallExpression[247,250]
                callee: Identifier[247,248] name="f"
              expressions[1]: CallExpression[252,272]
                callee: MemberExpression[252,263]
                  object: Identifier[252,259] name="console"
                  property: Identifier[260,263] name="log"
                arguments: Literal[264,271] value="after" raw="\"after\""
  body[3]: ExpressionStatement[280,399]
    expression: CallExpression[280,398]
      callee: FunctionExpression[281,395]
        body: BlockStatement[293,395]
          body[0]: FunctionDeclaration[296,340]
            id: Identifier[305,306] name="f"
            body: BlockStatement[309,340]
              body[0]: VariableDeclaration[313,323] kind="var"
                declarations: VariableDeclarator[317,322]
                  id: Identifier[317,318] name="x"
                  init: Identifier[321,322] name="o"
              body[1]: ReturnStatement[326,337]
                argument: MemberExpression[333,336]
                  object: Identifier[333,334] name="x"
                  property: Identifier[335,336] name="a"
          body[1]: ExpressionStatement[342,393]
            expression: ConditionalExpression[342,392]
              test: CallExpression[342,345]
                callee: Identifier[342,343] name="f"
              consequent: CallExpression[348,369]
                callee: MemberExpression[348,359]
                  object: Identifier[348,355] name="console"
                  property: Identifier[356,359] name="log"
                arguments: Literal[360,368] value="truthy" raw="\"truthy\""
              alternate: CallExpression[372,392]
                callee: MemberExpression[372,383]
                  object: Identifier[372,379] name="console"
                  property: Identifier[380,383] name="log"
                arguments: Literal[384,391] value="falsy" raw="\"falsy\""
  body[4]: ExpressionStatement[400,493]
    expression: CallExpression[400,492]
      callee: FunctionExpression[401,489]
        body: BlockStatement[413,489]
          body[0]: FunctionDeclaration[416,477]
            id: Identifier[425,430] name="named"
            body: BlockStatement[433,477]
              body[0]: VariableDeclaration[437,456] kind="var"
                declarations: VariableDeclarator[441,455]
                  id: Identifier[441,442] name="x"
                  init: MemberExpression[445,455]
                    object: Identifier[445,450] name="named"
                    property: Identifier[451,455] name="name"
              body[1]: ExpressionStatement[459,474]
                expression: CallExpression[459,473]
                  callee: MemberExpression[459,470]
                    object: Identifier[459,466] name="console"
                    property: Identifier[467,470] name="log"
                  arguments: Identifier[471,472] name="x"
          body[1]: ExpressionStatement[479,487]
            expression: CallExpression[479,486]
              callee: Identifier[479,484] name="named"
  body[5]: ExpressionStatement[575,683]
    expression: CallExpression[575,682]
      callee: FunctionExpression[576,665]
        params: Identifier[586,587] name="A"
        body: BlockStatement[589,665]
          body[0]: ExpressionStatement[592,626]
            expression: CallExpression[592,625]
              callee: FunctionExpression[593,622]
                body: BlockStatement[605,622]
                  body: ExpressionStatement[609,619]
                    expression: CallExpression[609,618]
                      callee: Identifier[609,616] name="doPrint"
          body[1]: FunctionDeclaration[628,663]
            id: Identifier[637,644] name="doPrint"
            body: BlockStatement[647,663]
              body: ExpressionStatement[651,660]
                expression: CallExpression[651,659]
                  callee: Identifier[651,656] name="print"
                  arguments: Identifier[657,658] name="A"
      arguments: Literal[667,681] value="Hello World!" raw="\"Hello World!\""
  body[6]: FunctionDeclaration[684,739]
    id: Identifier[693,698] name="print"
    params: Identifier[699,700] name="A"
    body: BlockStatement[702,739]
      body: IfStatement[705,737]
        test: UnaryExpression[709,713] prefix operator="!"
          argument: MemberExpression[710,713]
            object: Identifier[710,711] name="A"
            property: Identifier[712,713] name="x"
        consequent: BlockStatement[715,737]
          body: ExpressionStatement[719,734]
            expression: CallExpression[719,733]
              callee: MemberExpression[719,730]
                object: Identifier[719,726] name="console"
                property: Identifier[727,730] name="log"
              arguments: Identifier[731,732] name="A"
```

## prints {"mode":"beautify"}: code

```
var o = { a: "PASS" };
(
  function() {
    function f() {
      var x = o;
      console.log(x.a);
    }
    f();
  }
)();
(
  function() {
    function f() {
      var { a: x } = o;
      console.log(x);
    }
    f(), console.log("after");
  }
)();
(
  function() {
    function f() {
      var x = o;
      return x.a;
    }
    f() ? console.log("truthy") : console.log("falsy");
  }
)();
(
  function() {
    function named() {
      var x = named.name;
      console.log(x);
    }
    named();
  }
)();
(
  function(A) {
    (
      function() {
        doPrint();
      }
    )();
    function doPrint() {
      print(A);
    }
  }
)("Hello World!");
function print(A) {
  if (!A.x) {
    console.log(A);
  }
}
```

## prints {"mode":"minify"}: code

```
var o={a:"PASS"};(function(){function f(){var x=o;console.log(x.a)}f()})();(function(){function f(){var{a:x}=o;console.log(x)}f(),console.log("after")})();(function(){function f(){var x=o;return x.a}f()?console.log("truthy"):console.log("falsy")})();(function(){function named(){var x=named.name;console.log(x)}named()})();(function(A){(function(){doPrint()})();function doPrint(){print(A)}})("Hello World!");function print(A){if(!A.x){console.log(A)}}
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var o={a:"PASS"};console.log(o.a);(function(){var{a:x}=o;console.log(x)})(),console.log("after");o.a?console.log("truthy"):console.log("falsy"),function(){function named(){console.log(named.name)}named()}();(function(){(function(A){A.x||console.log("Hello World!")})("Hello World!")})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var o={a:"PASS"};console.log(o.a);(function(){var{a:x}=o;console.log(x)})(),console.log("after");o.a?console.log("truthy"):console.log("falsy"),function(){function named(){console.log(named.name)}named()}(),print("Hello World!");function print(A){A.x||console.log(A)}
```

## prints {"mode":"copy"}: code

```
// A statement calling a function moved to its one read opens with `!`.
var o = { a: "PASS" };
(function () {
	function f() {
		var x = o;
		console.log(x.a);
	}
	f();
})();
(function () {
	function f() {
		var { a: x } = o;
		console.log(x);
	}
	f(), console.log("after");
})();
(function () {
	function f() {
		var x = o;
		return x.a;
	}
	f() ? console.log("truthy") : console.log("falsy");
})();
(function () {
	function named() {
		var x = named.name;
		console.log(x);
	}
	named();
})();
// A call printing in the place of an unread call opens no statement of its own.
(function (A) {
	(function () {
		doPrint();
	})();
	function doPrint() {
		print(A);
	}
})("Hello World!");
function print(A) {
	if (!A.x) {
		console.log(A);
	}
}

```
