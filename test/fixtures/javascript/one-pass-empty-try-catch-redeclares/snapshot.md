## tokenizes: tokens

```
comment[0,76|2,76|0,2]// comment[77,150|79,150|77,79]// var[151,154] name[155,156] =[157,158] num[159,160] ;[160,161] !/~[162,163] ([163,164] function[164,172] ([173,174] )[174,175] {[176,177] try[179,182] {[183,184] if[187,189] ([190,191] false[191,196] )[196,197] throw[198,203] name[204,205] ;[205,206] }[208,209] catch[210,215] ([216,217] name[217,218] )[218,219] {[220,221] var[224,227] name[228,229] =[230,231] num[232,233] ;[233,234] name[237,244] .[244,245] name[245,248] ([248,249] string[249,255|250,254]="FAIL" )[255,256] ;[256,257] }[259,260] finally[261,268] {[269,270] name[273,274] =[275,276] num[277,278] ;[278,279] name[282,289] .[289,290] name[290,293] ([293,294] string[294,300|295,299]="PASS" )[300,301] ;[301,302] }[304,305] }[306,307] )[307,308] ([308,309] )[309,310] ;[310,311] name[312,319] .[319,320] name[320,323] ([323,324] name[324,325] )[325,326] ;[326,327] function[328,336] name[337,344] ([344,345] )[345,346] {[347,348] try[350,353] {[354,355] }[357,358] catch[359,364] ([365,366] name[366,367] )[367,368] {[369,370] var[373,376] name[377,378] =[379,380] num[381,382] ;[382,383] var[386,389] name[390,391] =[392,393] num[394,395] ;[395,396] }[398,399] name[401,408] .[408,409] name[409,412] ([412,413] name[413,414] )[414,415] ;[415,416] }[417,418] name[419,426] ([426,427] )[427,428] ;[428,429] function[430,438] name[439,443] ([443,444] )[444,445] {[446,447] try[449,452] {[453,454] }[456,457] catch[458,463] ([464,465] name[465,466] )[466,467] {[468,469] var[472,475] name[476,477] =[478,479] num[480,481] ;[481,482] }[484,485] return[487,493] typeof[494,500] name[501,502] ;[502,503] }[504,505] name[506,513] .[513,514] name[514,517] ([517,518] name[518,522] ([522,523] )[523,524] )[524,525] ;[525,526] function[527,535] name[536,544] ([544,545] )[545,546] {[547,548] var[550,553] name[554,555] =[556,557] num[558,559] ;[559,560] try[562,565] {[566,567] }[569,570] catch[571,576] ([577,578] name[578,579] )[579,580] {[581,582] var[585,588] name[589,590] =[591,592] num[593,594] ;[594,595] }[597,598] return[600,606] name[607,608] ;[608,609] }[610,611] name[612,619] .[619,620] name[620,623] ([623,624] name[624,632] ([632,633] )[633,634] )[634,635] ;[635,636] function[637,645] name[646,654] ([654,655] )[655,656] {[657,658] try[660,663] {[664,665] }[667,668] catch[669,674] ([675,676] name[676,677] )[677,678] {[679,680] var[683,686] name[687,688] =[689,690] num[691,692] ;[692,693] }[695,696] return[698,704] function[705,713] ([714,715] )[715,716] {[717,718] return[721,727] name[728,729] ;[729,730] }[732,733] ;[733,734] }[735,736] name[737,744] .[744,745] name[745,748] ([748,749] name[749,757] ([757,758] )[758,759] ([759,760] )[760,761] )[761,762] ;[762,763] end=764
```

## parses: tree

```
Program[0,764] sourceType="module"
  body[0]: VariableDeclaration[151,161] kind="var"
    declarations: VariableDeclarator[155,160]
      id: Identifier[155,156] name="a"
      init: Literal[159,160] value=1 raw="1"
  body[1]: ExpressionStatement[162,311]
    expression: UnaryExpression[162,310] prefix operator="!"
      argument: CallExpression[163,310]
        callee: FunctionExpression[164,307]
          body: BlockStatement[176,307]
            body: TryStatement[179,305]
              block: BlockStatement[183,209]
                body: IfStatement[187,206]
                  test: Literal[191,196] value=false raw="false"
                  consequent: ThrowStatement[198,206]
                    argument: Identifier[204,205] name="x"
              handler: CatchClause[210,260]
                param: Identifier[217,218] name="a"
                body: BlockStatement[220,260]
                  body[0]: VariableDeclaration[224,234] kind="var"
                    declarations: VariableDeclarator[228,233]
                      id: Identifier[228,229] name="a"
                      init: Literal[232,233] value=2 raw="2"
                  body[1]: ExpressionStatement[237,257]
                    expression: CallExpression[237,256]
                      callee: MemberExpression[237,248]
                        object: Identifier[237,244] name="console"
                        property: Identifier[245,248] name="log"
                      arguments: Literal[249,255] value="FAIL" raw="\"FAIL\""
              finalizer: BlockStatement[269,305]
                body[0]: ExpressionStatement[273,279]
                  expression: AssignmentExpression[273,278] operator="="
                    left: Identifier[273,274] name="a"
                    right: Literal[277,278] value=3 raw="3"
                body[1]: ExpressionStatement[282,302]
                  expression: CallExpression[282,301]
                    callee: MemberExpression[282,293]
                      object: Identifier[282,289] name="console"
                      property: Identifier[290,293] name="log"
                    arguments: Literal[294,300] value="PASS" raw="\"PASS\""
  body[2]: ExpressionStatement[312,327]
    expression: CallExpression[312,326]
      callee: MemberExpression[312,323]
        object: Identifier[312,319] name="console"
        property: Identifier[320,323] name="log"
      arguments: Identifier[324,325] name="a"
  body[3]: FunctionDeclaration[328,418]
    id: Identifier[337,344] name="hoisted"
    body: BlockStatement[347,418]
      body[0]: TryStatement[350,399]
        block: BlockStatement[354,358]
        handler: CatchClause[359,399]
          param: Identifier[366,367] name="a"
          body: BlockStatement[369,399]
            body[0]: VariableDeclaration[373,383] kind="var"
              declarations: VariableDeclarator[377,382]
                id: Identifier[377,378] name="a"
                init: Literal[381,382] value=2 raw="2"
            body[1]: VariableDeclaration[386,396] kind="var"
              declarations: VariableDeclarator[390,395]
                id: Identifier[390,391] name="b"
                init: Literal[394,395] value=1 raw="1"
      body[1]: ExpressionStatement[401,416]
        expression: CallExpression[401,415]
          callee: MemberExpression[401,412]
            object: Identifier[401,408] name="console"
            property: Identifier[409,412] name="log"
          arguments: Identifier[413,414] name="b"
  body[4]: ExpressionStatement[419,429]
    expression: CallExpression[419,428]
      callee: Identifier[419,426] name="hoisted"
  body[5]: FunctionDeclaration[430,505]
    id: Identifier[439,443] name="read"
    body: BlockStatement[446,505]
      body[0]: TryStatement[449,485]
        block: BlockStatement[453,457]
        handler: CatchClause[458,485]
          param: Identifier[465,466] name="a"
          body: BlockStatement[468,485]
            body: VariableDeclaration[472,482] kind="var"
              declarations: VariableDeclarator[476,481]
                id: Identifier[476,477] name="a"
                init: Literal[480,481] value=2 raw="2"
      body[1]: ReturnStatement[487,503]
        argument: UnaryExpression[494,502] prefix operator="typeof"
          argument: Identifier[501,502] name="a"
  body[6]: ExpressionStatement[506,526]
    expression: CallExpression[506,525]
      callee: MemberExpression[506,517]
        object: Identifier[506,513] name="console"
        property: Identifier[514,517] name="log"
      arguments: CallExpression[518,524]
        callee: Identifier[518,522] name="read"
  body[7]: FunctionDeclaration[527,611]
    id: Identifier[536,544] name="shadowed"
    body: BlockStatement[547,611]
      body[0]: VariableDeclaration[550,560] kind="var"
        declarations: VariableDeclarator[554,559]
          id: Identifier[554,555] name="a"
          init: Literal[558,559] value=7 raw="7"
      body[1]: TryStatement[562,598]
        block: BlockStatement[566,570]
        handler: CatchClause[571,598]
          param: Identifier[578,579] name="a"
          body: BlockStatement[581,598]
            body: VariableDeclaration[585,595] kind="var"
              declarations: VariableDeclarator[589,594]
                id: Identifier[589,590] name="a"
                init: Literal[593,594] value=2 raw="2"
      body[2]: ReturnStatement[600,609]
        argument: Identifier[607,608] name="a"
  body[8]: ExpressionStatement[612,636]
    expression: CallExpression[612,635]
      callee: MemberExpression[612,623]
        object: Identifier[612,619] name="console"
        property: Identifier[620,623] name="log"
      arguments: CallExpression[624,634]
        callee: Identifier[624,632] name="shadowed"
  body[9]: FunctionDeclaration[637,736]
    id: Identifier[646,654] name="captured"
    body: BlockStatement[657,736]
      body[0]: TryStatement[660,696]
        block: BlockStatement[664,668]
        handler: CatchClause[669,696]
          param: Identifier[676,677] name="a"
          body: BlockStatement[679,696]
            body: VariableDeclaration[683,693] kind="var"
              declarations: VariableDeclarator[687,692]
                id: Identifier[687,688] name="a"
                init: Literal[691,692] value=2 raw="2"
      body[1]: ReturnStatement[698,734]
        argument: FunctionExpression[705,733]
          body: BlockStatement[717,733]
            body: ReturnStatement[721,730]
              argument: Identifier[728,729] name="a"
  body[10]: ExpressionStatement[737,763]
    expression: CallExpression[737,762]
      callee: MemberExpression[737,748]
        object: Identifier[737,744] name="console"
        property: Identifier[745,748] name="log"
      arguments: CallExpression[749,761]
        callee: CallExpression[749,759]
          callee: Identifier[749,757] name="captured"
```

## prints {"mode":"beautify"}: code

```
var a = 1;
!function() {
  try {
    if (false) throw x;
  } catch (a) {
    var a = 2;
    console.log("FAIL");
  } finally {
    a = 3;
    console.log("PASS");
  }
}();
console.log(a);
function hoisted() {
  try {} catch (a) {
    var a = 2;
    var b = 1;
  }
  console.log(b);
}
hoisted();
function read() {
  try {} catch (a) {
    var a = 2;
  }
  return typeof a;
}
console.log(read());
function shadowed() {
  var a = 7;
  try {} catch (a) {
    var a = 2;
  }
  return a;
}
console.log(shadowed());
function captured() {
  try {} catch (a) {
    var a = 2;
  }
  return function() {
    return a;
  };
}
console.log(captured()());
```

## prints {"mode":"minify"}: code

```
var a=1;!function(){try{if(false)throw x}catch(a){var a=2;console.log("FAIL")}finally{a=3;console.log("PASS")}}();console.log(a);function hoisted(){try{}catch(a){var a=2;var b=1}console.log(b)}hoisted();function read(){try{}catch(a){var a=2}return typeof a}console.log(read());function shadowed(){var a=7;try{}catch(a){var a=2}return a}console.log(shadowed());function captured(){try{}catch(a){var a=2}return function(){return a}}console.log(captured()());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log("PASS"),console.log(1);var b;console.log(b),console.log(function(){try{}catch(a){var a=2}return typeof a}()),console.log(7),console.log(function(){try{}catch(a){var a=2}return function(){return a}}()());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var a=1;console.log("PASS"),console.log(a);function hoisted(){var b;console.log(b)}hoisted();function read(){try{}catch(a){var a=2}return typeof a}console.log(read());function shadowed(){return 7}console.log(shadowed());function captured(){try{}catch(a){var a=2}return function(){return a}}console.log(captured()());
```

## prints {"mode":"copy"}: code

```
// An empty `try` goes though its `catch` declares its parameter's name with
// `var`, where nothing reads the name that declares outside the `catch`.
var a = 1;
!(function () {
	try {
		if (false) throw x;
	} catch (a) {
		var a = 2;
		console.log("FAIL");
	} finally {
		a = 3;
		console.log("PASS");
	}
})();
console.log(a);
function hoisted() {
	try {
	} catch (a) {
		var a = 2;
		var b = 1;
	}
	console.log(b);
}
hoisted();
function read() {
	try {
	} catch (a) {
		var a = 2;
	}
	return typeof a;
}
console.log(read());
function shadowed() {
	var a = 7;
	try {
	} catch (a) {
		var a = 2;
	}
	return a;
}
console.log(shadowed());
function captured() {
	try {
	} catch (a) {
		var a = 2;
	}
	return function () {
		return a;
	};
}
console.log(captured()());

```
