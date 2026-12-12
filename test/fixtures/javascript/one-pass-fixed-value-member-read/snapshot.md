## tokenizes: tokens

```
comment[0,69|2,69|0,2]// function[70,78] name[79,86] ([86,87] )[87,88] {[89,90] var[92,95] name[96,97] =[98,99] {[100,101] name[102,103] :[103,104] num[105,106] }[107,108] ;[108,109] name[111,112] .[112,113] name[113,114] ;[114,115] name[117,118] .[118,119] name[119,120] ;[120,121] return[123,129] name[130,131] ;[131,132] }[133,134] name[135,142] .[142,143] name[143,146] ([146,147] name[147,154] ([154,155] )[155,156] .[156,157] name[157,158] )[158,159] ;[159,160] function[161,169] name[170,178] ([178,179] )[179,180] {[181,182] class[184,189] name[190,191] {[192,193] }[193,194] name[196,197] .[197,198] name[198,201] ;[201,202] function[204,212] name[213,214] ([214,215] )[215,216] {[217,218] }[218,219] name[221,222] .[222,223] name[223,226] ;[226,227] name[229,232] name[233,234] =[235,236] string[237,242|238,241]="abc" ;[242,243] name[245,246] .[246,247] name[247,250] ;[250,251] return[253,259] [[260,261] typeof[261,267] name[268,269] ,[269,270] typeof[271,277] name[278,279] ,[279,280] name[281,282] ][282,283] ;[283,284] }[285,286] name[287,294] .[294,295] name[295,298] ([298,299] name[299,307] ([307,308] )[308,309] .[309,310] name[310,314] ([314,315] )[315,316] )[316,317] ;[317,318] comment[319,389|321,389|319,321]// function[390,398] name[399,404] ([404,405] )[405,406] {[407,408] try[410,413] {[414,415] name[418,419] .[419,420] name[420,421] ;[421,422] name[425,432] .[432,433] name[433,436] ([436,437] string[437,443|438,442]="read" )[443,444] ;[444,445] }[447,448] catch[449,454] ([455,456] name[456,457] )[457,458] {[459,460] name[463,470] .[470,471] name[471,474] ([474,475] name[475,476] .[476,477] name[477,481] )[481,482] ;[482,483] }[485,486] var[488,491] name[492,493] =[494,495] {[496,497] }[497,498] ;[498,499] return[501,507] name[508,509] ;[509,510] }[511,512] name[513,518] ([518,519] )[519,520] ;[520,521] name[522,527] ([527,528] )[528,529] ;[529,530] function[531,539] name[540,547] ([547,548] )[548,549] {[550,551] function[553,561] name[562,566] ([566,567] )[567,568] {[569,570] return[573,579] name[580,581] .[581,582] name[582,583] ;[583,584] }[586,587] try[589,592] {[593,594] name[597,601] ([601,602] )[602,603] ;[603,604] }[606,607] catch[608,613] ([614,615] name[615,616] )[616,617] {[618,619] name[622,629] .[629,630] name[630,633] ([633,634] name[634,635] .[635,636] name[636,640] )[640,641] ;[641,642] }[644,645] name[647,650] name[651,652] =[653,654] {[655,656] }[656,657] ;[657,658] return[660,666] name[667,668] ;[668,669] }[670,671] name[672,679] ([679,680] )[680,681] ;[681,682] name[683,690] ([690,691] )[691,692] ;[692,693] function[694,702] name[703,709] ([709,710] )[710,711] {[712,713] var[715,718] name[719,720] =[721,722] {[723,724] name[727,730] name[731,732] ([732,733] )[733,734] {[735,736] name[740,747] .[747,748] name[748,751] ([751,752] string[752,760|753,759]="getter" )[760,761] ;[761,762] }[765,766] }[768,769] ;[769,770] name[772,773] .[773,774] name[774,775] ;[775,776] return[778,784] name[785,786] ;[786,787] }[788,789] name[790,796] ([796,797] )[797,798] ;[798,799] name[800,806] ([806,807] )[807,808] ;[808,809] end=810
```

## parses: tree

```
Program[0,810] sourceType="module"
  body[0]: FunctionDeclaration[70,134]
    id: Identifier[79,86] name="literal"
    body: BlockStatement[89,134]
      body[0]: VariableDeclaration[92,109] kind="var"
        declarations: VariableDeclarator[96,108]
          id: Identifier[96,97] name="o"
          init: ObjectExpression[100,108]
            properties: Property[102,106] kind="init"
              key: Identifier[102,103] name="a"
              value: Literal[105,106] value=1 raw="1"
      body[1]: ExpressionStatement[111,115]
        expression: MemberExpression[111,114]
          object: Identifier[111,112] name="o"
          property: Identifier[113,114] name="b"
      body[2]: ExpressionStatement[117,121]
        expression: MemberExpression[117,120]
          object: Identifier[117,118] name="o"
          property: Identifier[119,120] name="c"
      body[3]: ReturnStatement[123,132]
        argument: Identifier[130,131] name="o"
  body[1]: ExpressionStatement[135,160]
    expression: CallExpression[135,159]
      callee: MemberExpression[135,146]
        object: Identifier[135,142] name="console"
        property: Identifier[143,146] name="log"
      arguments: MemberExpression[147,158]
        object: CallExpression[147,156]
          callee: Identifier[147,154] name="literal"
        property: Identifier[157,158] name="a"
  body[2]: FunctionDeclaration[161,286]
    id: Identifier[170,178] name="declared"
    body: BlockStatement[181,286]
      body[0]: ClassDeclaration[184,194]
        id: Identifier[190,191] name="C"
        body: ClassBody[192,194]
      body[1]: ExpressionStatement[196,202]
        expression: MemberExpression[196,201]
          object: Identifier[196,197] name="C"
          property: Identifier[198,201] name="bar"
      body[2]: FunctionDeclaration[204,219]
        id: Identifier[213,214] name="f"
        body: BlockStatement[217,219]
      body[3]: ExpressionStatement[221,227]
        expression: MemberExpression[221,226]
          object: Identifier[221,222] name="f"
          property: Identifier[223,226] name="baz"
      body[4]: VariableDeclaration[229,243] kind="let"
        declarations: VariableDeclarator[233,242]
          id: Identifier[233,234] name="s"
          init: Literal[237,242] value="abc" raw="\"abc\""
      body[5]: ExpressionStatement[245,251]
        expression: MemberExpression[245,250]
          object: Identifier[245,246] name="s"
          property: Identifier[247,250] name="qux"
      body[6]: ReturnStatement[253,284]
        argument: ArrayExpression[260,283]
          elements[0]: UnaryExpression[261,269] prefix operator="typeof"
            argument: Identifier[268,269] name="C"
          elements[1]: UnaryExpression[271,279] prefix operator="typeof"
            argument: Identifier[278,279] name="f"
          elements[2]: Identifier[281,282] name="s"
  body[3]: ExpressionStatement[287,318]
    expression: CallExpression[287,317]
      callee: MemberExpression[287,298]
        object: Identifier[287,294] name="console"
        property: Identifier[295,298] name="log"
      arguments: CallExpression[299,316]
        callee: MemberExpression[299,314]
          object: CallExpression[299,309]
            callee: Identifier[299,307] name="declared"
          property: Identifier[310,314] name="join"
  body[4]: FunctionDeclaration[390,512]
    id: Identifier[399,404] name="early"
    body: BlockStatement[407,512]
      body[0]: TryStatement[410,486]
        block: BlockStatement[414,448]
          body[0]: ExpressionStatement[418,422]
            expression: MemberExpression[418,421]
              object: Identifier[418,419] name="o"
              property: Identifier[420,421] name="b"
          body[1]: ExpressionStatement[425,445]
            expression: CallExpression[425,444]
              callee: MemberExpression[425,436]
                object: Identifier[425,432] name="console"
                property: Identifier[433,436] name="log"
              arguments: Literal[437,443] value="read" raw="\"read\""
        handler: CatchClause[449,486]
          param: Identifier[456,457] name="e"
          body: BlockStatement[459,486]
            body: ExpressionStatement[463,483]
              expression: CallExpression[463,482]
                callee: MemberExpression[463,474]
                  object: Identifier[463,470] name="console"
                  property: Identifier[471,474] name="log"
                arguments: MemberExpression[475,481]
                  object: Identifier[475,476] name="e"
                  property: Identifier[477,481] name="name"
      body[1]: VariableDeclaration[488,499] kind="var"
        declarations: VariableDeclarator[492,498]
          id: Identifier[492,493] name="o"
          init: ObjectExpression[496,498]
      body[2]: ReturnStatement[501,510]
        argument: Identifier[508,509] name="o"
  body[5]: ExpressionStatement[513,521]
    expression: CallExpression[513,520]
      callee: Identifier[513,518] name="early"
  body[6]: ExpressionStatement[522,530]
    expression: CallExpression[522,529]
      callee: Identifier[522,527] name="early"
  body[7]: FunctionDeclaration[531,671]
    id: Identifier[540,547] name="closure"
    body: BlockStatement[550,671]
      body[0]: FunctionDeclaration[553,587]
        id: Identifier[562,566] name="read"
        body: BlockStatement[569,587]
          body: ReturnStatement[573,584]
            argument: MemberExpression[580,583]
              object: Identifier[580,581] name="o"
              property: Identifier[582,583] name="b"
      body[1]: TryStatement[589,645]
        block: BlockStatement[593,607]
          body: ExpressionStatement[597,604]
            expression: CallExpression[597,603]
              callee: Identifier[597,601] name="read"
        handler: CatchClause[608,645]
          param: Identifier[615,616] name="e"
          body: BlockStatement[618,645]
            body: ExpressionStatement[622,642]
              expression: CallExpression[622,641]
                callee: MemberExpression[622,633]
                  object: Identifier[622,629] name="console"
                  property: Identifier[630,633] name="log"
                arguments: MemberExpression[634,640]
                  object: Identifier[634,635] name="e"
                  property: Identifier[636,640] name="name"
      body[2]: VariableDeclaration[647,658] kind="let"
        declarations: VariableDeclarator[651,657]
          id: Identifier[651,652] name="o"
          init: ObjectExpression[655,657]
      body[3]: ReturnStatement[660,669]
        argument: Identifier[667,668] name="o"
  body[8]: ExpressionStatement[672,682]
    expression: CallExpression[672,681]
      callee: Identifier[672,679] name="closure"
  body[9]: ExpressionStatement[683,693]
    expression: CallExpression[683,692]
      callee: Identifier[683,690] name="closure"
  body[10]: FunctionDeclaration[694,789]
    id: Identifier[703,709] name="getter"
    body: BlockStatement[712,789]
      body[0]: VariableDeclaration[715,770] kind="var"
        declarations: VariableDeclarator[719,769]
          id: Identifier[719,720] name="o"
          init: ObjectExpression[723,769]
            properties: Property[727,766] kind="get"
              key: Identifier[731,732] name="b"
              value: FunctionExpression[732,766]
                body: BlockStatement[735,766]
                  body: ExpressionStatement[740,762]
                    expression: CallExpression[740,761]
                      callee: MemberExpression[740,751]
                        object: Identifier[740,747] name="console"
                        property: Identifier[748,751] name="log"
                      arguments: Literal[752,760] value="getter" raw="\"getter\""
      body[1]: ExpressionStatement[772,776]
        expression: MemberExpression[772,775]
          object: Identifier[772,773] name="o"
          property: Identifier[774,775] name="b"
      body[2]: ReturnStatement[778,787]
        argument: Identifier[785,786] name="o"
  body[11]: ExpressionStatement[790,799]
    expression: CallExpression[790,798]
      callee: Identifier[790,796] name="getter"
  body[12]: ExpressionStatement[800,809]
    expression: CallExpression[800,808]
      callee: Identifier[800,806] name="getter"
```

## prints {"mode":"beautify"}: code

```
function literal() {
  var o = { a: 1 };
  o.b;
  o.c;
  return o;
}
console.log(literal().a);
function declared() {
  class C {}
  C.bar;
  function f() {}
  f.baz;
  let s = "abc";
  s.qux;
  return [typeof C, typeof f, s];
}
console.log(declared().join());
function early() {
  try {
    o.b;
    console.log("read");
  } catch (e) {
    console.log(e.name);
  }
  var o = {};
  return o;
}
early();
early();
function closure() {
  function read() {
    return o.b;
  }
  try {
    read();
  } catch (e) {
    console.log(e.name);
  }
  let o = {};
  return o;
}
closure();
closure();
function getter() {
  var o =
    {
      get b() {
        console.log("getter");
      }
    };
  o.b;
  return o;
}
getter();
getter();
```

## prints {"mode":"minify"}: code

```
function literal(){var o={a:1};o.b;o.c;return o}console.log(literal().a);function declared(){class C{}C.bar;function f(){}f.baz;let s="abc";s.qux;return[typeof C,typeof f,s]}console.log(declared().join());function early(){try{o.b;console.log("read")}catch(e){console.log(e.name)}var o={};return o}early();early();function closure(){function read(){return o.b}try{read()}catch(e){console.log(e.name)}let o={};return o}closure();closure();function getter(){var o={get b(){console.log("getter")}};o.b;return o}getter();getter();
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log(function(){var o={a:1};return o.b,o.c,o}().a),console.log(function(){class C{}function f(){}return[typeof C,typeof f,"abc"]}().join());function early(){try{o.b,console.log("read")}catch(e){console.log(e.name)}var o={};return o}early(),early();function closure(){try{o.b}catch(e){console.log(e.name)}let o={};return o}closure(),closure();function getter(){var o={get b(){console.log("getter")}};return o.b,o}getter(),getter();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function literal(){var o={a:1};return o.b,o.c,o}console.log(literal().a);function declared(){class C{}function f(){}return[typeof C,typeof f,"abc"]}console.log(declared().join());function early(){try{o.b,console.log("read")}catch(e){console.log(e.name)}var o={};return o}early(),early();function closure(){try{o.b}catch(e){console.log(e.name)}let o={};return o}closure(),closure();function getter(){var o={get b(){console.log("getter")}};return o.b,o}getter(),getter();
```

## prints {"mode":"copy"}: code

```
// A read of a property of what a constant always holds runs nothing.
function literal() {
	var o = { a: 1 };
	o.b;
	o.c;
	return o;
}
console.log(literal().a);
function declared() {
	class C {}
	C.bar;
	function f() {}
	f.baz;
	let s = "abc";
	s.qux;
	return [typeof C, typeof f, s];
}
console.log(declared().join());
// Unset, read in a closure or with a getter it may throw or run code.
function early() {
	try {
		o.b;
		console.log("read");
	} catch (e) {
		console.log(e.name);
	}
	var o = {};
	return o;
}
early();
early();
function closure() {
	function read() {
		return o.b;
	}
	try {
		read();
	} catch (e) {
		console.log(e.name);
	}
	let o = {};
	return o;
}
closure();
closure();
function getter() {
	var o = {
		get b() {
			console.log("getter");
		}
	};
	o.b;
	return o;
}
getter();
getter();

```
