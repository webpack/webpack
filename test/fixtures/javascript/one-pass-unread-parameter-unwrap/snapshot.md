## tokenizes: tokens

```
comment[0,75|2,75|0,2]// comment[76,142|78,142|76,78]// var[143,146] name[147,150] =[151,152] name[153,160] .[160,161] name[161,164] ;[164,165] var[166,169] name[170,171] =[172,173] num[174,175] ;[175,176] function[177,185] name[186,193] ([193,194] )[194,195] {[196,197] ([199,200] function[200,208] ([209,210] name[210,216] )[216,217] {[218,219] ([222,223] function[223,231] ([232,233] name[233,234] )[234,235] {[236,237] name[238,241] ([241,242] name[242,243] ,[243,244] name[245,246] )[246,247] ;[247,248] }[249,250] )[250,251] ([251,252] name[252,255] ,[255,256] name[257,258] ++/--[258,260] )[260,261] ;[261,262] }[264,265] )[265,266] ([266,267] )[267,268] ;[268,269] }[270,271] name[272,279] ([279,280] )[280,281] ;[281,282] name[283,290] ([290,291] )[291,292] ;[292,293] function[294,302] name[303,311] ([311,312] )[312,313] {[314,315] ([317,318] function[318,326] ([327,328] name[328,334] ,[334,335] name[336,341] )[341,342] {[343,344] ([347,348] function[348,356] ([357,358] name[358,359] )[359,360] {[361,362] name[363,366] ([366,367] name[367,368] ,[368,369] name[370,371] )[371,372] ;[372,373] }[374,375] )[375,376] ([376,377] num[377,378] ,[378,379] name[380,381] ++/--[381,383] )[383,384] ;[384,385] }[387,388] )[388,389] ([389,390] +/-[390,391] num[391,392] ,[392,393] +/-[394,395] num[395,396] )[396,397] ;[397,398] }[399,400] name[401,409] ([409,410] )[410,411] ;[411,412] name[413,421] ([421,422] )[422,423] ;[423,424] function[425,433] name[434,439] ([439,440] )[440,441] {[442,443] ([445,446] function[446,454] ([455,456] )[456,457] {[458,459] name[460,463] ([463,464] string[464,471|465,470]="extra" )[471,472] ;[472,473] }[474,475] )[475,476] ([476,477] num[477,478] ,[478,479] num[480,481] )[481,482] ;[482,483] }[484,485] name[486,491] ([491,492] )[492,493] ;[493,494] name[495,500] ([500,501] )[501,502] ;[502,503] var[504,507] name[508,514] ;[514,515] function[516,524] name[525,531] ([531,532] name[532,533] )[533,534] {[535,536] ([538,539] function[539,547] ([548,549] name[549,550] )[550,551] {[552,553] name[556,562] =[563,564] function[565,573] ([574,575] )[575,576] {[577,578] return[579,585] ([586,587] name[587,588] =[589,590] ([591,592] name[592,593] ||[594,596] num[597,598] )[598,599] +/-[600,601] num[602,603] )[603,604] ;[604,605] }[606,607] ;[607,608] }[610,611] )[611,612] ([612,613] )[613,614] ;[614,615] name[617,620] ([620,621] name[621,627] ([627,628] )[628,629] ,[629,630] name[631,632] )[632,633] ;[633,634] }[635,636] name[637,643] ([643,644] num[644,645] )[645,646] ;[646,647] name[648,654] ([654,655] num[655,656] )[656,657] ;[657,658] function[659,667] name[668,672] ([672,673] )[673,674] {[675,676] ([678,679] function[679,687] ([688,689] name[689,690] ,[690,691] ...[692,695] name[695,696] )[696,697] {[698,699] name[700,703] ([703,704] name[704,705] .[705,706] name[706,712] )[712,713] ;[713,714] }[715,716] )[716,717] ([717,718] num[718,719] ,[719,720] num[721,722] )[722,723] ;[723,724] }[725,726] name[727,731] ([731,732] )[732,733] ;[733,734] name[735,739] ([739,740] )[740,741] ;[741,742] end=743
```

## parses: tree

```
Program[0,743] sourceType="module"
  body[0]: VariableDeclaration[143,165] kind="var"
    declarations: VariableDeclarator[147,164]
      id: Identifier[147,150] name="log"
      init: MemberExpression[153,164]
        object: Identifier[153,160] name="console"
        property: Identifier[161,164] name="log"
  body[1]: VariableDeclaration[166,176] kind="var"
    declarations: VariableDeclarator[170,175]
      id: Identifier[170,171] name="c"
      init: Literal[174,175] value=0 raw="0"
  body[2]: FunctionDeclaration[177,271]
    id: Identifier[186,193] name="missing"
    body: BlockStatement[196,271]
      body: ExpressionStatement[199,269]
        expression: CallExpression[199,268]
          callee: FunctionExpression[200,265]
            params: Identifier[210,216] name="unused"
            body: BlockStatement[218,265]
              body: ExpressionStatement[222,262]
                expression: CallExpression[222,261]
                  callee: FunctionExpression[223,250]
                    params: Identifier[233,234] name="n"
                    body: BlockStatement[236,250]
                      body: ExpressionStatement[238,248]
                        expression: CallExpression[238,247]
                          callee: Identifier[238,241] name="log"
                          arguments[0]: Identifier[242,243] name="n"
                          arguments[1]: Identifier[245,246] name="c"
                  arguments[0]: Identifier[252,255] name="NaN"
                  arguments[1]: UpdateExpression[257,260] operator="++"
                    argument: Identifier[257,258] name="c"
  body[3]: ExpressionStatement[272,282]
    expression: CallExpression[272,281]
      callee: Identifier[272,279] name="missing"
  body[4]: ExpressionStatement[283,293]
    expression: CallExpression[283,292]
      callee: Identifier[283,290] name="missing"
  body[5]: FunctionDeclaration[294,400]
    id: Identifier[303,311] name="constant"
    body: BlockStatement[314,400]
      body: ExpressionStatement[317,398]
        expression: CallExpression[317,397]
          callee: FunctionExpression[318,388]
            params[0]: Identifier[328,334] name="unused"
            params[1]: Identifier[336,341] name="other"
            body: BlockStatement[343,388]
              body: ExpressionStatement[347,385]
                expression: CallExpression[347,384]
                  callee: FunctionExpression[348,375]
                    params: Identifier[358,359] name="n"
                    body: BlockStatement[361,375]
                      body: ExpressionStatement[363,373]
                        expression: CallExpression[363,372]
                          callee: Identifier[363,366] name="log"
                          arguments[0]: Identifier[367,368] name="n"
                          arguments[1]: Identifier[370,371] name="c"
                  arguments[0]: Literal[377,378] value=0 raw="0"
                  arguments[1]: UpdateExpression[380,383] operator="++"
                    argument: Identifier[380,381] name="c"
          arguments[0]: UnaryExpression[390,392] prefix operator="-"
            argument: Literal[391,392] value=3 raw="3"
          arguments[1]: UnaryExpression[394,396] prefix operator="-"
            argument: Literal[395,396] value=1 raw="1"
  body[6]: ExpressionStatement[401,412]
    expression: CallExpression[401,411]
      callee: Identifier[401,409] name="constant"
  body[7]: ExpressionStatement[413,424]
    expression: CallExpression[413,423]
      callee: Identifier[413,421] name="constant"
  body[8]: FunctionDeclaration[425,485]
    id: Identifier[434,439] name="extra"
    body: BlockStatement[442,485]
      body: ExpressionStatement[445,483]
        expression: CallExpression[445,482]
          callee: FunctionExpression[446,475]
            body: BlockStatement[458,475]
              body: ExpressionStatement[460,473]
                expression: CallExpression[460,472]
                  callee: Identifier[460,463] name="log"
                  arguments: Literal[464,471] value="extra" raw="\"extra\""
          arguments[0]: Literal[477,478] value=1 raw="1"
          arguments[1]: Literal[480,481] value=2 raw="2"
  body[9]: ExpressionStatement[486,494]
    expression: CallExpression[486,493]
      callee: Identifier[486,491] name="extra"
  body[10]: ExpressionStatement[495,503]
    expression: CallExpression[495,502]
      callee: Identifier[495,500] name="extra"
  body[11]: VariableDeclaration[504,515] kind="var"
    declarations: VariableDeclarator[508,514]
      id: Identifier[508,514] name="getter"
  body[12]: FunctionDeclaration[516,636]
    id: Identifier[525,531] name="nested"
    params: Identifier[532,533] name="v"
    body: BlockStatement[535,636]
      body[0]: ExpressionStatement[538,615]
        expression: CallExpression[538,614]
          callee: FunctionExpression[539,611]
            params: Identifier[549,550] name="p"
            body: BlockStatement[552,611]
              body: ExpressionStatement[556,608]
                expression: AssignmentExpression[556,607] operator="="
                  left: Identifier[556,562] name="getter"
                  right: FunctionExpression[565,607]
                    body: BlockStatement[577,607]
                      body: ReturnStatement[579,605]
                        argument: AssignmentExpression[587,603] operator="="
                          left: Identifier[587,588] name="p"
                          right: BinaryExpression[591,603] operator="+"
                            left: LogicalExpression[592,598] operator="||"
                              left: Identifier[592,593] name="p"
                              right: Literal[597,598] value=0 raw="0"
                            right: Literal[602,603] value=1 raw="1"
      body[1]: ExpressionStatement[617,634]
        expression: CallExpression[617,633]
          callee: Identifier[617,620] name="log"
          arguments[0]: CallExpression[621,629]
            callee: Identifier[621,627] name="getter"
          arguments[1]: Identifier[631,632] name="v"
  body[13]: ExpressionStatement[637,647]
    expression: CallExpression[637,646]
      callee: Identifier[637,643] name="nested"
      arguments: Literal[644,645] value=1 raw="1"
  body[14]: ExpressionStatement[648,658]
    expression: CallExpression[648,657]
      callee: Identifier[648,654] name="nested"
      arguments: Literal[655,656] value=2 raw="2"
  body[15]: FunctionDeclaration[659,726]
    id: Identifier[668,672] name="rest"
    body: BlockStatement[675,726]
      body: ExpressionStatement[678,724]
        expression: CallExpression[678,723]
          callee: FunctionExpression[679,716]
            params[0]: Identifier[689,690] name="p"
            params[1]: RestElement[692,696]
              argument: Identifier[695,696] name="r"
            body: BlockStatement[698,716]
              body: ExpressionStatement[700,714]
                expression: CallExpression[700,713]
                  callee: Identifier[700,703] name="log"
                  arguments: MemberExpression[704,712]
                    object: Identifier[704,705] name="r"
                    property: Identifier[706,712] name="length"
          arguments[0]: Literal[718,719] value=1 raw="1"
          arguments[1]: Literal[721,722] value=2 raw="2"
  body[16]: ExpressionStatement[727,734]
    expression: CallExpression[727,733]
      callee: Identifier[727,731] name="rest"
  body[17]: ExpressionStatement[735,742]
    expression: CallExpression[735,741]
      callee: Identifier[735,739] name="rest"
```

## prints {"mode":"beautify"}: code

```
var log = console.log;
var c = 0;
function missing() {
  (
    function(unused) {
      (
        function(n) {
          log(n, c);
        }
      )(NaN, c++);
    }
  )();
}
missing();
missing();
function constant() {
  (
    function(unused, other) {
      (
        function(n) {
          log(n, c);
        }
      )(0, c++);
    }
  )(-3, -1);
}
constant();
constant();
function extra() {
  (
    function() {
      log("extra");
    }
  )(1, 2);
}
extra();
extra();
var getter;
function nested(v) {
  (
    function(p) {
      getter =
        function() {
          return p = (p || 0) + 1;
        };
    }
  )();
  log(getter(), v);
}
nested(1);
nested(2);
function rest() {
  (
    function(p, ...r) {
      log(r.length);
    }
  )(1, 2);
}
rest();
rest();
```

## prints {"mode":"minify"}: code

```
var log=console.log;var c=0;function missing(){(function(unused){(function(n){log(n,c)})(NaN,c++)})()}missing();missing();function constant(){(function(unused,other){(function(n){log(n,c)})(0,c++)})(-3,-1)}constant();constant();function extra(){(function(){log("extra")})(1,2)}extra();extra();var getter;function nested(v){(function(p){getter=function(){return p=(p||0)+1}})();log(getter(),v)}nested(1);nested(2);function rest(){(function(p,...r){log(r.length)})(1,2)}rest();rest();
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var log=console.log,c=0,getter;function missing(){c++,log(NaN,c)}missing();missing();function constant(){c++,log(0,c)}constant();constant();function extra(){log("extra")}extra();extra();function nested(v){(function(p){getter=function(){return p=(p||0)+1}})();log(getter(),v)}nested(1),nested(2);function rest(){log(1)}rest();rest();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=console.log,c=0,getter;function missing(){c++,log(NaN,c)}missing();missing();function constant(){c++,log(0,c)}constant();constant();function extra(){log("extra")}extra();extra();function nested(v){(function(p){getter=function(){return p=(p||0)+1}})();log(getter(),v)}nested(1),nested(2);function rest(){log(1)}rest();rest();
```

## prints {"mode":"copy"}: code

```
// A function called in place as a statement prints as its statements where
// each parameter passed nothing, or passed a constant, is unread.
var log = console.log;
var c = 0;
function missing() {
	(function (unused) {
		(function (n) { log(n, c); })(NaN, c++);
	})();
}
missing();
missing();
function constant() {
	(function (unused, other) {
		(function (n) { log(n, c); })(0, c++);
	})(-3, -1);
}
constant();
constant();
function extra() {
	(function () { log("extra"); })(1, 2);
}
extra();
extra();
var getter;
function nested(v) {
	(function (p) {
		getter = function () { return (p = (p || 0) + 1); };
	})();
	log(getter(), v);
}
nested(1);
nested(2);
function rest() {
	(function (p, ...r) { log(r.length); })(1, 2);
}
rest();
rest();

```
