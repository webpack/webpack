## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,15] )[15,16] {[17,18] ([20,21] function[21,29] ([30,31] name[31,32] )[32,33] {[34,35] var[38,41] name[42,43] =[44,45] name[46,47] +/-[48,49] num[50,51] ;[51,52] name[55,62] .[62,63] name[63,66] ([66,67] string[67,73|68,72]="ends" ,[73,74] name[75,76] )[76,77] ;[77,78] }[80,81] )[81,82] ([82,83] name[83,84] )[84,85] ;[85,86] name[88,95] .[95,96] name[96,99] ([99,100] string[100,107|101,106]="after" )[107,108] ;[108,109] }[110,111] function[112,120] name[121,126] ([126,127] name[127,128] )[128,129] {[130,131] name[133,140] .[140,141] name[141,144] ([144,145] string[145,153|146,152]="before" )[153,154] ;[154,155] ([157,158] function[158,166] ([167,168] name[168,169] )[169,170] {[171,172] name[175,182] .[182,183] name[183,186] ([186,187] string[187,194|188,193]="opens" ,[194,195] name[196,197] )[197,198] ;[198,199] var[202,205] name[206,207] =[208,209] name[210,211] +/-[212,213] num[214,215] ;[215,216] name[219,226] .[226,227] name[227,230] ([230,231] name[231,232] )[232,233] ;[233,234] }[236,237] )[237,238] ([238,239] name[239,240] )[240,241] ;[241,242] }[243,244] function[245,253] name[254,258] ([258,259] name[259,260] )[260,261] {[262,263] name[265,272] .[272,273] name[273,276] ([276,277] string[277,285|278,284]="before" )[285,286] ;[286,287] ([289,290] function[290,298] ([299,300] name[300,301] )[301,302] {[303,304] name[307,314] .[314,315] name[315,318] ([318,319] string[319,326|320,325]="first" ,[326,327] name[328,329] )[329,330] ;[330,331] var[334,337] name[338,339] =[340,341] name[342,343] *[344,345] num[346,347] ;[347,348] name[351,358] .[358,359] name[359,362] ([362,363] string[363,369|364,368]="last" ,[369,370] name[371,372] )[372,373] ;[373,374] }[376,377] )[377,378] ([378,379] name[379,380] )[380,381] ;[381,382] name[384,391] .[391,392] name[392,395] ([395,396] string[396,403|397,402]="after" )[403,404] ;[404,405] }[406,407] function[408,416] name[417,424] ([424,425] name[425,426] )[426,427] {[428,429] ([431,432] function[432,440] ([441,442] name[442,443] )[443,444] {[445,446] var[449,452] name[453,454] =[455,456] name[457,458] +/-[459,460] num[461,462] ;[462,463] if[466,468] ([469,470] name[470,471] </>/<=/>=[472,473] num[474,475] )[475,476] return[477,483] ;[483,484] name[487,494] .[494,495] name[495,498] ([498,499] string[499,506|500,505]="small" ,[506,507] name[508,509] )[509,510] ;[510,511] }[513,514] )[514,515] ([515,516] name[516,517] )[517,518] ;[518,519] name[521,528] .[528,529] name[529,532] ([532,533] string[533,540|534,539]="after" )[540,541] ;[541,542] }[543,544] function[545,553] name[554,559] ([559,560] name[560,561] )[561,562] {[563,564] name[566,573] .[573,574] name[574,577] ([577,578] string[578,586|579,585]="before" )[586,587] ;[587,588] {[590,591] name[594,601] .[601,602] name[602,605] ([605,606] string[606,610|607,609]="in" ,[610,611] name[612,613] )[613,614] ;[614,615] var[618,621] name[622,623] =[624,625] name[626,627] +/-[628,629] num[630,631] ;[631,632] name[635,642] .[642,643] name[643,646] ([646,647] name[647,648] )[648,649] ;[649,650] }[652,653] name[655,662] .[662,663] name[663,666] ([666,667] string[667,674|668,673]="after" )[674,675] ;[675,676] }[677,678] name[679,684] ([684,685] num[685,686] )[686,687] ;[687,688] name[689,694] ([694,695] num[695,696] )[696,697] ;[697,698] name[699,703] ([703,704] num[704,705] )[705,706] ;[706,707] name[708,712] ([712,713] num[713,714] )[714,715] ;[715,716] name[717,722] ([722,723] num[723,724] )[724,725] ;[725,726] name[727,732] ([732,733] num[733,734] )[734,735] ;[735,736] name[737,741] ([741,742] num[742,743] )[743,744] ;[744,745] name[746,750] ([750,751] num[751,752] )[752,753] ;[753,754] name[755,762] ([762,763] num[763,764] )[764,765] ;[765,766] name[767,774] ([774,775] num[775,776] )[776,777] ;[777,778] end=779
```

## parses: tree

```
Program[0,779] sourceType="module"
  body[0]: FunctionDeclaration[0,111]
    id: Identifier[9,13] name="ends"
    params: Identifier[14,15] name="n"
    body: BlockStatement[17,111]
      body[0]: ExpressionStatement[20,86]
        expression: CallExpression[20,85]
          callee: FunctionExpression[21,81]
            params: Identifier[31,32] name="m"
            body: BlockStatement[34,81]
              body[0]: VariableDeclaration[38,52] kind="var"
                declarations: VariableDeclarator[42,51]
                  id: Identifier[42,43] name="v"
                  init: BinaryExpression[46,51] operator="+"
                    left: Identifier[46,47] name="m"
                    right: Literal[50,51] value=1 raw="1"
              body[1]: ExpressionStatement[55,78]
                expression: CallExpression[55,77]
                  callee: MemberExpression[55,66]
                    object: Identifier[55,62] name="console"
                    property: Identifier[63,66] name="log"
                  arguments[0]: Literal[67,73] value="ends" raw="\"ends\""
                  arguments[1]: Identifier[75,76] name="v"
          arguments: Identifier[83,84] name="n"
      body[1]: ExpressionStatement[88,109]
        expression: CallExpression[88,108]
          callee: MemberExpression[88,99]
            object: Identifier[88,95] name="console"
            property: Identifier[96,99] name="log"
          arguments: Literal[100,107] value="after" raw="\"after\""
  body[1]: FunctionDeclaration[112,244]
    id: Identifier[121,126] name="opens"
    params: Identifier[127,128] name="n"
    body: BlockStatement[130,244]
      body[0]: ExpressionStatement[133,155]
        expression: CallExpression[133,154]
          callee: MemberExpression[133,144]
            object: Identifier[133,140] name="console"
            property: Identifier[141,144] name="log"
          arguments: Literal[145,153] value="before" raw="\"before\""
      body[1]: ExpressionStatement[157,242]
        expression: CallExpression[157,241]
          callee: FunctionExpression[158,237]
            params: Identifier[168,169] name="m"
            body: BlockStatement[171,237]
              body[0]: ExpressionStatement[175,199]
                expression: CallExpression[175,198]
                  callee: MemberExpression[175,186]
                    object: Identifier[175,182] name="console"
                    property: Identifier[183,186] name="log"
                  arguments[0]: Literal[187,194] value="opens" raw="\"opens\""
                  arguments[1]: Identifier[196,197] name="m"
              body[1]: VariableDeclaration[202,216] kind="var"
                declarations: VariableDeclarator[206,215]
                  id: Identifier[206,207] name="v"
                  init: BinaryExpression[210,215] operator="+"
                    left: Identifier[210,211] name="m"
                    right: Literal[214,215] value=1 raw="1"
              body[2]: ExpressionStatement[219,234]
                expression: CallExpression[219,233]
                  callee: MemberExpression[219,230]
                    object: Identifier[219,226] name="console"
                    property: Identifier[227,230] name="log"
                  arguments: Identifier[231,232] name="v"
          arguments: Identifier[239,240] name="n"
  body[2]: FunctionDeclaration[245,407]
    id: Identifier[254,258] name="both"
    params: Identifier[259,260] name="n"
    body: BlockStatement[262,407]
      body[0]: ExpressionStatement[265,287]
        expression: CallExpression[265,286]
          callee: MemberExpression[265,276]
            object: Identifier[265,272] name="console"
            property: Identifier[273,276] name="log"
          arguments: Literal[277,285] value="before" raw="\"before\""
      body[1]: ExpressionStatement[289,382]
        expression: CallExpression[289,381]
          callee: FunctionExpression[290,377]
            params: Identifier[300,301] name="m"
            body: BlockStatement[303,377]
              body[0]: ExpressionStatement[307,331]
                expression: CallExpression[307,330]
                  callee: MemberExpression[307,318]
                    object: Identifier[307,314] name="console"
                    property: Identifier[315,318] name="log"
                  arguments[0]: Literal[319,326] value="first" raw="\"first\""
                  arguments[1]: Identifier[328,329] name="m"
              body[1]: VariableDeclaration[334,348] kind="var"
                declarations: VariableDeclarator[338,347]
                  id: Identifier[338,339] name="v"
                  init: BinaryExpression[342,347] operator="*"
                    left: Identifier[342,343] name="m"
                    right: Literal[346,347] value=2 raw="2"
              body[2]: ExpressionStatement[351,374]
                expression: CallExpression[351,373]
                  callee: MemberExpression[351,362]
                    object: Identifier[351,358] name="console"
                    property: Identifier[359,362] name="log"
                  arguments[0]: Literal[363,369] value="last" raw="\"last\""
                  arguments[1]: Identifier[371,372] name="v"
          arguments: Identifier[379,380] name="n"
      body[2]: ExpressionStatement[384,405]
        expression: CallExpression[384,404]
          callee: MemberExpression[384,395]
            object: Identifier[384,391] name="console"
            property: Identifier[392,395] name="log"
          arguments: Literal[396,403] value="after" raw="\"after\""
  body[3]: FunctionDeclaration[408,544]
    id: Identifier[417,424] name="guarded"
    params: Identifier[425,426] name="n"
    body: BlockStatement[428,544]
      body[0]: ExpressionStatement[431,519]
        expression: CallExpression[431,518]
          callee: FunctionExpression[432,514]
            params: Identifier[442,443] name="m"
            body: BlockStatement[445,514]
              body[0]: VariableDeclaration[449,463] kind="var"
                declarations: VariableDeclarator[453,462]
                  id: Identifier[453,454] name="v"
                  init: BinaryExpression[457,462] operator="+"
                    left: Identifier[457,458] name="m"
                    right: Literal[461,462] value=1 raw="1"
              body[1]: IfStatement[466,484]
                test: BinaryExpression[470,475] operator=">"
                  left: Identifier[470,471] name="v"
                  right: Literal[474,475] value=2 raw="2"
                consequent: ReturnStatement[477,484]
              body[2]: ExpressionStatement[487,511]
                expression: CallExpression[487,510]
                  callee: MemberExpression[487,498]
                    object: Identifier[487,494] name="console"
                    property: Identifier[495,498] name="log"
                  arguments[0]: Literal[499,506] value="small" raw="\"small\""
                  arguments[1]: Identifier[508,509] name="v"
          arguments: Identifier[516,517] name="n"
      body[1]: ExpressionStatement[521,542]
        expression: CallExpression[521,541]
          callee: MemberExpression[521,532]
            object: Identifier[521,528] name="console"
            property: Identifier[529,532] name="log"
          arguments: Literal[533,540] value="after" raw="\"after\""
  body[4]: FunctionDeclaration[545,678]
    id: Identifier[554,559] name="block"
    params: Identifier[560,561] name="n"
    body: BlockStatement[563,678]
      body[0]: ExpressionStatement[566,588]
        expression: CallExpression[566,587]
          callee: MemberExpression[566,577]
            object: Identifier[566,573] name="console"
            property: Identifier[574,577] name="log"
          arguments: Literal[578,586] value="before" raw="\"before\""
      body[1]: BlockStatement[590,653]
        body[0]: ExpressionStatement[594,615]
          expression: CallExpression[594,614]
            callee: MemberExpression[594,605]
              object: Identifier[594,601] name="console"
              property: Identifier[602,605] name="log"
            arguments[0]: Literal[606,610] value="in" raw="\"in\""
            arguments[1]: Identifier[612,613] name="n"
        body[1]: VariableDeclaration[618,632] kind="var"
          declarations: VariableDeclarator[622,631]
            id: Identifier[622,623] name="w"
            init: BinaryExpression[626,631] operator="+"
              left: Identifier[626,627] name="n"
              right: Literal[630,631] value=2 raw="2"
        body[2]: ExpressionStatement[635,650]
          expression: CallExpression[635,649]
            callee: MemberExpression[635,646]
              object: Identifier[635,642] name="console"
              property: Identifier[643,646] name="log"
            arguments: Identifier[647,648] name="w"
      body[2]: ExpressionStatement[655,676]
        expression: CallExpression[655,675]
          callee: MemberExpression[655,666]
            object: Identifier[655,662] name="console"
            property: Identifier[663,666] name="log"
          arguments: Literal[667,674] value="after" raw="\"after\""
  body[5]: ExpressionStatement[679,688]
    expression: CallExpression[679,687]
      callee: Identifier[679,684] name="block"
      arguments: Literal[685,686] value=1 raw="1"
  body[6]: ExpressionStatement[689,698]
    expression: CallExpression[689,697]
      callee: Identifier[689,694] name="block"
      arguments: Literal[695,696] value=2 raw="2"
  body[7]: ExpressionStatement[699,707]
    expression: CallExpression[699,706]
      callee: Identifier[699,703] name="ends"
      arguments: Literal[704,705] value=1 raw="1"
  body[8]: ExpressionStatement[708,716]
    expression: CallExpression[708,715]
      callee: Identifier[708,712] name="ends"
      arguments: Literal[713,714] value=2 raw="2"
  body[9]: ExpressionStatement[717,726]
    expression: CallExpression[717,725]
      callee: Identifier[717,722] name="opens"
      arguments: Literal[723,724] value=1 raw="1"
  body[10]: ExpressionStatement[727,736]
    expression: CallExpression[727,735]
      callee: Identifier[727,732] name="opens"
      arguments: Literal[733,734] value=2 raw="2"
  body[11]: ExpressionStatement[737,745]
    expression: CallExpression[737,744]
      callee: Identifier[737,741] name="both"
      arguments: Literal[742,743] value=3 raw="3"
  body[12]: ExpressionStatement[746,754]
    expression: CallExpression[746,753]
      callee: Identifier[746,750] name="both"
      arguments: Literal[751,752] value=4 raw="4"
  body[13]: ExpressionStatement[755,766]
    expression: CallExpression[755,765]
      callee: Identifier[755,762] name="guarded"
      arguments: Literal[763,764] value=1 raw="1"
  body[14]: ExpressionStatement[767,778]
    expression: CallExpression[767,777]
      callee: Identifier[767,774] name="guarded"
      arguments: Literal[775,776] value=5 raw="5"
```

## prints {"mode":"beautify"}: code

```
function ends(n) {
  (
    function (m) {
      var v = m + 1;
      console.log("ends", v);
    }
  )(n);
  console.log("after");
}
function opens(n) {
  console.log("before");
  (
    function (m) {
      console.log("opens", m);
      var v = m + 1;
      console.log(v);
    }
  )(n);
}
function both(n) {
  console.log("before");
  (
    function (m) {
      console.log("first", m);
      var v = m * 2;
      console.log("last", v);
    }
  )(n);
  console.log("after");
}
function guarded(n) {
  (
    function (m) {
      var v = m + 1;
      if (v > 2) return;
      console.log("small", v);
    }
  )(n);
  console.log("after");
}
function block(n) {
  console.log("before");
  {
    console.log("in", n);
    var w = n + 2;
    console.log(w);
  }
  console.log("after");
}
block(1);
block(2);
ends(1);
ends(2);
opens(1);
opens(2);
both(3);
both(4);
guarded(1);
guarded(5);
```

## prints {"mode":"minify"}: code

```
function ends(n){(function(m){var v=m+1;console.log("ends",v)})(n);console.log("after")}function opens(n){console.log("before");(function(m){console.log("opens",m);var v=m+1;console.log(v)})(n)}function both(n){console.log("before");(function(m){console.log("first",m);var v=m*2;console.log("last",v)})(n);console.log("after")}function guarded(n){(function(m){var v=m+1;if(v>2)return;console.log("small",v)})(n);console.log("after")}function block(n){console.log("before");{console.log("in",n);var w=n+2;console.log(w)}console.log("after")}block(1);block(2);ends(1);ends(2);opens(1);opens(2);both(3);both(4);guarded(1);guarded(5);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function ends(n){console.log("ends",n+1),console.log("after")}function opens(n){console.log("before"),function(m){console.log("opens",m),console.log(m+1)}(n)}function both(n){console.log("before"),function(m){console.log("first",m),console.log("last",m*2)}(n),console.log("after")}function guarded(n){!function(m){var v=m+1;v>2||console.log("small",v)}(n),console.log("after")}function block(n){console.log("before"),console.log("in",n),console.log(n+2),console.log("after")}block(1),block(2),ends(1),ends(2),opens(1),opens(2),both(3),both(4),guarded(1),guarded(5);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function ends(n){console.log("ends",n+1),console.log("after")}function opens(n){console.log("before"),function(m){console.log("opens",m),console.log(m+1)}(n)}function both(n){console.log("before"),function(m){console.log("first",m),console.log("last",m*2)}(n),console.log("after")}function guarded(n){!function(m){var v=m+1;v>2||console.log("small",v)}(n),console.log("after")}function block(n){console.log("before"),console.log("in",n),console.log(n+2),console.log("after")}block(1),block(2),ends(1),ends(2),opens(1),opens(2),both(3),both(4),guarded(1),guarded(5);
```

## prints {"mode":"minify","compress":{"passes":2},"mangle":true}: code

```
function ends(o){console.log("ends",o+1),console.log("after")}function opens(o){console.log("before"),function(o){console.log("opens",o),console.log(o+1)}(o)}function both(o){console.log("before"),function(o){console.log("first",o),console.log("last",o*2)}(o),console.log("after")}function guarded(o){!function(o){var n=o+1;n>2||console.log("small",n)}(o),console.log("after")}function block(o){console.log("before"),console.log("in",o),console.log(o+2),console.log("after")}block(1),block(2),ends(1),ends(2),opens(1),opens(2),both(3),both(4),guarded(1),guarded(5);
```

## prints {"mode":"copy"}: code

```
function ends(n) {
	(function (m) {
		var v = m + 1;
		console.log("ends", v);
	})(n);
	console.log("after");
}
function opens(n) {
	console.log("before");
	(function (m) {
		console.log("opens", m);
		var v = m + 1;
		console.log(v);
	})(n);
}
function both(n) {
	console.log("before");
	(function (m) {
		console.log("first", m);
		var v = m * 2;
		console.log("last", v);
	})(n);
	console.log("after");
}
function guarded(n) {
	(function (m) {
		var v = m + 1;
		if (v > 2) return;
		console.log("small", v);
	})(n);
	console.log("after");
}
function block(n) {
	console.log("before");
	{
		console.log("in", n);
		var w = n + 2;
		console.log(w);
	}
	console.log("after");
}
block(1);
block(2);
ends(1);
ends(2);
opens(1);
opens(2);
both(3);
both(4);
guarded(1);
guarded(5);

```
