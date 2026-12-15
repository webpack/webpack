## tokenizes: tokens

```
comment[0,76|2,76|0,2]// comment[77,150|79,150|77,79]// comment[151,169|153,169|151,153]// function[170,178] name[179,180] ([180,181] name[181,182] ,[182,183] name[184,185] )[185,186] {[187,188] name[190,197] .[197,198] name[198,201] ([201,202] typeof[202,208] name[209,210] ,[210,211] name[212,213] )[213,214] ;[214,215] return[217,223] name[224,225] ;[225,226] }[227,228] function[229,237] name[238,239] ([239,240] )[240,241] {[242,243] name[245,252] .[252,253] name[253,256] ([256,257] string[257,260|258,259]="h" )[260,261] ;[261,262] return[264,270] num[271,272] ;[272,273] }[274,275] ([276,277] function[277,285] ([286,287] name[287,288] )[288,289] {[290,291] name[293,294] ([294,295] name[295,296] )[296,297] ;[297,298] }[299,300] )[300,301] ([301,302] name[302,303] ([303,304] )[304,305] )[305,306] ;[306,307] !/~[308,309] function[309,317] ([318,319] name[319,320] )[320,321] {[322,323] name[325,326] ([326,327] name[327,328] )[328,329] ,[329,330] name[331,332] ([332,333] num[333,334] )[334,335] ;[335,336] }[337,338] ([338,339] name[339,340] ([340,341] )[341,342] )[342,343] ;[343,344] ([345,346] function[346,354] ([355,356] name[356,357] )[357,358] {[359,360] name[362,363] ([363,364] name[364,365] )[365,366] ;[366,367] }[368,369] )[369,370] ([370,371] name[371,372] ([372,373] )[373,374] )[374,375] ,[375,376] name[377,384] .[384,385] name[385,388] ([388,389] string[389,396|390,395]="after" )[396,397] ;[397,398] var[399,402] name[403,404] =[405,406] ([407,408] function[408,416] ([417,418] name[418,419] )[419,420] {[421,422] name[424,425] ([425,426] name[426,427] )[427,428] ;[428,429] }[430,431] )[431,432] ([432,433] name[433,434] ([434,435] )[435,436] )[436,437] ;[437,438] name[439,446] .[446,447] name[447,450] ([450,451] name[451,452] )[452,453] ;[453,454] ([455,456] function[456,464] *[464,465] ([466,467] name[467,468] )[468,469] {[470,471] name[473,474] ([474,475] name[475,476] )[476,477] ;[477,478] }[479,480] )[480,481] ([481,482] name[482,483] ([483,484] )[484,485] )[485,486] ;[486,487] ([488,489] function[489,497] ([498,499] name[499,500] )[500,501] {[502,503] string[505,517|506,516]="use strict" ;[517,518] name[520,521] ([521,522] this[522,526] ==/!=/===/!==[527,530] name[531,540] ,[540,541] name[542,543] )[543,544] ;[544,545] }[546,547] )[547,548] ([548,549] name[549,550] ([550,551] )[551,552] )[552,553] ;[553,554] var[555,558] name[559,562] =[563,564] {[565,566] name[568,569] :[569,570] function[571,579] ([580,581] )[581,582] {[583,584] !/~[587,588] function[588,596] ([597,598] name[598,599] )[599,600] {[601,602] name[606,607] ([607,608] this[608,612] ,[612,613] name[614,615] )[615,616] ;[616,617] }[620,621] ([621,622] name[622,623] ([623,624] )[624,625] )[625,626] ;[626,627] }[629,630] }[631,632] ;[632,633] name[634,637] .[637,638] name[638,639] ([639,640] )[640,641] ;[641,642] var[643,646] name[647,648] =[649,650] num[651,652] ;[652,653] !/~[654,655] function[655,663] ([664,665] name[665,666] )[666,667] {[668,669] name[671,672] ([672,673] name[673,674] ,[674,675] name[676,677] )[677,678] ;[678,679] }[680,681] ([681,682] name[682,683] +/-[684,685] num[686,687] )[687,688] ;[688,689] ([690,691] function[691,699] ([700,701] name[701,702] )[702,703] {[704,705] name[707,708] ([708,709] name[709,710] ,[710,711] name[712,713] )[713,714] ;[714,715] }[716,717] )[717,718] ([718,719] name[719,720] ([720,721] )[721,722] )[722,723] ;[723,724] end=725
```

## parses: tree

```
Program[0,725] sourceType="module"
  body[0]: FunctionDeclaration[170,228]
    id: Identifier[179,180] name="g"
    params[0]: Identifier[181,182] name="a"
    params[1]: Identifier[184,185] name="b"
    body: BlockStatement[187,228]
      body[0]: ExpressionStatement[190,215]
        expression: CallExpression[190,214]
          callee: MemberExpression[190,201]
            object: Identifier[190,197] name="console"
            property: Identifier[198,201] name="log"
          arguments[0]: UnaryExpression[202,210] prefix operator="typeof"
            argument: Identifier[209,210] name="a"
          arguments[1]: Identifier[212,213] name="b"
      body[1]: ReturnStatement[217,226]
        argument: Identifier[224,225] name="a"
  body[1]: FunctionDeclaration[229,275]
    id: Identifier[238,239] name="h"
    body: BlockStatement[242,275]
      body[0]: ExpressionStatement[245,262]
        expression: CallExpression[245,261]
          callee: MemberExpression[245,256]
            object: Identifier[245,252] name="console"
            property: Identifier[253,256] name="log"
          arguments: Literal[257,260] value="h" raw="\"h\""
      body[1]: ReturnStatement[264,273]
        argument: Literal[271,272] value=1 raw="1"
  body[2]: ExpressionStatement[276,307]
    expression: CallExpression[276,306]
      callee: FunctionExpression[277,300]
        params: Identifier[287,288] name="o"
        body: BlockStatement[290,300]
          body: ExpressionStatement[293,298]
            expression: CallExpression[293,297]
              callee: Identifier[293,294] name="g"
              arguments: Identifier[295,296] name="o"
      arguments: CallExpression[302,305]
        callee: Identifier[302,303] name="h"
  body[3]: ExpressionStatement[308,344]
    expression: UnaryExpression[308,343] prefix operator="!"
      argument: CallExpression[309,343]
        callee: FunctionExpression[309,338]
          params: Identifier[319,320] name="o"
          body: BlockStatement[322,338]
            body: ExpressionStatement[325,336]
              expression: SequenceExpression[325,335]
                expressions[0]: CallExpression[325,329]
                  callee: Identifier[325,326] name="g"
                  arguments: Identifier[327,328] name="o"
                expressions[1]: CallExpression[331,335]
                  callee: Identifier[331,332] name="g"
                  arguments: Literal[333,334] value=2 raw="2"
        arguments: CallExpression[339,342]
          callee: Identifier[339,340] name="h"
  body[4]: ExpressionStatement[345,398]
    expression: SequenceExpression[345,397]
      expressions[0]: CallExpression[345,375]
        callee: FunctionExpression[346,369]
          params: Identifier[356,357] name="o"
          body: BlockStatement[359,369]
            body: ExpressionStatement[362,367]
              expression: CallExpression[362,366]
                callee: Identifier[362,363] name="g"
                arguments: Identifier[364,365] name="o"
        arguments: CallExpression[371,374]
          callee: Identifier[371,372] name="h"
      expressions[1]: CallExpression[377,397]
        callee: MemberExpression[377,388]
          object: Identifier[377,384] name="console"
          property: Identifier[385,388] name="log"
        arguments: Literal[389,396] value="after" raw="\"after\""
  body[5]: VariableDeclaration[399,438] kind="var"
    declarations: VariableDeclarator[403,437]
      id: Identifier[403,404] name="z"
      init: CallExpression[407,437]
        callee: FunctionExpression[408,431]
          params: Identifier[418,419] name="o"
          body: BlockStatement[421,431]
            body: ExpressionStatement[424,429]
              expression: CallExpression[424,428]
                callee: Identifier[424,425] name="g"
                arguments: Identifier[426,427] name="o"
        arguments: CallExpression[433,436]
          callee: Identifier[433,434] name="h"
  body[6]: ExpressionStatement[439,454]
    expression: CallExpression[439,453]
      callee: MemberExpression[439,450]
        object: Identifier[439,446] name="console"
        property: Identifier[447,450] name="log"
      arguments: Identifier[451,452] name="z"
  body[7]: ExpressionStatement[455,487]
    expression: CallExpression[455,486]
      callee: FunctionExpression[456,480] generator
        params: Identifier[467,468] name="o"
        body: BlockStatement[470,480]
          body: ExpressionStatement[473,478]
            expression: CallExpression[473,477]
              callee: Identifier[473,474] name="g"
              arguments: Identifier[475,476] name="o"
      arguments: CallExpression[482,485]
        callee: Identifier[482,483] name="h"
  body[8]: ExpressionStatement[488,554]
    expression: CallExpression[488,553]
      callee: FunctionExpression[489,547]
        params: Identifier[499,500] name="o"
        body: BlockStatement[502,547]
          body[0]: ExpressionStatement[505,518] directive="use strict"
            expression: Literal[505,517] value="use strict" raw="\"use strict\""
          body[1]: ExpressionStatement[520,545]
            expression: CallExpression[520,544]
              callee: Identifier[520,521] name="g"
              arguments[0]: BinaryExpression[522,540] operator="==="
                left: ThisExpression[522,526]
                right: Identifier[531,540] name="undefined"
              arguments[1]: Identifier[542,543] name="o"
      arguments: CallExpression[549,552]
        callee: Identifier[549,550] name="h"
  body[9]: VariableDeclaration[555,633] kind="var"
    declarations: VariableDeclarator[559,632]
      id: Identifier[559,562] name="obj"
      init: ObjectExpression[565,632]
        properties: Property[568,630] kind="init"
          key: Identifier[568,569] name="m"
          value: FunctionExpression[571,630]
            body: BlockStatement[583,630]
              body: ExpressionStatement[587,627]
                expression: UnaryExpression[587,626] prefix operator="!"
                  argument: CallExpression[588,626]
                    callee: FunctionExpression[588,621]
                      params: Identifier[598,599] name="o"
                      body: BlockStatement[601,621]
                        body: ExpressionStatement[606,617]
                          expression: CallExpression[606,616]
                            callee: Identifier[606,607] name="g"
                            arguments[0]: ThisExpression[608,612]
                            arguments[1]: Identifier[614,615] name="o"
                    arguments: CallExpression[622,625]
                      callee: Identifier[622,623] name="h"
  body[10]: ExpressionStatement[634,642]
    expression: CallExpression[634,641]
      callee: MemberExpression[634,639]
        object: Identifier[634,637] name="obj"
        property: Identifier[638,639] name="m"
  body[11]: VariableDeclaration[643,653] kind="var"
    declarations: VariableDeclarator[647,652]
      id: Identifier[647,648] name="y"
      init: Literal[651,652] value=5 raw="5"
  body[12]: ExpressionStatement[654,689]
    expression: UnaryExpression[654,688] prefix operator="!"
      argument: CallExpression[655,688]
        callee: FunctionExpression[655,681]
          params: Identifier[665,666] name="o"
          body: BlockStatement[668,681]
            body: ExpressionStatement[671,679]
              expression: CallExpression[671,678]
                callee: Identifier[671,672] name="g"
                arguments[0]: Identifier[673,674] name="o"
                arguments[1]: Identifier[676,677] name="y"
        arguments: BinaryExpression[682,687] operator="+"
          left: Identifier[682,683] name="y"
          right: Literal[686,687] value=1 raw="1"
  body[13]: ExpressionStatement[690,724]
    expression: CallExpression[690,723]
      callee: FunctionExpression[691,717]
        params: Identifier[701,702] name="o"
        body: BlockStatement[704,717]
          body: ExpressionStatement[707,715]
            expression: CallExpression[707,714]
              callee: Identifier[707,708] name="g"
              arguments[0]: Identifier[709,710] name="o"
              arguments[1]: Identifier[712,713] name="o"
      arguments: CallExpression[719,722]
        callee: Identifier[719,720] name="h"
```

## prints {"mode":"beautify"}: code

```
function g(a, b) {
  console.log(typeof a, b);
  return a;
}
function h() {
  console.log("h");
  return 1;
}
(
  function(o) {
    g(o);
  }
)(h());
!function(o) {
  g(o), g(2);
}(h());
(
  function(o) {
    g(o);
  }
)(h()),
console.log("after");
var z =
  function(o) {
    g(o);
  }(h());
console.log(z);
(
  function*(o) {
    g(o);
  }
)(h());
(
  function(o) {
    "use strict";
    g(this === undefined, o);
  }
)(h());
var obj =
  {
    m: function() {
      !function(o) {
        g(this, o);
      }(h());
    }
  };
obj.m();
var y = 5;
!function(o) {
  g(o, y);
}(y + 1);
(
  function(o) {
    g(o, o);
  }
)(h());
```

## prints {"mode":"minify"}: code

```
function g(a,b){console.log(typeof a,b);return a}function h(){console.log("h");return 1}(function(o){g(o)})(h());!function(o){g(o),g(2)}(h());(function(o){g(o)})(h()),console.log("after");var z=function(o){g(o)}(h());console.log(z);(function*(o){g(o)})(h());(function(o){"use strict";g(this===undefined,o)})(h());var obj={m:function(){!function(o){g(this,o)}(h())}};obj.m();var y=5;!function(o){g(o,y)}(y+1);(function(o){g(o,o)})(h());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function g(a,b){return console.log(typeof a,b),a}function h(){return console.log("h"),1}g(h()),g(h()),g(2),g(h()),console.log("after");(function(){g(h())})();console.log(void 0),h(),function(o){"use strict";g(this===void 0,o)}(h()),!function(){g(this,h())}(),g(6,5),function(o){g(o,o)}(h());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function g(a,b){return console.log(typeof a,b),a}function h(){return console.log("h"),1}(function(o){g(o)})(h());!function(o){g(o),g(2)}(h()),function(o){g(o)}(h()),console.log("after");var z=function(o){g(o)}(h());console.log(z),h(),function(o){"use strict";g(this===void 0,o)}(h());var obj={m:function(){!function(o){g(this,o)}(h())}};obj.m();var y=5;g(y+1,y),function(o){g(o,o)}(h());
```

## prints {"mode":"copy"}: code

```
// A call nothing reads of a function whose body is one expression statement
// prints as that statement's expression, its parameter's one read taking
// what is passed.
function g(a, b) {
	console.log(typeof a, b);
	return a;
}
function h() {
	console.log("h");
	return 1;
}
(function (o) {
	g(o);
})(h());
!function (o) {
	g(o), g(2);
}(h());
(function (o) {
	g(o);
})(h()), console.log("after");
var z = (function (o) {
	g(o);
})(h());
console.log(z);
(function* (o) {
	g(o);
})(h());
(function (o) {
	"use strict";
	g(this === undefined, o);
})(h());
var obj = {
	m: function () {
		!function (o) {
			g(this, o);
		}(h());
	}
};
obj.m();
var y = 5;
!function (o) {
	g(o, y);
}(y + 1);
(function (o) {
	g(o, o);
})(h());

```
