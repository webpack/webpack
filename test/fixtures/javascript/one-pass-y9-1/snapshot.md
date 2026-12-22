## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,15] ,[15,16] name[17,18] ,[18,19] name[20,21] )[21,22] {[23,24] return[26,32] name[33,34] ?[35,36] string[37,44|38,43]="small" :[45,46] name[47,48] ?[49,50] string[51,58|52,57]="small" :[59,60] name[61,62] ?[63,64] string[65,72|66,71]="small" :[73,74] string[75,82|76,81]="large" ;[82,83] }[84,85] function[86,94] name[95,98] ([98,99] name[99,100] ,[100,101] name[102,103] ,[103,104] name[105,106] )[106,107] {[108,109] return[111,117] name[118,119] ?[120,121] ([122,123] name[123,124] ?[125,126] ([127,128] name[128,129] ?[130,131] string[132,137|133,136]="yes" :[138,139] string[140,144|141,143]="no" )[144,145] :[146,147] string[148,152|149,151]="no" )[152,153] :[154,155] string[156,160|157,159]="no" ;[160,161] }[162,163] function[164,172] name[173,178] ([178,179] name[179,180] ,[180,181] name[182,183] ,[183,184] name[185,186] )[186,187] {[188,189] return[191,197] name[198,199] ?[200,201] ([202,203] name[203,204] ?[205,206] num[207,208] :[209,210] name[211,212] ?[213,214] num[215,216] :[217,218] num[219,220] )[220,221] :[222,223] num[224,225] ;[225,226] }[227,228] function[229,237] name[238,243] ([243,244] name[244,245] ,[245,246] name[247,248] ,[248,249] name[250,251] )[251,252] {[253,254] return[256,262] name[263,264] ?[265,266] num[267,268] :[269,270] name[271,272] ?[273,274] ([275,276] name[276,277] ?[278,279] num[280,281] :[282,283] num[284,285] )[285,286] :[287,288] num[289,290] ;[290,291] }[292,293] function[294,302] name[303,304] ([304,305] )[305,306] {[307,308] name[310,317] .[317,318] name[318,321] ([321,322] string[322,325|323,324]="x" )[325,326] ;[326,327] }[328,329] function[330,338] name[339,340] ([340,341] )[341,342] {[343,344] name[346,353] .[353,354] name[354,357] ([357,358] string[358,361|359,360]="y" )[361,362] ;[362,363] }[364,365] function[366,374] name[375,378] ([378,379] name[379,380] ,[380,381] name[382,383] ,[383,384] name[385,386] )[386,387] {[388,389] if[391,393] ([394,395] name[395,396] )[396,397] {[398,399] name[402,403] ([403,404] )[404,405] ;[405,406] }[408,409] else[410,414] if[415,417] ([418,419] name[419,420] )[420,421] {[422,423] name[426,427] ([427,428] )[428,429] ;[429,430] }[432,433] else[434,438] if[439,441] ([442,443] name[443,444] )[444,445] {[446,447] name[450,451] ([451,452] )[452,453] ;[453,454] }[456,457] else[458,462] {[463,464] name[467,468] ([468,469] )[469,470] ;[470,471] }[473,474] }[475,476] for[477,480] ([481,482] const[482,487] name[488,489] name[490,492] [[493,494] num[494,495] ,[495,496] num[497,498] ][498,499] )[499,500] {[501,502] for[504,507] ([508,509] const[509,514] name[515,516] name[517,519] [[520,521] num[521,522] ,[522,523] num[524,525] ][525,526] )[526,527] {[528,529] for[532,535] ([536,537] const[537,542] name[543,544] name[545,547] [[548,549] num[549,550] ,[550,551] num[552,553] ][553,554] )[554,555] {[556,557] name[561,568] .[568,569] name[569,572] ([572,573] name[573,577] ([577,578] name[578,579] ,[579,580] name[581,582] ,[582,583] name[584,585] )[585,586] ,[586,587] name[588,591] ([591,592] name[592,593] ,[593,594] name[595,596] ,[596,597] name[598,599] )[599,600] ,[600,601] name[602,607] ([607,608] name[608,609] ,[609,610] name[611,612] ,[612,613] name[614,615] )[615,616] ,[616,617] name[618,623] ([623,624] name[624,625] ,[625,626] name[627,628] ,[628,629] name[630,631] )[631,632] )[632,633] ;[633,634] name[638,641] ([641,642] name[642,643] ,[643,644] name[645,646] ,[646,647] name[648,649] )[649,650] ;[650,651] }[654,655] }[657,658] }[659,660] end=661
```

## parses: tree

```
Program[0,661] sourceType="module"
  body[0]: FunctionDeclaration[0,85]
    id: Identifier[9,13] name="kind"
    params[0]: Identifier[14,15] name="a"
    params[1]: Identifier[17,18] name="b"
    params[2]: Identifier[20,21] name="c"
    body: BlockStatement[23,85]
      body: ReturnStatement[26,83]
        argument: ConditionalExpression[33,82]
          test: Identifier[33,34] name="a"
          consequent: Literal[37,44] value="small" raw="\"small\""
          alternate: ConditionalExpression[47,82]
            test: Identifier[47,48] name="b"
            consequent: Literal[51,58] value="small" raw="\"small\""
            alternate: ConditionalExpression[61,82]
              test: Identifier[61,62] name="c"
              consequent: Literal[65,72] value="small" raw="\"small\""
              alternate: Literal[75,82] value="large" raw="\"large\""
  body[1]: FunctionDeclaration[86,163]
    id: Identifier[95,98] name="all"
    params[0]: Identifier[99,100] name="a"
    params[1]: Identifier[102,103] name="b"
    params[2]: Identifier[105,106] name="c"
    body: BlockStatement[108,163]
      body: ReturnStatement[111,161]
        argument: ConditionalExpression[118,160]
          test: Identifier[118,119] name="a"
          consequent: ConditionalExpression[123,152]
            test: Identifier[123,124] name="b"
            consequent: ConditionalExpression[128,144]
              test: Identifier[128,129] name="c"
              consequent: Literal[132,137] value="yes" raw="\"yes\""
              alternate: Literal[140,144] value="no" raw="\"no\""
            alternate: Literal[148,152] value="no" raw="\"no\""
          alternate: Literal[156,160] value="no" raw="\"no\""
  body[2]: FunctionDeclaration[164,228]
    id: Identifier[173,178] name="mixed"
    params[0]: Identifier[179,180] name="a"
    params[1]: Identifier[182,183] name="b"
    params[2]: Identifier[185,186] name="c"
    body: BlockStatement[188,228]
      body: ReturnStatement[191,226]
        argument: ConditionalExpression[198,225]
          test: Identifier[198,199] name="a"
          consequent: ConditionalExpression[203,220]
            test: Identifier[203,204] name="b"
            consequent: Literal[207,208] value=1 raw="1"
            alternate: ConditionalExpression[211,220]
              test: Identifier[211,212] name="c"
              consequent: Literal[215,216] value=1 raw="1"
              alternate: Literal[219,220] value=2 raw="2"
          alternate: Literal[224,225] value=2 raw="2"
  body[3]: FunctionDeclaration[229,293]
    id: Identifier[238,243] name="other"
    params[0]: Identifier[244,245] name="a"
    params[1]: Identifier[247,248] name="b"
    params[2]: Identifier[250,251] name="c"
    body: BlockStatement[253,293]
      body: ReturnStatement[256,291]
        argument: ConditionalExpression[263,290]
          test: Identifier[263,264] name="a"
          consequent: Literal[267,268] value=1 raw="1"
          alternate: ConditionalExpression[271,290]
            test: Identifier[271,272] name="b"
            consequent: ConditionalExpression[276,285]
              test: Identifier[276,277] name="c"
              consequent: Literal[280,281] value=1 raw="1"
              alternate: Literal[284,285] value=2 raw="2"
            alternate: Literal[289,290] value=2 raw="2"
  body[4]: FunctionDeclaration[294,329]
    id: Identifier[303,304] name="x"
    body: BlockStatement[307,329]
      body: ExpressionStatement[310,327]
        expression: CallExpression[310,326]
          callee: MemberExpression[310,321]
            object: Identifier[310,317] name="console"
            property: Identifier[318,321] name="log"
          arguments: Literal[322,325] value="x" raw="\"x\""
  body[5]: FunctionDeclaration[330,365]
    id: Identifier[339,340] name="y"
    body: BlockStatement[343,365]
      body: ExpressionStatement[346,363]
        expression: CallExpression[346,362]
          callee: MemberExpression[346,357]
            object: Identifier[346,353] name="console"
            property: Identifier[354,357] name="log"
          arguments: Literal[358,361] value="y" raw="\"y\""
  body[6]: FunctionDeclaration[366,476]
    id: Identifier[375,378] name="run"
    params[0]: Identifier[379,380] name="a"
    params[1]: Identifier[382,383] name="b"
    params[2]: Identifier[385,386] name="c"
    body: BlockStatement[388,476]
      body: IfStatement[391,474]
        test: Identifier[395,396] name="a"
        consequent: BlockStatement[398,409]
          body: ExpressionStatement[402,406]
            expression: CallExpression[402,405]
              callee: Identifier[402,403] name="x"
        alternate: IfStatement[415,474]
          test: Identifier[419,420] name="b"
          consequent: BlockStatement[422,433]
            body: ExpressionStatement[426,430]
              expression: CallExpression[426,429]
                callee: Identifier[426,427] name="x"
          alternate: IfStatement[439,474]
            test: Identifier[443,444] name="c"
            consequent: BlockStatement[446,457]
              body: ExpressionStatement[450,454]
                expression: CallExpression[450,453]
                  callee: Identifier[450,451] name="x"
            alternate: BlockStatement[463,474]
              body: ExpressionStatement[467,471]
                expression: CallExpression[467,470]
                  callee: Identifier[467,468] name="y"
  body[7]: ForOfStatement[477,660]
    left: VariableDeclaration[482,489] kind="const"
      declarations: VariableDeclarator[488,489]
        id: Identifier[488,489] name="a"
    right: ArrayExpression[493,499]
      elements[0]: Literal[494,495] value=0 raw="0"
      elements[1]: Literal[497,498] value=1 raw="1"
    body: BlockStatement[501,660]
      body: ForOfStatement[504,658]
        left: VariableDeclaration[509,516] kind="const"
          declarations: VariableDeclarator[515,516]
            id: Identifier[515,516] name="b"
        right: ArrayExpression[520,526]
          elements[0]: Literal[521,522] value=0 raw="0"
          elements[1]: Literal[524,525] value=1 raw="1"
        body: BlockStatement[528,658]
          body: ForOfStatement[532,655]
            left: VariableDeclaration[537,544] kind="const"
              declarations: VariableDeclarator[543,544]
                id: Identifier[543,544] name="c"
            right: ArrayExpression[548,554]
              elements[0]: Literal[549,550] value=0 raw="0"
              elements[1]: Literal[552,553] value=1 raw="1"
            body: BlockStatement[556,655]
              body[0]: ExpressionStatement[561,634]
                expression: CallExpression[561,633]
                  callee: MemberExpression[561,572]
                    object: Identifier[561,568] name="console"
                    property: Identifier[569,572] name="log"
                  arguments[0]: CallExpression[573,586]
                    callee: Identifier[573,577] name="kind"
                    arguments[0]: Identifier[578,579] name="a"
                    arguments[1]: Identifier[581,582] name="b"
                    arguments[2]: Identifier[584,585] name="c"
                  arguments[1]: CallExpression[588,600]
                    callee: Identifier[588,591] name="all"
                    arguments[0]: Identifier[592,593] name="a"
                    arguments[1]: Identifier[595,596] name="b"
                    arguments[2]: Identifier[598,599] name="c"
                  arguments[2]: CallExpression[602,616]
                    callee: Identifier[602,607] name="mixed"
                    arguments[0]: Identifier[608,609] name="a"
                    arguments[1]: Identifier[611,612] name="b"
                    arguments[2]: Identifier[614,615] name="c"
                  arguments[3]: CallExpression[618,632]
                    callee: Identifier[618,623] name="other"
                    arguments[0]: Identifier[624,625] name="a"
                    arguments[1]: Identifier[627,628] name="b"
                    arguments[2]: Identifier[630,631] name="c"
              body[1]: ExpressionStatement[638,651]
                expression: CallExpression[638,650]
                  callee: Identifier[638,641] name="run"
                  arguments[0]: Identifier[642,643] name="a"
                  arguments[1]: Identifier[645,646] name="b"
                  arguments[2]: Identifier[648,649] name="c"
```

## prints {"mode":"beautify"}: code

```
function kind(a, b, c) {
  return a ? "small" : b ? "small" : c ? "small" : "large";
}
function all(a, b, c) {
  return a ? b ? c ? "yes" : "no" : "no" : "no";
}
function mixed(a, b, c) {
  return a ? b ? 1 : c ? 1 : 2 : 2;
}
function other(a, b, c) {
  return a ? 1 : b ? c ? 1 : 2 : 2;
}
function x() {
  console.log("x");
}
function y() {
  console.log("y");
}
function run(a, b, c) {
  if (a) {
    x();
  } else if (b) {
    x();
  } else if (c) {
    x();
  } else {
    y();
  }
}
for (const a of [0, 1]) {
  for (const b of [0, 1]) {
    for (const c of [0, 1]) {
      console.log(kind(a, b, c), all(a, b, c), mixed(a, b, c), other(a, b, c));
      run(a, b, c);
    }
  }
}
```

## prints {"mode":"minify"}: code

```
function kind(a,b,c){return a?"small":b?"small":c?"small":"large"}function all(a,b,c){return a?b?c?"yes":"no":"no":"no"}function mixed(a,b,c){return a?b?1:c?1:2:2}function other(a,b,c){return a?1:b?c?1:2:2}function x(){console.log("x")}function y(){console.log("y")}function run(a,b,c){if(a){x()}else if(b){x()}else if(c){x()}else{y()}}for(const a of[0,1]){for(const b of[0,1]){for(const c of[0,1]){console.log(kind(a,b,c),all(a,b,c),mixed(a,b,c),other(a,b,c));run(a,b,c)}}}
```

## prints {"mode":"copy"}: code

```
function kind(a, b, c) {
	return a ? "small" : b ? "small" : c ? "small" : "large";
}
function all(a, b, c) {
	return a ? (b ? (c ? "yes" : "no") : "no") : "no";
}
function mixed(a, b, c) {
	return a ? (b ? 1 : c ? 1 : 2) : 2;
}
function other(a, b, c) {
	return a ? 1 : b ? (c ? 1 : 2) : 2;
}
function x() {
	console.log("x");
}
function y() {
	console.log("y");
}
function run(a, b, c) {
	if (a) {
		x();
	} else if (b) {
		x();
	} else if (c) {
		x();
	} else {
		y();
	}
}
for (const a of [0, 1]) {
	for (const b of [0, 1]) {
		for (const c of [0, 1]) {
			console.log(kind(a, b, c), all(a, b, c), mixed(a, b, c), other(a, b, c));
			run(a, b, c);
		}
	}
}

```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function kind(a,b,c){return a||b||c?"small":"large"}function all(a,b,c){return a&&b&&c?"yes":"no"}function mixed(a,b,c){return a&&(b||c)?1:2}function other(a,b,c){return a||b&&c?1:2}function x(){console.log("x")}function y(){console.log("y")}function run(a,b,c){a||b||c?x():y()}for(let a of[0,1])for(let b of[0,1])for(let c of[0,1])console.log(kind(a,b,c),all(a,b,c),mixed(a,b,c),other(a,b,c)),run(a,b,c);
```
